import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  Atom,
  BarChart3,
  Bell,
  BellOff,
  BellRing,
  BookOpen,
  Box,
  Crown,
  Download,
  FileCheck2,
  Gamepad2,
  GraduationCap,
  Home,
  LayoutGrid,
  LogOut,
  MapPin,
  Megaphone,
  MessageCircle,
  Moon,
  Pin,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Target,
  User as UserIcon,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdminVerifiedBadge,
  isConfirmedAdminAccount,
  isPermanentAdminAccount,
} from './components/AdminVerifiedBadge';
import { Avatar } from './components/Avatar';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { FacebookNotificationEntry } from './components/FacebookNotificationPanel';
import {
  NotificationToasts,
  playNotificationChime,
  showDeviceNotification,
  type AppPopupNotification,
} from './components/NotificationCenter';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { SponsorAdBanner } from './components/SponsorAdBanner';

const PublicSeoPortal = lazy(() =>
  import('./components/PublicSeoPortal').then((m) => ({ default: m.PublicSeoPortal }))
);
import type { BioModelKey, LabModule } from './components/ThreeLabView';
import { recordHydrationTiming, recordMountTiming } from './lib/perfDiagnostics';
import { recordLastStudyActivity } from './lib/mistakeLinks';
import { usePWAInstall } from './hooks/usePWAInstall';
import type { AppLanguage } from './data/hscBanglaTranslations';
import { useActivityAdPacer } from './lib/adPacer';
import {
  fetchRemoteSyncedAds,
  isValidAdsenseClient,
  isValidAdsenseSlot,
  syncAdSenseEngine,
} from './lib/adSync';
import {
  isOfficialAcademicGroup,
  isValidDateOfBirth,
  isValidHscBatch,
} from './lib/api';
import { firebaseAuth, persistenceReady, testConnection } from './lib/firebase';
import {
  clearFormulaVaultApiCache,
  detectInAppBrowser,
  enableDevicePushNotifications,
  isRunningInIframe,
  registerPushServiceWorker,
  sendTestPushToSelf,
  syncExistingPushSubscription,
} from './lib/pushClient';
import { isNativeCapacitor } from './lib/runtimeOrigin';
import { canCallPeer, isValidGender } from './lib/social';
import {
  DEFAULT_MONETIZATION_SETTINGS,
  activateRewardedProPass,
  addCallIceCandidate,
  createCallSession,
  isProPassActive,
  subscribeToApprovedStudents,
  subscribeToCallIceCandidates,
  subscribeToCallSession,
  subscribeToDmThreads,
  subscribeToFriendships,
  subscribeToIncomingCalls,
  subscribeToMonetizationSettings,
  subscribeToMyProPass,
  subscribeToNewBatchMessagesSignal,
  subscribeToNewPostsSignal,
  subscribeToNotices,
  subscribeToPolls,
  subscribeToProOrders,
  subscribeToSponsorAds,
  subscribeToUserBlocks,
  subscribeToUserBookmarks,
  syncAuthenticatedUser,
  updateCallSession,
  updateLastSeenHeartbeat,
} from './lib/store';
import { isBiometricLockEnabled } from './lib/webauthn';
import { WEBRTC_CONFIG, acquireCallMedia, startCallTone, stopMediaStream } from './lib/webrtc';
import type {
  BookmarkItem,
  CallSession,
  CallType,
  ConversationPeer,
  Friendship,
  MonetizationSettings,
  Notice,
  Poll,
  ProOrder,
  ProPass,
  SponsorAd,
  User,
  UserBlock,
} from './types';

const loadFeedView = () =>
  import('./components/FeedView').then((m) => ({ default: m.FeedView }));
const loadMessagingView = () =>
  import('./components/MessagingView').then((m) => ({ default: m.MessagingView }));
const loadNoticesView = () =>
  import('./components/NoticesView').then((m) => ({ default: m.NoticesView }));
const loadPollsView = () =>
  import('./components/PollsView').then((m) => ({ default: m.PollsView }));
const loadResourceLibraryView = () =>
  import('./components/ResourceLibraryView').then((m) => ({ default: m.ResourceLibraryView }));
const loadAcademicHubView = () =>
  import('./components/AcademicHubView').then((m) => ({ default: m.AcademicHubView }));
const loadGamingZoneView = () =>
  import('./components/GamingZoneView').then((m) => ({ default: m.GamingZoneView }));
const loadDirectoryView = () =>
  import('./components/DirectoryView').then((m) => ({ default: m.DirectoryView }));
const loadProfileView = () =>
  import('./components/ProfileView').then((m) => ({ default: m.ProfileView }));
const loadAdminDashboardView = () =>
  import('./components/AdminDashboardView').then((m) => ({ default: m.AdminDashboardView }));
const loadFormulaVaultView = () =>
  import('./components/FormulaVaultView').then((m) => ({ default: m.FormulaVaultView }));
const loadAiStudioView = () =>
  import('./components/AiStudioView').then((m) => ({ default: m.AiStudioView }));
const loadThreeLabView = () =>
  import('./components/ThreeLabView').then((m) => ({ default: m.ThreeLabView }));
const loadCampusMapView = () =>
  import('./components/CampusMapView').then((m) => ({ default: m.CampusMapView }));
const loadMonetizationView = () =>
  import('./components/MonetizationView').then((m) => ({ default: m.MonetizationView }));
const loadBoardResultPortal = () =>
  import('./components/BoardResultPortal').then((m) => ({ default: m.BoardResultPortal }));

const FeedView = lazy(loadFeedView);
const MessagingView = lazy(loadMessagingView);
const NoticesView = lazy(loadNoticesView);
const PollsView = lazy(loadPollsView);
const ResourceLibraryView = lazy(loadResourceLibraryView);
const AcademicHubView = lazy(loadAcademicHubView);
const GamingZoneView = lazy(loadGamingZoneView);
const DirectoryView = lazy(loadDirectoryView);
const ProfileView = lazy(loadProfileView);
const AdminDashboardView = lazy(loadAdminDashboardView);
const FormulaVaultView = lazy(loadFormulaVaultView);
const AiStudioView = lazy(loadAiStudioView);
const ThreeLabView = lazy(loadThreeLabView);
const CampusMapView = lazy(loadCampusMapView);
const MonetizationView = lazy(loadMonetizationView);
const BoardResultPortal = lazy(loadBoardResultPortal);

const AuthGate = lazy(() =>
  import('./components/AuthGate').then((m) => ({ default: m.AuthGate }))
);
const BiometricLockGate = lazy(() =>
  import('./components/BiometricLockGate').then((m) => ({ default: m.BiometricLockGate }))
);
const BoardCountdownStreakWidget = lazy(() =>
  import('./components/BoardCountdownStreakWidget').then((m) => ({
    default: m.BoardCountdownStreakWidget,
  }))
);
const CallOverlayModal = lazy(() =>
  import('./components/CallOverlayModal').then((m) => ({ default: m.CallOverlayModal }))
);
const FacebookNotificationPanel = lazy(() =>
  import('./components/FacebookNotificationPanel').then((m) => ({
    default: m.FacebookNotificationPanel,
  }))
);
const SponsorInterstitialModal = lazy(() =>
  import('./components/SponsorInterstitialModal').then((m) => ({
    default: m.SponsorInterstitialModal,
  }))
);
const StudyCommandPalette = lazy(() =>
  import('./components/StudyCommandPalette').then((m) => ({
    default: m.StudyCommandPalette,
  }))
);
const DownloadAppModal = lazy(() =>
  import('./components/DownloadAppModal').then((m) => ({
    default: m.DownloadAppModal,
  }))
);
const AndroidUpdateModal = lazy(() =>
  import('./components/AndroidUpdateModal').then((m) => ({
    default: m.AndroidUpdateModal,
  }))
);

type NavTab =
  | 'feed'
  | 'messages'
  | 'notices'
  | 'polls'
  | 'resources'
  | 'hub'
  | 'formulas'
  | 'results'
  | 'ai-studio'
  | 'lab3d'
  | 'campus-map'
  | 'games'
  | 'monetize'
  | 'directory'
  | 'profile'
  | 'admin';

const TAB_PREFETCH_LOADERS: Record<NavTab, () => Promise<unknown>> = {
  feed: loadFeedView,
  messages: loadMessagingView,
  notices: loadNoticesView,
  polls: loadPollsView,
  resources: loadResourceLibraryView,
  hub: loadAcademicHubView,
  formulas: loadFormulaVaultView,
  results: loadBoardResultPortal,
  'ai-studio': loadAiStudioView,
  lab3d: loadThreeLabView,
  'campus-map': loadCampusMapView,
  games: loadGamingZoneView,
  monetize: loadMonetizationView,
  directory: loadDirectoryView,
  profile: loadProfileView,
  admin: loadAdminDashboardView,
};

const prefetchedTabs = new Set<NavTab>();

function prefetchTab(tab: NavTab) {
  if (prefetchedTabs.has(tab)) return;
  prefetchedTabs.add(tab);
  void TAB_PREFETCH_LOADERS[tab]().catch(() => {
    prefetchedTabs.delete(tab);
  });
}

const VALID_TABS: ReadonlySet<NavTab> = new Set([
  'feed',
  'messages',
  'notices',
  'polls',
  'resources',
  'hub',
  'formulas',
  'results',
  'ai-studio',
  'lab3d',
  'campus-map',
  'games',
  'monetize',
  'directory',
  'profile',
  'admin',
]);

function readInitialRoute(): { tab: NavTab; peerId: string | null } {
  if (typeof window === 'undefined') return { tab: 'feed', peerId: null };
  const params = new URLSearchParams(window.location.search);
  const rawTabParam = params.get('tab');
  const peer = params.get('peer');
  let tab: NavTab = 'feed';
  if (rawTabParam === 'memories') {
    tab = 'resources';
  } else if (rawTabParam && VALID_TABS.has(rawTabParam as NavTab)) {
    tab = rawTabParam as NavTab;
  }
  if (rawTabParam || peer) {
    window.history.replaceState({}, '', window.location.pathname);
  }
  return { tab, peerId: peer || null };
}

export interface AuthenticatedAppProps {
  initialAuthScreenMode?: 'login' | 'register' | null;
  darkMode?: boolean;
  onToggleDark?: () => void;
  onBackToPublic?: () => void;
  backgroundProbeOnly?: boolean;
  onDetectedSignedOut?: () => void;
  onDetectedSignedIn?: () => void;
}

export default function AuthenticatedApp({
  initialAuthScreenMode = null,
  darkMode: externalDarkMode,
  onToggleDark: externalToggleDark,
  onBackToPublic,
  backgroundProbeOnly = false,
  onDetectedSignedOut,
  onDetectedSignedIn,
}: AuthenticatedAppProps) {
  const [internalDarkMode, setInternalDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.localStorage.getItem('hsc_os_theme') !== 'light';
    } catch {
      return true;
    }
  });
  const darkMode = externalDarkMode ?? internalDarkMode;
  const toggleDarkMode = useCallback(() => {
    if (externalToggleDark) externalToggleDark();
    else {
      setInternalDarkMode((d) => {
        const next = !d;
        try {
          window.localStorage.setItem('hsc_os_theme', next ? 'dark' : 'light');
        } catch {
          // ignore storage errors
        }
        return next;
      });
    }
  }, [externalToggleDark]);
  const [appLang, setAppLang] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('hsc_os_lang') === 'bn' ? 'bn' : 'en';
  });
  const handleChangeLang = useCallback((next: AppLanguage) => {
    setAppLang(next);
    try {
      window.localStorage.setItem('hsc_os_lang', next);
    } catch {
      // ignore storage errors
    }
  }, []);
  const bn = appLang === 'bn';
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = bn ? 'bn' : 'en';
    }
  }, [bn]);
  const [booting, setBooting] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const initialRoute = useMemo(() => readInitialRoute(), []);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const tabSwitchStartRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : Date.now()
  );
  const bootStartRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : Date.now()
  );
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [dmPeerId, setDmPeerId] = useState<string | null>(initialRoute.peerId);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [focusMode, setFocusMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('hsc_os_focus_mode') === '1';
  });
  const [biometricEnrolled, setBiometricEnrolled] = useState(false);
  const [biometricUnlocked, setBiometricUnlocked] = useState(false);
  const [labTarget, setLabTarget] = useState<{
    module: LabModule;
    bioModel?: BioModelKey;
    nonce: number;
  }>({ module: 'biology', bioModel: 'DNA', nonce: 0 });

  const [authScreenMode, setAuthScreenMode] = useState<'login' | 'register' | null>(() => {
    if (initialAuthScreenMode) return initialAuthScreenMode;
    if (typeof window === 'undefined') return null;
    const path = window.location.pathname.toLowerCase();
    if (path === '/login') return 'login';
    if (path === '/signup' || path === '/register') return 'register';
    return null;
  });

  useEffect(() => {
    if (initialAuthScreenMode) {
      setAuthScreenMode(initialAuthScreenMode);
    }
  }, [initialAuthScreenMode]);

  useEffect(() => {
    if (!booting) {
      const elapsed =
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - bootStartRef.current;
      recordHydrationTiming(elapsed);
    }
  }, [booting]);

  useEffect(() => {
    const started = tabSwitchStartRef.current;
    const rafId = window.requestAnimationFrame(() => {
      const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - started;
      recordMountTiming(activeTab, elapsed);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      tabSwitchStartRef.current =
        typeof performance !== 'undefined' ? performance.now() : Date.now();
    };
  }, [activeTab]);

  useEffect(() => {
    if (!currentUser || backgroundProbeOnly || typeof window === 'undefined') return;
    // Prefetch only the primary workspace chunk on idle to avoid mobile startup network contention;
    // all other tabs warm on hover, focus, or touch-start.
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const idleId = w.requestIdleCallback(() => prefetchTab('hub'), { timeout: 1800 });
      return () => w.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(() => prefetchTab('hub'), 1200);
    return () => window.clearTimeout(timer);
  }, [currentUser, backgroundProbeOnly]);

  const [pinnedNotices, setPinnedNotices] = useState<Notice[]>([]);
  const [allNotices, setAllNotices] = useState<Notice[]>([]);
  const [featuredPoll, setFeaturedPoll] = useState<Poll | null>(null);
  const [approvedPeers, setApprovedPeers] = useState<User[]>([]);
  const [onlineUserIds, setOnlineUserIds] = useState<string[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [monetizationSettings, setMonetizationSettings] = useState<MonetizationSettings>(
    DEFAULT_MONETIZATION_SETTINGS
  );
  const [sponsorAds, setSponsorAds] = useState<SponsorAd[]>([]);
  const [remoteSyncedAds, setRemoteSyncedAds] = useState<SponsorAd[]>([]);
  const [remoteAdsLoading, setRemoteAdsLoading] = useState(false);
  const [myProPass, setMyProPass] = useState<ProPass | null>(null);
  const [proOrders, setProOrders] = useState<ProOrder[]>([]);
  const [friendships, setFriendships] = useState<Friendship[]>([]);
  const [userBlocks, setUserBlocks] = useState<UserBlock[]>([]);
  const [incomingCalls, setIncomingCalls] = useState<CallSession[]>([]);
  const [activeCall, setActiveCall] = useState<CallSession | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [callStateLabel, setCallStateLabel] = useState('Connecting...');
  const [callDurationSec, setCallDurationSec] = useState(0);
  const [micMuted, setMicMuted] = useState(false);
  const [camEnabled, setCamEnabled] = useState(true);
  const [callError, setCallError] = useState('');

  const [toasts, setToasts] = useState<AppPopupNotification[]>([]);
  const [dmThreadsMap, setDmThreadsMap] = useState<
    Record<string, { unread_count: number; last_message: ConversationPeer['last_message'] }>
  >({});
  const [recentNotifEvents, setRecentNotifEvents] = useState<
    Array<Omit<FacebookNotificationEntry, 'isRead'>>
  >([]);
  const [readNotifIds, setReadNotifIds] = useState<Set<string>>(new Set());
  const [unreadDmCount, setUnreadDmCount] = useState(0);
  const [alertsSound, setAlertsSound] = useState(true);
  const [notifPermission, setNotifPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );
  const [enablingPush, setEnablingPush] = useState(false);
  const [testingPush, setTestingPush] = useState(false);
  const [pushNotice, setPushNotice] = useState<string | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.sessionStorage.getItem('hsc_os_push_banner_dismissed') === '1'
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [downloadAppOpen, setDownloadAppOpen] = useState(false);
  const [androidUpdateCheckTick, setAndroidUpdateCheckTick] = useState(0);
  const isNativeApp = isNativeCapacitor();
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const inAppBrowser = useMemo(() => detectInAppBrowser(), []);

  const activeTabRef = useRef(activeTab);
  activeTabRef.current = activeTab;
  const dmPeerIdRef = useRef(dmPeerId);
  dmPeerIdRef.current = dmPeerId;
  const alertsSoundRef = useRef(alertsSound);
  alertsSoundRef.current = alertsSound;
  const focusModeRef = useRef(focusMode);
  focusModeRef.current = focusMode;
  const approvedPeersRef = useRef<User[]>([]);
  approvedPeersRef.current = approvedPeers;
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const activeCallRef = useRef<CallSession | null>(null);
  activeCallRef.current = activeCall;
  const pendingRemoteCandidatesRef = useRef<RTCIceCandidateInit[]>([]);
  const stopToneRef = useRef<(() => void) | null>(null);
  const callSessionUnsubRef = useRef<(() => void) | null>(null);
  const remoteIceUnsubRef = useRef<(() => void) | null>(null);
  const ringTimeoutRef = useRef<number | null>(null);
  const answerAppliedRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const refreshAuthStatus = useCallback(async () => {
    const fbUser = firebaseAuth.currentUser;
    if (!fbUser) {
      setCurrentUser(null);
      setBooting(false);
      return;
    }
    try {
      const synced = await syncAuthenticatedUser(fbUser);
      setCurrentUser(synced);
    } catch (err) {
      console.warn('Auth sync notice:', err);
    } finally {
      setBooting(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    let unsubscribeAuth: (() => void) | undefined;
    let authSubscribed = false;

    const finishBoot = () => {
      if (active) setBooting(false);
    };

    const bootFailsafe = window.setTimeout(() => {
      if (!active) return;
      setBooting(false);
    }, 3500);

    const startAuthListener = () => {
      if (!active || authSubscribed) return;
      authSubscribed = true;
      unsubscribeAuth = onAuthStateChanged(firebaseAuth, async (fbUser) => {
        if (!active) return;
        if (!fbUser) {
          try {
            window.localStorage.removeItem('hsc_os_auth_hint');
          } catch {
            // ignore storage errors
          }
          setCurrentUser(null);
          finishBoot();
          onDetectedSignedOut?.();
          return;
        }
        try {
          window.localStorage.setItem('hsc_os_auth_hint', '1');
        } catch {
          // ignore storage errors
        }
        void testConnection();
        try {
          const synced = await syncAuthenticatedUser(fbUser);
          if (active) {
            setCurrentUser(synced);
            onDetectedSignedIn?.();
          }
        } catch (err) {
          console.warn('Initial Firebase profile sync deferred:', err);
        } finally {
          finishBoot();
        }
      });
    };

    const persistenceCap = window.setTimeout(startAuthListener, 1500);
    persistenceReady.finally(() => {
      window.clearTimeout(persistenceCap);
      startAuthListener();
    });

    return () => {
      active = false;
      window.clearTimeout(bootFailsafe);
      window.clearTimeout(persistenceCap);
      unsubscribeAuth?.();
    };
  }, [onDetectedSignedIn, onDetectedSignedOut]);

  const isFullyReady = Boolean(
    currentUser &&
      currentUser.status === 'approved' &&
      currentUser.profile_completed === 1 &&
      Boolean(currentUser.full_name?.trim()) &&
      isValidDateOfBirth(currentUser.date_of_birth) &&
      isValidHscBatch(currentUser.hsc_batch) &&
      Boolean(currentUser.college_name?.trim()) &&
      isOfficialAcademicGroup(currentUser.section) &&
      isValidGender(currentUser.gender)
  );

  const toggleFocusMode = useCallback(() => {
    setFocusMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('hsc_os_focus_mode', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      if (next) {
        setToasts([]);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (
      focusMode &&
      (activeTab === 'feed' ||
        activeTab === 'games' ||
        activeTab === 'polls' ||
        activeTab === 'directory')
    ) {
      setActiveTab('hub');
    }
  }, [focusMode, activeTab]);

  // Listen for mistake-link jumps from quizzes into Formula Vault or Resources.
  useEffect(() => {
    const onOpenFormula = () => {
      setMobileMoreOpen(false);
      setActiveTab('formulas');
    };
    const onOpenResources = () => {
      setMobileMoreOpen(false);
      setActiveTab('resources');
    };
    window.addEventListener('hsc-os-open-formula', onOpenFormula);
    window.addEventListener('hsc-os-open-resources', onOpenResources);
    return () => {
      window.removeEventListener('hsc-os-open-formula', onOpenFormula);
      window.removeEventListener('hsc-os-open-resources', onOpenResources);
    };
  }, []);

  useEffect(() => {
    if (!mobileMoreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMoreOpen(false);
    };
    const onBack = () => setMobileMoreOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('hsc-os-back', onBack);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hsc-os-back', onBack);
    };
  }, [mobileMoreOpen]);

  // Track last visited study module for the Academic Hub Quick Resume card.
  useEffect(() => {
    const meta: Partial<
      Record<
        NavTab,
        { labelEn: string; labelBn: string }
      >
    > = {
      formulas: { labelEn: 'Formula Vault & Mock Lab', labelBn: 'সূত্র ভাণ্ডার ও মক ল্যাব' },
      resources: { labelEn: 'Resource Library & PDFs', labelBn: 'রিসোর্স লাইব্রেরি ও PDF' },
      'ai-studio': { labelEn: 'AI Study Studio', labelBn: 'AI স্টাডি স্টুডিও' },
      lab3d: { labelEn: '3D Science Lab', labelBn: '3D বিজ্ঞান ল্যাব' },
      results: { labelEn: 'Board Results Portal', labelBn: 'বোর্ড রেজাল্ট পোর্টাল' },
      'campus-map': { labelEn: 'Campus Map', labelBn: 'ক্যাম্পাস ম্যাপ' },
    };
    const entry = meta[activeTab];
    if (entry) {
      recordLastStudyActivity({
        tab: activeTab as 'formulas' | 'resources' | 'ai-studio' | 'lab3d' | 'results' | 'campus-map',
        labelEn: entry.labelEn,
        labelBn: entry.labelBn,
      });
    }
  }, [activeTab]);

  useEffect(() => {
    if (!currentUser?.id) {
      setBiometricEnrolled(false);
      setBiometricUnlocked(false);
      setReadNotifIds(new Set());
      return;
    }
    setBiometricEnrolled(isBiometricLockEnabled(currentUser.id));
    setBiometricUnlocked(false);
    try {
      const raw = window.localStorage.getItem(`hsc_os_read_notifs_${currentUser.id}`);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      setReadNotifIds(
        new Set(Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [])
      );
    } catch {
      setReadNotifIds(new Set());
    }
  }, [currentUser?.id]);

  const refreshBiometricStatus = useCallback(() => {
    if (!currentUser?.id) return;
    const enrolled = isBiometricLockEnabled(currentUser.id);
    setBiometricEnrolled(enrolled);
    if (enrolled) {
      setBiometricUnlocked(true);
    }
  }, [currentUser?.id]);

  const openProfile = useCallback((userId: string) => {
    setProfileUserId(userId);
    setActiveTab('profile');
  }, []);

  const openDirectMessage = useCallback((userId: string) => {
    setDmPeerId(userId);
    setActiveTab('messages');
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const appendNotifEvent = useCallback((entry: Omit<FacebookNotificationEntry, 'isRead'>) => {
    setRecentNotifEvents((prev) => {
      if (prev.some((item) => item.id === entry.id)) return prev;
      return [entry, ...prev].slice(0, 40);
    });
  }, []);

  const pushPopupNotification = useCallback(
    (item: AppPopupNotification, onOpen: () => void) => {
      if (focusModeRef.current) return;
      setToasts((prev) => {
        if (prev.some((t) => t.id === item.id)) return prev;
        return [item, ...prev].slice(0, 3);
      });
      if (alertsSoundRef.current) {
        playNotificationChime();
      }
      const routeData =
        item.kind === 'post'
          ? { tab: 'feed' }
          : item.kind === 'notice'
            ? { tab: 'notices' }
            : { tab: 'messages', peerId: item.peerId || '' };
      showDeviceNotification(item.title, item.body, item.id, onOpen, routeData);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== item.id));
      }, 6500);
    },
    []
  );

  useEffect(() => {
    if (isNativeApp) return;
    registerPushServiceWorker();
    if (!('serviceWorker' in navigator)) return;

    const handleSwMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; tab?: string; peerId?: string } | undefined;
      if (data?.type !== 'HSC_OS_NOTIFICATION_CLICK') return;
      const targetTab = data.tab as NavTab | undefined;
      if (targetTab && VALID_TABS.has(targetTab)) {
        setDmPeerId(data.peerId || null);
        setActiveTab(targetTab);
      }
    };

    navigator.serviceWorker.addEventListener('message', handleSwMessage);
    return () => {
      navigator.serviceWorker.removeEventListener('message', handleSwMessage);
    };
  }, [isNativeApp]);

  useEffect(() => {
    if (!isFullyReady || !currentUser || isNativeApp) return;
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotifPermission(Notification.permission);
    }
    syncExistingPushSubscription();
  }, [isFullyReady, currentUser?.id, isNativeApp]);

  useEffect(() => {
    if (!isFullyReady || !currentUser) return;

    let noticesInit = false;
    const seenNoticeIds = new Set<string>();
    const unsubNotices = subscribeToNotices((all) => {
      setAllNotices(all.slice(0, 15));
      setPinnedNotices(all.filter((n) => n.pinned));
      if (!noticesInit) {
        all.forEach((n) => seenNoticeIds.add(n.id));
        noticesInit = true;
        return;
      }
      for (const notice of all) {
        if (seenNoticeIds.has(notice.id)) continue;
        seenNoticeIds.add(notice.id);
        if (notice.author_id === currentUser.id) continue;
        pushPopupNotification(
          {
            id: `notice_${notice.id}`,
            kind: 'notice',
            title: `Notice: ${notice.title}`,
            body: notice.content.trim() || notice.category,
          },
          () => setActiveTab('notices')
        );
      }
    });

    const unsubPolls = subscribeToPolls(currentUser.id, (all) => {
      const openPoll = all.find((p) => !p.is_expired) || all[0] || null;
      setFeaturedPoll(openPoll);
    });

    const unsubStudents = subscribeToApprovedStudents((students) => {
      setApprovedPeers(students);
      const nextOnline = students
        .filter((s) => s.is_online)
        .map((s) => s.id)
        .sort();
      setOnlineUserIds((prev) => {
        if (prev.length === nextOnline.length && prev.every((id, i) => id === nextOnline[i])) {
          return prev;
        }
        return nextOnline;
      });
    });

    const unsubPostAlerts = subscribeToNewPostsSignal(currentUser.id, (post) => {
      const body =
        post.content.trim() ||
        (post.hasImage ? 'Shared a study photo in the feed' : 'Shared a new voice note');
      appendNotifEvent({
        id: `post_${post.id}`,
        category: 'post',
        title: `${post.authorName} posted in HSC Study Feed`,
        body,
        createdAt: new Date().toISOString(),
        actorName: post.authorName,
        targetTab: 'feed',
      });
      pushPopupNotification(
        {
          id: `post_${post.id}`,
          kind: 'post',
          title: `${post.authorName} posted in HSC Study Feed`,
          body,
        },
        () => setActiveTab('feed')
      );
    });

    const unsubBatchAlerts = subscribeToNewBatchMessagesSignal(currentUser.id, (msg) => {
      const body =
        msg.content.trim() ||
        (msg.attachmentName
          ? `Shared file: ${msg.attachmentName}`
          : msg.hasVoice
            ? 'Sent a voice message'
            : 'Sent a photo');
      appendNotifEvent({
        id: `bmsg_${msg.id}`,
        category: 'batch',
        title: `${msg.senderName} · HSC Group Chat`,
        body,
        createdAt: new Date().toISOString(),
        actorName: msg.senderName,
        targetTab: 'messages',
      });

      const viewingGroupInFocus =
        activeTabRef.current === 'messages' &&
        !dmPeerIdRef.current &&
        document.visibilityState === 'visible';
      if (viewingGroupInFocus) return;

      pushPopupNotification(
        {
          id: `bmsg_${msg.id}`,
          kind: 'batch',
          title: `${msg.senderName} · HSC Group Chat`,
          body,
        },
        () => {
          setDmPeerId(null);
          setActiveTab('messages');
        }
      );
    });

    let dmInit = false;
    const prevDmTimestamps = new Map<string, string>();
    const unsubDmAlerts = subscribeToDmThreads(currentUser.id, (threads) => {
      setDmThreadsMap(threads);
      let totalUnread = 0;
      for (const [peerId, meta] of Object.entries(threads)) {
        totalUnread += meta.unread_count || 0;
        const last = meta.last_message;
        const lastAt = last?.created_at || '';

        if (!dmInit) {
          if (lastAt) prevDmTimestamps.set(peerId, lastAt);
          continue;
        }

        const prevAt = prevDmTimestamps.get(peerId) || '';
        if (last && lastAt && lastAt !== prevAt) {
          prevDmTimestamps.set(peerId, lastAt);
          if (last.sender_id && last.sender_id !== currentUser.id) {
            const peerName =
              approvedPeersRef.current.find((p) => p.id === peerId)?.full_name || 'Classmate';
            const body =
              last.content.trim() ||
              (last.attachment_name
                ? `Sent you a file: ${last.attachment_name}`
                : last.voice_url
                  ? 'Sent you a voice message'
                  : 'Sent you a photo');
            appendNotifEvent({
              id: `dm_${peerId}_${lastAt}`,
              category: 'dm',
              title: `New message from ${peerName}`,
              body,
              createdAt: lastAt,
              actorName: peerName,
              peerId,
              targetTab: 'messages',
            });

            const viewingThisDm =
              activeTabRef.current === 'messages' &&
              dmPeerIdRef.current === peerId &&
              document.visibilityState === 'visible';
            if (!viewingThisDm) {
              pushPopupNotification(
                {
                  id: `dm_${peerId}_${lastAt}`,
                  kind: 'dm',
                  title: `New message from ${peerName}`,
                  body,
                  peerId,
                },
                () => openDirectMessage(peerId)
              );
            }
          }
        }
      }
      dmInit = true;
      setUnreadDmCount(totalUnread);
    });

    const unsubBookmarks = subscribeToUserBookmarks(currentUser.id, setBookmarks);
    const unsubMonetizeCfg = subscribeToMonetizationSettings(setMonetizationSettings);
    const unsubSponsorAds = subscribeToSponsorAds(setSponsorAds);
    const unsubMyProPass = subscribeToMyProPass(currentUser.id, setMyProPass);
    const unsubProOrders = subscribeToProOrders(currentUser, setProOrders);
    const unsubFriendships = subscribeToFriendships(currentUser.id, setFriendships);
    const unsubUserBlocks = subscribeToUserBlocks(currentUser.id, setUserBlocks);
    const unsubIncomingCalls = subscribeToIncomingCalls(currentUser.id, setIncomingCalls);

    updateLastSeenHeartbeat(currentUser.id);
    const heartbeat = window.setInterval(() => {
      updateLastSeenHeartbeat(currentUser.id);
    }, 45_000);

    return () => {
      unsubNotices();
      unsubPolls();
      unsubStudents();
      unsubPostAlerts();
      unsubBatchAlerts();
      unsubDmAlerts();
      unsubBookmarks();
      unsubMonetizeCfg();
      unsubSponsorAds();
      unsubMyProPass();
      unsubProOrders();
      unsubFriendships();
      unsubUserBlocks();
      unsubIncomingCalls();
      window.clearInterval(heartbeat);
    };
  }, [
    isFullyReady,
    currentUser?.id,
    currentUser?.role,
    openDirectMessage,
    pushPopupNotification,
    appendNotifEvent,
  ]);

  const handleEnableDeviceAlerts = async () => {
    setEnablingPush(true);
    setPushNotice(null);
    try {
      const result = await enableDevicePushNotifications();
      setNotifPermission(result.permission);
      setPushNotice(result.message);
      if (result.ok) {
        setAlertsSound(true);
      }
    } finally {
      setEnablingPush(false);
    }
  };

  const handleTestPush = async () => {
    setTestingPush(true);
    try {
      const res = await sendTestPushToSelf();
      setPushNotice(res.message);
    } finally {
      setTestingPush(false);
    }
  };

  const handleToggleNotifications = async () => {
    if (notifPermission !== 'granted') {
      await handleEnableDeviceAlerts();
      return;
    }
    setAlertsSound((v) => !v);
  };

  const parseSdpInit = useCallback((raw: string, fallbackType: RTCSdpType): RTCSessionDescriptionInit => {
    try {
      const parsed = JSON.parse(raw) as { type?: RTCSdpType; sdp?: string };
      if (parsed && typeof parsed.sdp === 'string' && parsed.sdp.length > 0) {
        return { type: parsed.type || fallbackType, sdp: parsed.sdp };
      }
    } catch {
      // Fallback for plain SDP text
    }
    return { type: fallbackType, sdp: raw };
  }, []);

  const cleanupCallResources = useCallback(() => {
    if (ringTimeoutRef.current !== null) {
      window.clearTimeout(ringTimeoutRef.current);
      ringTimeoutRef.current = null;
    }
    stopToneRef.current?.();
    stopToneRef.current = null;
    callSessionUnsubRef.current?.();
    callSessionUnsubRef.current = null;
    remoteIceUnsubRef.current?.();
    remoteIceUnsubRef.current = null;

    if (pcRef.current) {
      try {
        pcRef.current.ontrack = null;
        pcRef.current.onicecandidate = null;
        pcRef.current.onconnectionstatechange = null;
        pcRef.current.close();
      } catch {
        // ignore peer connection close errors
      }
      pcRef.current = null;
    }

    stopMediaStream(localStreamRef.current);
    stopMediaStream(remoteStreamRef.current);
    localStreamRef.current = null;
    remoteStreamRef.current = null;
    pendingRemoteCandidatesRef.current = [];
    answerAppliedRef.current = false;

    setLocalStream(null);
    setRemoteStream(null);
    setActiveCall(null);
    setCallDurationSec(0);
    setMicMuted(false);
    setCamEnabled(true);
    setCallStateLabel('Connecting...');
  }, []);

  useEffect(() => {
    return () => {
      cleanupCallResources();
    };
  }, [cleanupCallResources]);

  useEffect(() => {
    if (!activeCall && incomingCalls.length > 0 && !focusModeRef.current && alertsSoundRef.current) {
      const stopIncomingTone = startCallTone('incoming');
      return () => {
        stopIncomingTone();
      };
    }
  }, [activeCall, incomingCalls.length]);

  useEffect(() => {
    if (!activeCall || activeCall.status !== 'active') {
      setCallDurationSec(0);
      return;
    }
    const timer = window.setInterval(() => {
      setCallDurationSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeCall?.id, activeCall?.status]);

  const flushPendingRemoteCandidates = useCallback(async (pc: RTCPeerConnection) => {
    const queue = pendingRemoteCandidatesRef.current;
    if (queue.length === 0 || !pc.remoteDescription) return;
    pendingRemoteCandidatesRef.current = [];
    for (const cand of queue) {
      try {
        await pc.addIceCandidate(new RTCIceCandidate(cand));
      } catch {
        // ignore stale ICE candidates
      }
    }
  }, []);

  const attachCallSessionWatcher = useCallback(
    (callId: string, pc: RTCPeerConnection, isCaller: boolean) => {
      callSessionUnsubRef.current?.();
      callSessionUnsubRef.current = subscribeToCallSession(callId, async (session) => {
        if (!session) {
          cleanupCallResources();
          return;
        }
        setActiveCall(session);

        if (session.status === 'active') {
          stopToneRef.current?.();
          stopToneRef.current = null;
          if (ringTimeoutRef.current !== null) {
            window.clearTimeout(ringTimeoutRef.current);
            ringTimeoutRef.current = null;
          }
          setCallStateLabel('Connected');

          if (isCaller && session.answer_sdp && !answerAppliedRef.current) {
            answerAppliedRef.current = true;
            try {
              await pc.setRemoteDescription(parseSdpInit(session.answer_sdp, 'answer'));
              await flushPendingRemoteCandidates(pc);
            } catch (err) {
              setCallError(err instanceof Error ? err.message : 'Failed to finalize call connection.');
            }
          }
        } else if (session.status === 'ringing') {
          setCallStateLabel(isCaller ? 'Ringing...' : 'Connecting...');
        } else {
          cleanupCallResources();
        }
      });

      remoteIceUnsubRef.current?.();
      remoteIceUnsubRef.current = subscribeToCallIceCandidates(
        callId,
        isCaller ? 'callee' : 'caller',
        async (cand) => {
          const init: RTCIceCandidateInit = {
            candidate: cand.candidate,
            sdpMid: cand.sdp_mid,
            sdpMLineIndex: cand.sdp_mline_index,
          };
          if (!pc.remoteDescription) {
            pendingRemoteCandidatesRef.current.push(init);
            return;
          }
          try {
            await pc.addIceCandidate(new RTCIceCandidate(init));
          } catch {
            // ignore late ICE candidate errors
          }
        }
      );
    },
    [cleanupCallResources, flushPendingRemoteCandidates, parseSdpInit]
  );

  const handleStartCall = useCallback(
    async (peer: User, callType: CallType) => {
      if (!currentUser) return;
      if (activeCallRef.current) {
        setCallError('Finish your current call before starting another one.');
        return;
      }
      const permissionCheck = canCallPeer(currentUser, peer, friendships, userBlocks);
      if (!permissionCheck.allowed) {
        setCallError(permissionCheck.reason);
        pushPopupNotification(
          {
            id: `call_guard_${peer.id}_${Date.now()}`,
            kind: 'dm',
            title: 'Call Unavailable',
            body: permissionCheck.reason,
            peerId: peer.id,
          },
          () => openDirectMessage(peer.id)
        );
        return;
      }

      setCallError('');
      let createdSession: CallSession | null = null;

      try {
        const stream = await acquireCallMedia(callType);
        localStreamRef.current = stream;
        setLocalStream(stream);
        setMicMuted(false);
        setCamEnabled(callType === 'video');

        const incomingRemote = new MediaStream();
        remoteStreamRef.current = incomingRemote;
        setRemoteStream(incomingRemote);

        const pc = new RTCPeerConnection(WEBRTC_CONFIG);
        pcRef.current = pc;

        stream.getTracks().forEach((track) => {
          pc.addTrack(track, stream);
        });

        pc.ontrack = (event) => {
          const sourceTracks =
            event.streams && event.streams[0]
              ? event.streams[0].getTracks()
              : event.track
                ? [event.track]
                : [];
          let added = false;
          for (const t of sourceTracks) {
            if (!incomingRemote.getTracks().some((existing) => existing.id === t.id)) {
              incomingRemote.addTrack(t);
              added = true;
            }
          }
          if (added) {
            setRemoteStream(new MediaStream(incomingRemote.getTracks()));
          }
        };

        pc.onconnectionstatechange = () => {
          if (pc.connectionState === 'connected') {
            setCallStateLabel('Connected');
          } else if (pc.connectionState === 'failed') {
            setCallError('Connection lost during the call.');
          }
        };

        let sessionId: string | null = null;
        const localCandidatesQueue: RTCIceCandidateInit[] = [];
        pc.onicecandidate = (event) => {
          if (!event.candidate) return;
          const init = event.candidate.toJSON();
          if (sessionId) {
            void addCallIceCandidate(sessionId, 'caller', currentUser.id, init);
          } else {
            localCandidatesQueue.push(init);
          }
        };

        const offer = await pc.createOffer({
          offerToReceiveAudio: true,
          offerToReceiveVideo: callType === 'video',
        });
        await pc.setLocalDescription(offer);

        createdSession = await createCallSession(
          currentUser,
          peer,
          callType,
          JSON.stringify({ type: offer.type, sdp: offer.sdp })
        );
        sessionId = createdSession.id;
        setActiveCall(createdSession);
        setCallStateLabel('Ringing...');

        if (alertsSoundRef.current && !focusModeRef.current) {
          stopToneRef.current = startCallTone('outgoing');
        }

        for (const queued of localCandidatesQueue) {
          void addCallIceCandidate(createdSession.id, 'caller', currentUser.id, queued);
        }

        attachCallSessionWatcher(createdSession.id, pc, true);

        const targetCallId = createdSession.id;
        ringTimeoutRef.current = window.setTimeout(() => {
          const cur = activeCallRef.current;
          if (cur && cur.id === targetCallId && cur.status === 'ringing') {
            void updateCallSession(targetCallId, {
              status: 'missed',
              ended_at: new Date().toISOString(),
            }).catch(() => {});
          }
        }, 45_000);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to start call.';
        if (createdSession) {
          void updateCallSession(createdSession.id, {
            status: 'ended',
            ended_at: new Date().toISOString(),
          }).catch(() => {});
        }
        cleanupCallResources();
        setCallError(msg);
        pushPopupNotification(
          {
            id: `call_err_${Date.now()}`,
            kind: 'dm',
            title: 'Call Failed',
            body: msg,
            peerId: peer.id,
          },
          () => openDirectMessage(peer.id)
        );
      }
    },
    [
      attachCallSessionWatcher,
      cleanupCallResources,
      currentUser,
      friendships,
      openDirectMessage,
      pushPopupNotification,
      userBlocks,
    ]
  );

  const handleAcceptIncomingCall = useCallback(
    async (call: CallSession) => {
      if (!currentUser || activeCallRef.current) return;
      setCallError('');

      try {
        const stream = await acquireCallMedia(call.call_type);
        localStreamRef.current = stream;
        setLocalStream(stream);
        setMicMuted(false);
        setCamEnabled(call.call_type === 'video');

        const incomingRemote = new MediaStream();
        remoteStreamRef.current = incomingRemote;
        setRemoteStream(incomingRemote);

        const pc = new RTCPeerConnection(WEBRTC_CONFIG);
        pcRef.current = pc;

        stream.getTracks().forEach((track) => {
          pc.addTrack(track, stream);
        });

        pc.ontrack = (event) => {
          const sourceTracks =
            event.streams && event.streams[0]
              ? event.streams[0].getTracks()
              : event.track
                ? [event.track]
                : [];
          let added = false;
          for (const t of sourceTracks) {
            if (!incomingRemote.getTracks().some((existing) => existing.id === t.id)) {
              incomingRemote.addTrack(t);
              added = true;
            }
          }
          if (added) {
            setRemoteStream(new MediaStream(incomingRemote.getTracks()));
          }
        };

        pc.onconnectionstatechange = () => {
          if (pc.connectionState === 'connected') {
            setCallStateLabel('Connected');
          } else if (pc.connectionState === 'failed') {
            setCallError('Connection lost during the call.');
          }
        };

        pc.onicecandidate = (event) => {
          if (!event.candidate) return;
          void addCallIceCandidate(call.id, 'callee', currentUser.id, event.candidate.toJSON());
        };

        attachCallSessionWatcher(call.id, pc, false);

        await pc.setRemoteDescription(parseSdpInit(call.offer_sdp, 'offer'));
        await flushPendingRemoteCandidates(pc);

        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        const ts = new Date().toISOString();
        setActiveCall({
          ...call,
          status: 'active',
          answered_at: ts,
        });
        setCallStateLabel('Connected');

        await updateCallSession(call.id, {
          status: 'active',
          answer_sdp: JSON.stringify({ type: answer.type, sdp: answer.sdp }),
          answered_at: ts,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to answer call.';
        cleanupCallResources();
        setCallError(msg);
      }
    },
    [
      attachCallSessionWatcher,
      cleanupCallResources,
      currentUser,
      flushPendingRemoteCandidates,
      parseSdpInit,
    ]
  );

  const handleDeclineIncomingCall = useCallback(async (call: CallSession) => {
    setCallError('');
    try {
      await updateCallSession(call.id, {
        status: 'declined',
        ended_at: new Date().toISOString(),
      });
    } catch {
      // ignore decline sync failure
    }
  }, []);

  const handleEndCall = useCallback(async () => {
    const cur = activeCallRef.current;
    cleanupCallResources();
    if (!cur) return;
    const nextStatus =
      cur.status === 'ringing' && cur.caller_id === currentUser?.id ? 'missed' : 'ended';
    await updateCallSession(cur.id, {
      status: nextStatus,
      ended_at: new Date().toISOString(),
    }).catch(() => {});
  }, [cleanupCallResources, currentUser?.id]);

  const handleToggleMic = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    setMicMuted((prev) => {
      const next = !prev;
      stream.getAudioTracks().forEach((t) => {
        t.enabled = !next;
      });
      return next;
    });
  }, []);

  const handleToggleCam = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    setCamEnabled((prev) => {
      const next = !prev;
      stream.getVideoTracks().forEach((t) => {
        t.enabled = next;
      });
      return next;
    });
  }, []);

  const handleLogout = async () => {
    cleanupCallResources();
    void clearFormulaVaultApiCache();
    try {
      window.localStorage.removeItem('hsc_os_auth_hint');
    } catch {
      // ignore storage errors
    }
    await signOut(firebaseAuth).catch(() => {});
    setCurrentUser(null);
    setAuthScreenMode(null);
    setActiveTab('feed');
    setProfileUserId(null);
    setDmPeerId(null);
    setToasts([]);
    setAllNotices([]);
    setDmThreadsMap({});
    setRecentNotifEvents([]);
    setReadNotifIds(new Set());
    setUnreadDmCount(0);
    setBookmarks([]);
    setFriendships([]);
    setUserBlocks([]);
    setIncomingCalls([]);
    setCallError('');
    setMyProPass(null);
    setProOrders([]);
    setBiometricEnrolled(false);
    setBiometricUnlocked(false);
  };

  const hasProPass = useMemo(() => isProPassActive(myProPass), [myProPass]);
  const [interstitialOpen, setInterstitialOpen] = useState(false);
  const [interstitialAd, setInterstitialAd] = useState<SponsorAd | null>(null);

  const mergedAds = useMemo(() => {
    if (remoteSyncedAds.length === 0) return sponsorAds;
    const seen = new Set(sponsorAds.map((a) => a.id));
    return [...sponsorAds, ...remoteSyncedAds.filter((a) => !seen.has(a.id))];
  }, [sponsorAds, remoteSyncedAds]);

  // Auto-sync external JSON ad feed when configured
  useEffect(() => {
    const feedUrl = monetizationSettings.ad_feed_url.trim();
    if (!isFullyReady || !monetizationSettings.ads_enabled || !monetizationSettings.auto_sync_enabled || !feedUrl) {
      setRemoteSyncedAds([]);
      setRemoteAdsLoading(false);
      return;
    }
    let cancelled = false;
    const runSync = (initial = false) => {
      if (initial) setRemoteAdsLoading(true);
      void fetchRemoteSyncedAds()
        .then((res) => {
          if (!cancelled) setRemoteSyncedAds(res.ads);
        })
        .catch(() => {
          // Keep existing synced ads if temporary network error
        })
        .finally(() => {
          if (!cancelled) setRemoteAdsLoading(false);
        });
    };
    runSync(true);
    const timer = window.setInterval(() => runSync(false), 180_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [
    isFullyReady,
    monetizationSettings.ads_enabled,
    monetizationSettings.auto_sync_enabled,
    monetizationSettings.ad_feed_url,
  ]);

  // Enforce AdSense Auto Ads + pause/unpause & hide interstitials for Pro pass holders
  useEffect(() => {
    const onPublicSeoView = !currentUser && !authScreenMode;
    const adsEngineReady = isFullyReady || onPublicSeoView;
    const suppressAds = !adsEngineReady || hasProPass || !monetizationSettings.ads_enabled;
    if (suppressAds || !isFullyReady) {
      setInterstitialOpen(false);
    }
    syncAdSenseEngine({
      isReady: adsEngineReady,
      isPro: hasProPass,
      settings: monetizationSettings,
    });
  }, [isFullyReady, currentUser, authScreenMode, hasProPass, monetizationSettings]);

  const interstitialEligibleTabs = useMemo<ReadonlySet<string>>(
    () => new Set(['formulas', 'games', 'resources', 'hub', 'notices', 'polls']),
    []
  );

  const hasEligibleInterstitialAd = useMemo(() => {
    const hasAdsenseInterstitial =
      isValidAdsenseClient(monetizationSettings.adsense_client_id) &&
      isValidAdsenseSlot(
        monetizationSettings.adsense_slot_interstitial || monetizationSettings.adsense_slot_feed
      );
    const hasInterstitialSponsor = mergedAds.some(
      (a) =>
        a.active &&
        (monetizationSettings.auto_sync_enabled ||
          a.placement === 'interstitial' ||
          a.category === 'Video Spotlight')
    );
    return hasAdsenseInterstitial || hasInterstitialSponsor;
  }, [monetizationSettings, mergedAds]);

  const triggerPacedInterstitial = useCallback(() => {
    setInterstitialAd(null);
    setInterstitialOpen(true);
  }, []);

  // Activity-intensity ad-pacing algorithm: waits for natural calm breaks instead of interrupting high-activity bursts
  useActivityAdPacer({
    enabled:
      isFullyReady &&
      !hasProPass &&
      !focusMode &&
      monetizationSettings.ads_enabled &&
      monetizationSettings.interstitial_enabled,
    hasEligibleAd: hasEligibleInterstitialAd,
    activeTab,
    eligibleTabs: interstitialEligibleTabs,
    calmDelayMs: 2500,
    cooldownMs: 180_000,
    onShowInterstitial: triggerPacedInterstitial,
  });

  const handleOpenWatchBreak = useCallback(
    (ad: SponsorAd) => {
      if (hasProPass || !monetizationSettings.ads_enabled) return;
      setInterstitialAd(ad);
      setInterstitialOpen(true);
    },
    [hasProPass, monetizationSettings.ads_enabled]
  );

  const onlinePeers = useMemo(
    () => approvedPeers.filter((p) => onlineUserIds.includes(p.id)),
    [approvedPeers, onlineUserIds]
  );

  const bookmarkedPostIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.item_type === 'post').map((b) => b.item_id)),
    [bookmarks]
  );

  const bookmarkedResourceIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.item_type === 'resource').map((b) => b.item_id)),
    [bookmarks]
  );

  const facebookNotifications = useMemo<FacebookNotificationEntry[]>(() => {
    if (!currentUser) return [];
    const byId = new Map<string, FacebookNotificationEntry>();
    const peerNameLookup = (id: string) =>
      approvedPeers.find((p) => p.id === id)?.full_name || 'Classmate';

    for (const call of incomingCalls) {
      if (call.status !== 'ringing') continue;
      const id = `call_${call.id}`;
      byId.set(id, {
        id,
        category: 'call',
        title: `${call.caller_name || peerNameLookup(call.caller_id)} is calling (${call.call_type})`,
        body: bn ? 'অডিও বা ভিডিও কল রিসিভ করুন' : 'Incoming audio/video call request',
        createdAt: call.started_at || call.updated_at,
        actorName: call.caller_name,
        peerId: call.caller_id,
        targetTab: 'messages',
        isRead: readNotifIds.has(id),
      });
    }

    for (const f of friendships) {
      if (f.status !== 'pending' || f.recipient_id !== currentUser.id) continue;
      const id = `fr_${f.id}`;
      const requesterName = peerNameLookup(f.requester_id);
      byId.set(id, {
        id,
        category: 'friend_request',
        title: bn
          ? `${requesterName} আপনাকে ফ্রেন্ড রিকোয়েস্ট পাঠিয়েছেন`
          : `${requesterName} sent you a friend request`,
        body: bn
          ? 'কল করতে চাইলে রিকোয়েস্ট গ্রহণ করুন'
          : 'Accept friend request to enable audio & video calls',
        createdAt: f.updated_at || f.created_at,
        actorName: requesterName,
        peerId: f.requester_id,
        targetTab: 'messages',
        isRead: readNotifIds.has(id),
      });
    }

    for (const [peerId, meta] of Object.entries(dmThreadsMap)) {
      const last = meta.last_message;
      if (!last || !last.sender_id || last.sender_id === currentUser.id) continue;
      const lastAt = last.created_at || '';
      const id = `dm_${peerId}_${lastAt || 'latest'}`;
      if (byId.has(id)) continue;
      const peerName = peerNameLookup(peerId);
      const body =
        last.content.trim() ||
        (last.attachment_name
          ? `Shared file: ${last.attachment_name}`
          : last.voice_url
            ? 'Sent a voice message'
            : 'Sent a photo');
      byId.set(id, {
        id,
        category: 'dm',
        title: bn ? `${peerName} নতুন মেসেজ দিয়েছেন` : `Message from ${peerName}`,
        body,
        createdAt: lastAt,
        actorName: peerName,
        peerId,
        targetTab: 'messages',
        isRead: meta.unread_count === 0 && readNotifIds.has(id) ? true : readNotifIds.has(id),
      });
    }

    for (const ev of recentNotifEvents) {
      if (byId.has(ev.id)) continue;
      byId.set(ev.id, {
        ...ev,
        isRead: readNotifIds.has(ev.id),
      });
    }

    for (const notice of allNotices) {
      if (notice.author_id === currentUser.id && !notice.pinned) continue;
      const id = `notice_${notice.id}`;
      if (byId.has(id)) continue;
      byId.set(id, {
        id,
        category: 'notice',
        title: notice.title,
        body: notice.content.trim() || notice.category,
        createdAt: notice.created_at,
        actorName: notice.author_name,
        targetTab: 'notices',
        isRead: readNotifIds.has(id),
      });
    }

    return Array.from(byId.values())
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
      .slice(0, 40);
  }, [
    currentUser,
    approvedPeers,
    incomingCalls,
    friendships,
    dmThreadsMap,
    recentNotifEvents,
    allNotices,
    readNotifIds,
    bn,
  ]);

  const persistReadNotifIds = useCallback(
    (nextSet: Set<string>) => {
      if (!currentUser?.id) return;
      try {
        const latestIds = Array.from(nextSet).slice(-150);
        window.localStorage.setItem(`hsc_os_read_notifs_${currentUser.id}`, JSON.stringify(latestIds));
      } catch {
        // ignore storage errors
      }
    },
    [currentUser?.id]
  );

  const handleMarkNotificationRead = useCallback(
    (id: string) => {
      setReadNotifIds((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        persistReadNotifIds(next);
        return next;
      });
    },
    [persistReadNotifIds]
  );

  const handleMarkAllNotificationsRead = useCallback(() => {
    setReadNotifIds((prev) => {
      const next = new Set(prev);
      for (const item of facebookNotifications) {
        next.add(item.id);
      }
      persistReadNotifIds(next);
      return next;
    });
  }, [facebookNotifications, persistReadNotifIds]);

  const handleSelectFacebookNotification = useCallback(
    (item: FacebookNotificationEntry) => {
      handleMarkNotificationRead(item.id);
      if (item.targetTab === 'notices') {
        setActiveTab('notices');
      } else if (item.targetTab === 'feed') {
        setActiveTab(focusMode ? 'hub' : 'feed');
      } else if (item.targetTab === 'profile') {
        if (item.peerId) {
          openProfile(item.peerId);
        } else {
          setActiveTab('profile');
        }
      } else {
        if (item.peerId) {
          setDmPeerId(item.peerId);
        } else {
          setDmPeerId(null);
        }
        setActiveTab('messages');
      }
    },
    [handleMarkNotificationRead, focusMode, openProfile]
  );

  const backHandlerStateRef = useRef({
    isFullyReady,
    authScreenMode,
    spotlightOpen,
    downloadAppOpen,
    interstitialOpen,
    activeTab,
    dmPeerId,
    profileUserId,
    currentUserId: currentUser?.id || null,
    focusMode,
  });
  backHandlerStateRef.current = {
    isFullyReady,
    authScreenMode,
    spotlightOpen,
    downloadAppOpen,
    interstitialOpen,
    activeTab,
    dmPeerId,
    profileUserId,
    currentUserId: currentUser?.id || null,
    focusMode,
  };

  useEffect(() => {
    if (typeof window === 'undefined' || backgroundProbeOnly) return;
    const handleHardwareBack = (event: Event) => {
      const s = backHandlerStateRef.current;
      if (!s.isFullyReady) {
        if (s.authScreenMode) {
          event.preventDefault();
          setAuthScreenMode(null);
          onBackToPublic?.();
        }
        return;
      }
      if (s.spotlightOpen) {
        event.preventDefault();
        setSpotlightOpen(false);
        return;
      }
      if (s.downloadAppOpen) {
        event.preventDefault();
        setDownloadAppOpen(false);
        return;
      }
      if (s.interstitialOpen) {
        event.preventDefault();
        setInterstitialOpen(false);
        return;
      }
      if (s.activeTab === 'messages' && s.dmPeerId) {
        event.preventDefault();
        setDmPeerId(null);
        return;
      }
      if (s.activeTab === 'profile' && s.profileUserId && s.profileUserId !== s.currentUserId) {
        event.preventDefault();
        setProfileUserId(null);
        return;
      }
      const homeTab: NavTab = s.focusMode ? 'hub' : 'feed';
      if (s.activeTab !== homeTab) {
        event.preventDefault();
        setActiveTab(homeTab);
      }
    };
    window.addEventListener('hsc-os-back', handleHardwareBack);
    return () => {
      window.removeEventListener('hsc-os-back', handleHardwareBack);
    };
  }, [backgroundProbeOnly, onBackToPublic]);

  if (backgroundProbeOnly) {
    return null;
  }

  if (booting) {
    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <img
            src="/hsc-logo.svg"
            alt="HSC ULTIMATE OS"
            className="h-9 w-9 rounded-xl object-cover"
          />
          <span className="font-display font-semibold">Loading HSC ULTIMATE OS...</span>
        </div>
      </div>
    );
  }

  if (!isFullyReady) {
    if (!currentUser && !authScreenMode) {
      return (
        <Suspense fallback={<div className="min-h-screen bg-white dark:bg-zinc-950" />}>
          <PublicSeoPortal
            darkMode={darkMode}
            onToggleDark={toggleDarkMode}
            onOpenAuth={(nextMode) => setAuthScreenMode(nextMode || 'login')}
          />
        </Suspense>
      );
    }
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center text-sm text-zinc-500">
            Loading authentication...
          </div>
        }
      >
        <AuthGate
          currentUser={currentUser}
          darkMode={darkMode}
          onToggleDark={toggleDarkMode}
          onAuthenticated={(user) => {
            try {
              window.localStorage.setItem('hsc_os_auth_hint', '1');
            } catch {
              // ignore storage errors
            }
            setCurrentUser(user);
          }}
          onRefreshStatus={refreshAuthStatus}
          onLogout={handleLogout}
          initialMode={authScreenMode || 'login'}
          onBackToPublic={
            !currentUser
              ? () => {
                  setAuthScreenMode(null);
                  onBackToPublic?.();
                }
              : undefined
          }
        />
      </Suspense>
    );
  }

  type NavGroup = 'study' | 'labs' | 'community';

  const navItems: Array<{
    id: NavTab;
    label: string;
    icon: typeof Home;
    group: NavGroup;
    adminOnly?: boolean;
  }> = [
    { id: 'feed', label: bn ? 'স্টাডি ফিড' : 'Study Feed', icon: Home, group: 'study' },
    { id: 'hub', label: bn ? 'একাডেমিক হাব' : 'Academic Hub', icon: GraduationCap, group: 'study' },
    { id: 'formulas', label: bn ? 'সূত্র ভাণ্ডার' : 'Formula Vault', icon: Atom, group: 'study' },
    { id: 'resources', label: bn ? 'রিসোর্স লাইব্রেরি' : 'Resources', icon: BookOpen, group: 'study' },
    { id: 'ai-studio', label: bn ? 'AI স্টাডি স্টুডিও' : 'AI Study Studio', icon: Sparkles, group: 'labs' },
    { id: 'results', label: bn ? 'বোর্ড রেজাল্ট' : 'Board Results', icon: FileCheck2, group: 'labs' },
    { id: 'lab3d', label: bn ? '3D বিজ্ঞান ল্যাব' : '3D Science Lab', icon: Box, group: 'labs' },
    { id: 'campus-map', label: bn ? 'ক্যাম্পাস ম্যাপ' : 'Campus Map', icon: MapPin, group: 'labs' },
    { id: 'games', label: bn ? 'ব্রেক এরিনা' : 'Break Arena', icon: Gamepad2, group: 'labs' },
    { id: 'messages', label: bn ? 'মেসেজ' : 'Messages', icon: MessageCircle, group: 'community' },
    { id: 'notices', label: bn ? 'নোটিশ বোর্ড' : 'Notices', icon: Megaphone, group: 'community' },
    { id: 'polls', label: bn ? 'পোলস' : 'Polls', icon: BarChart3, group: 'community' },
    { id: 'directory', label: bn ? 'শিক্ষার্থী তালিকা' : 'Students', icon: Users, group: 'community' },
    { id: 'monetize', label: bn ? 'প্রো, সাপোর্ট ও আয়' : 'Pro, Support & Earn', icon: Crown, group: 'community' },
    { id: 'profile', label: bn ? 'প্রোফাইল' : 'Profile', icon: UserIcon, group: 'community' },
    ...(currentUser?.role === 'admin'
      ? [
          {
            id: 'admin' as NavTab,
            label: bn ? 'অ্যাডমিন' : 'Admin',
            icon: ShieldCheck,
            group: 'community' as NavGroup,
            adminOnly: true,
          },
        ]
      : []),
  ];

  const navGroupLabels: Record<NavGroup, string> = {
    study: bn ? 'মূল পড়াশোনা' : 'Study Workspace',
    labs: bn ? 'ল্যাব, রেজাল্ট ও AI' : 'AI, Labs & Results',
    community: bn ? 'কমিউনিটি ও অ্যাকাউন্ট' : 'Community & Account',
  };

  const visibleNavItems = focusMode
    ? navItems.filter(
        (item) =>
          item.id !== 'feed' &&
          item.id !== 'games' &&
          item.id !== 'polls' &&
          item.id !== 'directory'
      )
    : navItems;

  const groupedNavSections: Array<{ group: NavGroup; label: string; items: typeof visibleNavItems }> = (
    ['study', 'labs', 'community'] as const
  )
    .map((group) => ({
      group,
      label: navGroupLabels[group],
      items: visibleNavItems.filter((item) => item.group === group),
    }))
    .filter((section) => section.items.length > 0);

  const mobileTabIds: readonly NavTab[] = focusMode
    ? ['hub', 'formulas', 'ai-studio', 'resources']
    : ['hub', 'formulas', 'resources', 'messages'];
  const mobileTabs = mobileTabIds
    .map((id) => visibleNavItems.find((n) => n.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const requiresBiometricUnlock = Boolean(currentUser && biometricEnrolled && !biometricUnlocked);

  const wideWorkspace =
    activeTab === 'messages' ||
    activeTab === 'admin' ||
    activeTab === 'resources' ||
    activeTab === 'hub' ||
    activeTab === 'formulas' ||
    activeTab === 'results' ||
    activeTab === 'ai-studio' ||
    activeTab === 'lab3d' ||
    activeTab === 'campus-map' ||
    activeTab === 'games' ||
    activeTab === 'monetize';

  const alertsLabel =
    notifPermission !== 'granted'
      ? bn
        ? 'নোটিফিকেশন চালু করুন'
        : 'Enable Phone Bar Alerts'
      : alertsSound
        ? bn
          ? 'নোটিফিকেশন চালু'
          : 'Phone Bar Alerts On'
        : bn
          ? 'নোটিফিকেশন মিউট'
          : 'Phone Bar (Muted)';

  const showDeviceAlertBanner =
    !isNativeApp &&
    (Boolean(pushNotice) ||
      (notifPermission !== 'granted' && notifPermission !== 'unsupported' && !bannerDismissed));

  const pageHeadingMap: Record<NavTab, string> = {
    feed: bn ? 'স্টাডি ফিড' : 'Study Feed',
    messages: bn ? 'গ্রুপ চ্যাট ও ডাইরেক্ট মেসেজ' : 'Group Chat & Direct Messages',
    hub: bn ? 'একাডেমিক হাব — অধ্যায়, টাস্ক ও ফোকাস টাইমার' : 'Academic Hub — Chapters, Tasks & Focus Timer',
    formulas: bn
      ? 'সূত্র ভাণ্ডার, বিজ্ঞান ক্যালকুলেটর, পর্যায় সারণি ও GPA'
      : 'Formula Vault, Periodic Table & GPA Calculator',
    results: bn
      ? 'অফিসিয়াল HSC ও SSC বোর্ড রেজাল্ট ও মার্কশিট'
      : 'Official HSC & SSC Board Results & Marksheet',
    'ai-studio': bn ? 'AI স্টাডি স্টুডিও — লাইভ টিউটর ও সলভার' : 'AI Study Studio — Live Tutor, Solver & Focus',
    lab3d: bn ? '3D বিজ্ঞান ও ভেক্টর ল্যাব' : '3D Science & Vector Lab',
    'campus-map': bn ? 'বাংলাদেশ ক্যাম্পাস, লাইব্রেরি ও কেন্দ্র ম্যাপ' : 'Bangladesh Campus, Library & Exam Center Map',
    resources: bn ? 'HSC রিসোর্স ও ফ্ল্যাশকার্ড লাইব্রেরি' : 'HSC Resource Library',
    notices: bn ? 'একাডেমিক নোটিশ' : 'Academic Notices',
    polls: bn ? 'শিক্ষার্থী পোলস' : 'Student Polls',
    games: bn ? 'স্টাডি ব্রেক এরিনা' : 'Study Break Arena',
    monetize: bn ? 'HSC প্রো, স্পন্সর ও আয় কেন্দ্র' : 'HSC Pro, Sponsors & Earn Studio',
    directory: bn ? 'HSC শিক্ষার্থী তালিকা' : 'HSC Student Directory',
    profile: bn ? 'শিক্ষার্থী প্রোফাইল' : 'Student Profile',
    admin: bn ? 'অ্যাডমিন মডারেশন কনসোল' : 'Admin Moderation Console',
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <div className="flex-1 flex flex-col md:flex-row">
      <a
        href="#workspace-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-lg"
      >
        {bn ? 'ওয়ার্কস্পেসে যান' : 'Skip to workspace'}
      </a>
      <ReadingProgressBar
        active={activeTab === 'notices' || activeTab === 'hub'}
        viewKey={activeTab}
      />
      <NotificationToasts
        items={toasts}
        onDismiss={dismissToast}
        onSelect={(item) => {
          dismissToast(item.id);
          if (item.kind === 'post') {
            setActiveTab('feed');
          } else if (item.kind === 'notice') {
            setActiveTab('notices');
          } else if (item.kind === 'dm' && item.peerId) {
            openDirectMessage(item.peerId);
          } else {
            setDmPeerId(null);
            setActiveTab('messages');
          }
        }}
      />

      {/* Desktop Sidebar Navigation */}
      <aside className="hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col justify-between border-r border-zinc-200 dark:border-zinc-800 sticky top-0 h-screen p-4">
        <div className="space-y-5 overflow-y-auto pr-1">
          <div className="flex items-center justify-between px-2">
            <button
              type="button"
              onClick={() => setActiveTab(focusMode ? 'hub' : 'feed')}
              className="flex items-center gap-2.5 text-left"
            >
              <img
                src="/hsc-logo.svg"
                alt="HSC ULTIMATE OS"
                className="h-9 w-9 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <div>
                <span className="font-display text-base font-bold tracking-tight block leading-none">
                  HSC ULTIMATE OS
                </span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {bn ? 'বাংলাদেশ HSC প্ল্যাটফর্ম' : 'Bangladesh HSC Platform'}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle light or dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <nav className="space-y-4">
            {groupedNavSections.map((section) => (
              <div key={section.group} className="space-y-1">
                <p className="px-3.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {section.label}
                </p>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    activeTab === item.id &&
                    (item.id !== 'profile' || profileUserId === null || profileUserId === currentUser?.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => prefetchTab(item.id)}
                      onFocus={() => prefetchTab(item.id)}
                      onTouchStart={() => prefetchTab(item.id)}
                      onClick={() => {
                        if (item.id === 'profile' && currentUser) setProfileUserId(currentUser.id);
                        if (item.id === 'messages') setDmPeerId(null);
                        setActiveTab(item.id);
                      }}
                      className={`btn-press w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-violet-600 text-white shadow-sm shadow-violet-600/20'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.id === 'messages' && unreadDmCount > 0 && (
                        <span
                          className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md tabular-nums ${
                            isActive ? 'bg-white/20 text-white' : 'bg-violet-600 text-white'
                          }`}
                        >
                          {unreadDmCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* User Footer */}
        {currentUser && (
          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleNotifications}
                className="flex-1 flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  {alertsSound ? (
                    <BellRing className="h-3.5 w-3.5 shrink-0 text-violet-500" />
                  ) : (
                    <Bell className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  )}
                  <span className="truncate">{alertsLabel}</span>
                </span>
                {notifPermission === 'granted' && (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                )}
              </button>
              {notifPermission === 'granted' && (
                <button
                  type="button"
                  disabled={testingPush}
                  onClick={handleTestPush}
                  title="Send a real background test push to this device"
                  className="shrink-0 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-2 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 disabled:opacity-60"
                >
                  {testingPush ? '...' : 'Test'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => openProfile(currentUser.id)}
              className="w-full flex items-center gap-2.5 rounded-xl p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-left transition-colors"
            >
              <Avatar name={currentUser.full_name} src={currentUser.avatar_url} size="sm" online />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <p className="text-xs font-semibold truncate">{currentUser.full_name}</p>
                  {currentUser.role === 'admin' && (
                    <AdminVerifiedBadge
                      variant="compact"
                      isPermanent={isPermanentAdminAccount(currentUser)}
                      appLang={appLang}
                    />
                  )}
                </div>
                <p className="text-[11px] text-zinc-500 truncate">
                  {currentUser.section} · {currentUser.role}
                </p>
              </div>
            </button>

            {!isNativeApp && (
              <button
                type="button"
                onClick={() => setDownloadAppOpen(true)}
                className="w-full flex items-center justify-between gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Smartphone className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {bn ? 'Android অ্যাপ ডাউনলোড' : 'Download Android App'}
                  </span>
                </span>
                <Download className="h-3.5 w-3.5 shrink-0" />
              </button>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{bn ? 'সাইন আউট' : 'Sign Out'}</span>
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Top App Bar */}
      <header className="md:hidden sticky top-0 z-30 h-13 px-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setActiveTab(focusMode ? 'hub' : 'feed')}
          className="flex items-center gap-2 min-w-0"
        >
          <img
            src="/hsc-logo.svg"
            alt="HSC ULTIMATE OS"
            className="h-7 w-7 rounded-lg object-cover shrink-0"
          />
          <span className="font-display text-sm font-bold tracking-tight truncate">
            HSC ULTIMATE OS
          </span>
        </button>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={toggleFocusMode}
            aria-label={bn ? 'ফোকাস মোড' : 'Focus Mode'}
            title={bn ? 'ফোকাস মোড চালু/বন্ধ' : 'Toggle Focus Mode'}
            className={`h-8 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
              focusMode
                ? 'border-emerald-500 bg-emerald-600 text-white'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            <span>{focusMode ? (bn ? 'ফোকাস' : 'Focus') : bn ? 'ফোকাস' : 'Focus'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            aria-label={bn ? 'দ্রুত খুঁজুন' : 'Quick Search'}
            className="h-9 w-9 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleChangeLang(bn ? 'en' : 'bn')}
            aria-label={bn ? 'Switch to English' : 'বাংলা মোডে পরিবর্তন করুন'}
            className="h-8 px-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            {bn ? 'EN' : 'বাংলা'}
          </button>
          <Suspense fallback={null}>
            <FacebookNotificationPanel
              items={facebookNotifications}
              bn={bn}
              focusMode={focusMode}
              alertsSound={alertsSound}
              notifPermission={notifPermission}
              onToggleSound={() => setAlertsSound((v) => !v)}
              onEnablePush={() => void handleEnableDeviceAlerts()}
              onMarkRead={handleMarkNotificationRead}
              onMarkAllRead={handleMarkAllNotificationsRead}
              onSelectNotification={handleSelectFacebookNotification}
            />
          </Suspense>
          {!focusMode && (
            <button
              type="button"
              onClick={() => setActiveTab('games')}
              aria-label="Study Break Arena"
              className={`h-9 w-9 flex items-center justify-center rounded-xl ${
                activeTab === 'games'
                  ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40'
                  : 'text-zinc-600 dark:text-zinc-300'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
            </button>
          )}
          {isConfirmedAdminAccount(currentUser) && (
            <AdminVerifiedBadge
              variant="header"
              compactMobile
              isPermanent={isPermanentAdminAccount(currentUser)}
              appLang={appLang}
              active={activeTab === 'admin'}
              onClick={() => setActiveTab('admin')}
            />
          )}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="h-9 w-9 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {currentUser && (
            <Avatar
              name={currentUser.full_name}
              src={currentUser.avatar_url}
              size="xs"
              onClick={() => openProfile(currentUser.id)}
            />
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main id="workspace-main" tabIndex={-1} className="flex-1 min-w-0 pb-20 md:pb-0 flex justify-center focus:outline-none">
        <div
          className={`w-full min-h-screen md:border-x border-zinc-200 dark:border-zinc-800 ${
            wideWorkspace ? 'max-w-5xl' : 'max-w-2xl'
          }`}
        >
          {/* Desktop Top Contextual Strip */}
          <div className="hidden md:flex items-center justify-between gap-3 px-6 h-14 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
            <h1 className="font-display text-sm font-bold truncate">{pageHeadingMap[activeTab]}</h1>
            <div className="flex items-center gap-2.5 shrink-0">
              {isConfirmedAdminAccount(currentUser) && (
                <AdminVerifiedBadge
                  variant="header"
                  isPermanent={isPermanentAdminAccount(currentUser)}
                  appLang={appLang}
                  active={activeTab === 'admin'}
                  onClick={() => setActiveTab('admin')}
                />
              )}
              <Suspense fallback={null}>
                <FacebookNotificationPanel
                  items={facebookNotifications}
                  bn={bn}
                  focusMode={focusMode}
                  alertsSound={alertsSound}
                  notifPermission={notifPermission}
                  onToggleSound={() => setAlertsSound((v) => !v)}
                  onEnablePush={() => void handleEnableDeviceAlerts()}
                  onMarkRead={handleMarkNotificationRead}
                  onMarkAllRead={handleMarkAllNotificationsRead}
                  onSelectNotification={handleSelectFacebookNotification}
                />
              </Suspense>
              <button
                type="button"
                onClick={toggleFocusMode}
                aria-pressed={focusMode}
                className={`btn-press inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  focusMode
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-emerald-500'
                }`}
              >
                {focusMode ? (
                  <BellOff className="h-3.5 w-3.5" />
                ) : (
                  <Target className="h-3.5 w-3.5 text-emerald-500" />
                )}
                <span>
                  {focusMode
                    ? bn
                      ? 'ফোকাস মোড চালু'
                      : 'Focus ON'
                    : bn
                      ? 'ফোকাস মোড'
                      : 'Focus Mode'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSpotlightOpen(true)}
                className="btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-500 hover:border-violet-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <Search className="h-3.5 w-3.5 text-violet-500" />
                <span>{bn ? 'দ্রুত খুঁজুন...' : 'Study Spotlight...'}</span>
                <kbd className="rounded bg-zinc-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px]">
                  ⌘K
                </kbd>
              </button>
              <div
                role="group"
                aria-label={bn ? 'ভাষা মোড' : 'Language mode'}
                className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold"
              >
                <button
                  type="button"
                  onClick={() => handleChangeLang('en')}
                  className={`rounded-md px-2 py-0.5 whitespace-nowrap transition-colors ${
                    !bn ? 'bg-violet-600 text-white' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeLang('bn')}
                  className={`rounded-md px-2 py-0.5 whitespace-nowrap transition-colors ${
                    bn ? 'bg-violet-600 text-white' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  বাংলা
                </button>
              </div>

              {isOffline && (
                <span className="text-xs inline-flex items-center gap-1.5 whitespace-nowrap text-amber-600 dark:text-amber-400 font-medium">
                  <WifiOff className="h-3.5 w-3.5" />
                  {bn ? 'অফলাইন — ইন্টারনেট নেই' : 'Offline — changes will not sync until reconnected'}
                </span>
              )}
            </div>
          </div>

          {focusMode && (
            <div className="border-b border-emerald-500/30 bg-emerald-50/90 dark:bg-emerald-950/35 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200">
              <span className="inline-flex items-center gap-2 font-medium">
                <BellOff className="h-3.5 w-3.5 shrink-0" />
                {bn
                  ? 'ডিপ ফোকাস মোড সক্রিয় — নোটিফিকেশন মিউট এবং স্টাডি ফিড, পোল, তালিকা ও গেমস ট্যাব লুকানো আছে।'
                  : 'Deep Focus Mode active — incoming alerts are muted and Study Feed, Polls, Directory & Games are hidden.'}
              </span>
              <button
                type="button"
                onClick={toggleFocusMode}
                className="rounded-lg border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold hover:bg-emerald-500/15"
              >
                {bn ? 'ফোকাস বন্ধ করুন' : 'Exit Focus'}
              </button>
            </div>
          )}

          {/* Offline Notice Banner */}
          {isOffline && (
            <div className="border-b border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-200">
              <WifiOff className="h-4 w-4 shrink-0" />
              <span>
                You are currently offline. Live feed, chat, and file uploads require an active internet connection.
              </span>
            </div>
          )}

          {/* Device Notification Bar & PWA Install Banner */}
          {showDeviceAlertBanner && (
            <div className="border-b border-violet-200 dark:border-violet-800/60 bg-violet-50/90 dark:bg-violet-950/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-start gap-2.5 min-w-0 flex-1">
                <BellRing className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                <div className="min-w-0 text-xs">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {pushNotice ||
                      (inAppBrowser
                        ? `Opened inside ${inAppBrowser}. Tap menu (⋮) -> Open in Chrome or Safari to get phone notification bar alerts.`
                        : 'Turn on Device Notification Bar alerts to get pop-ups even when the app is closed.')}
                  </p>
                  {isIOS && !isInstalled && (
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      On iPhone/iPad Safari: tap Share, choose Add to Home Screen, then open the app to enable alerts.
                    </p>
                  )}
                  {isRunningInIframe() && notifPermission !== 'granted' && !pushNotice && (
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      If prompted inside preview doesn&apos;t stick, open HSC ULTIMATE OS directly in your browser tab and tap Allow.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {notifPermission !== 'granted' ? (
                  <button
                    type="button"
                    disabled={enablingPush}
                    onClick={handleEnableDeviceAlerts}
                    className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    {enablingPush ? 'Enabling...' : 'Enable Alerts'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={testingPush}
                    onClick={handleTestPush}
                    className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    {testingPush ? 'Testing...' : 'Test Push'}
                  </button>
                )}
                {canInstall && (
                  <button
                    type="button"
                    onClick={() => void promptInstall()}
                    className="inline-flex items-center gap-1 rounded-xl border border-violet-300 dark:border-violet-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Install App
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Dismiss notification banner"
                  onClick={() => {
                    setPushNotice(null);
                    setBannerDismissed(true);
                    window.sessionStorage.setItem('hsc_os_push_banner_dismissed', '1');
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 hover:bg-violet-100 dark:hover:bg-violet-900/40"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="h-24 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 flex flex-col justify-between">
                    <div className="h-3 w-36 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="h-28 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40" />
                    <div className="h-28 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40" />
                  </div>
                </div>
              }
            >
              <div key={activeTab} className="tab-reveal">
              {activeTab === 'feed' && currentUser && (
                <div className="space-y-2">
                  <div className="px-4 sm:px-6 pt-4">
                    <SponsorAdBanner
                      placement="feed"
                      settings={monetizationSettings}
                      ads={mergedAds}
                      isPro={hasProPass}
                      appLang={appLang}
                      onOpenMonetize={() => setActiveTab('monetize')}
                      onWatchSpotlight={handleOpenWatchBreak}
                      adsLoading={remoteAdsLoading}
                      compact
                    />
                  </div>
                  <FeedView
                    currentUser={currentUser}
                    onlineUserIds={onlineUserIds}
                    pinnedNotices={pinnedNotices}
                    bookmarkedPostIds={bookmarkedPostIds}
                    onViewProfile={openProfile}
                    onOpenNotices={() => setActiveTab('notices')}
                  />
                </div>
              )}

              {activeTab === 'messages' && currentUser && (
                requiresBiometricUnlock ? (
                  <BiometricLockGate
                    userId={currentUser.id}
                    studentName={currentUser.full_name}
                    areaLabelEn="Messages & Group Chat"
                    areaLabelBn="মেসেজ ও গ্রুপ চ্যাট"
                    appLang={appLang}
                    onUnlocked={() => setBiometricUnlocked(true)}
                    onReturnToStudy={() => setActiveTab('hub')}
                  />
                ) : (
                  <MessagingView
                    currentUser={currentUser}
                    onlineUserIds={onlineUserIds}
                    initialPeerId={dmPeerId}
                    appLang={appLang}
                    friendships={friendships}
                    userBlocks={userBlocks}
                    onViewProfile={openProfile}
                    onStartCall={handleStartCall}
                    onProfileUpdated={(u) => setCurrentUser(u)}
                  />
                )
              )}

              {activeTab === 'notices' && currentUser && <NoticesView currentUser={currentUser} />}

              {activeTab === 'polls' && currentUser && <PollsView currentUser={currentUser} />}

              {activeTab === 'resources' && currentUser && (
                <div className="space-y-4">
                  <div className="px-4 sm:px-6 pt-4">
                    <SponsorAdBanner
                      placement="feed"
                      settings={monetizationSettings}
                      ads={mergedAds}
                      isPro={hasProPass}
                      appLang={appLang}
                      onOpenMonetize={() => setActiveTab('monetize')}
                      onWatchSpotlight={handleOpenWatchBreak}
                      adsLoading={remoteAdsLoading}
                      compact
                    />
                  </div>
                  <ResourceLibraryView
                    currentUser={currentUser}
                    bookmarkedResourceIds={bookmarkedResourceIds}
                    isPro={hasProPass || currentUser.role === 'admin'}
                    appLang={appLang}
                    onOpenMonetize={() => setActiveTab('monetize')}
                  />
                </div>
              )}

              {activeTab === 'hub' && currentUser && (
                <AcademicHubView
                  currentUser={currentUser}
                  appLang={appLang}
                  isPro={hasProPass || currentUser.role === 'admin'}
                  onOpenMonetize={() => setActiveTab('monetize')}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === 'formulas' && currentUser && (
                <div className="space-y-4">
                  <div className="px-4 sm:px-6 pt-4">
                    <SponsorAdBanner
                      placement="formulas"
                      settings={monetizationSettings}
                      ads={mergedAds}
                      isPro={hasProPass}
                      appLang={appLang}
                      onOpenMonetize={() => setActiveTab('monetize')}
                      onWatchSpotlight={handleOpenWatchBreak}
                      adsLoading={remoteAdsLoading}
                      compact
                    />
                  </div>
                  <FormulaVaultView
                    currentUser={currentUser}
                    appLang={appLang}
                    onChangeLang={handleChangeLang}
                  />
                </div>
              )}

              {activeTab === 'results' && (
                <div className="p-4 sm:p-6 max-w-5xl mx-auto">
                  <BoardResultPortal isBn={bn} defaultExam="hsc" />
                </div>
              )}

              {activeTab === 'ai-studio' && currentUser && (
                <AiStudioView
                  currentUser={currentUser}
                  appLang={appLang}
                  onChangeLang={handleChangeLang}
                />
              )}

              {activeTab === 'lab3d' && (
                <ThreeLabView
                  key={labTarget.nonce}
                  appLang={appLang}
                  initialModule={labTarget.module}
                  initialBioModel={labTarget.bioModel}
                />
              )}

              {activeTab === 'campus-map' && <CampusMapView />}

              {activeTab === 'games' && currentUser && (
                <div className="space-y-4">
                  <div className="px-4 sm:px-6 pt-4">
                    <SponsorAdBanner
                      placement="games"
                      settings={monetizationSettings}
                      ads={mergedAds}
                      isPro={hasProPass}
                      appLang={appLang}
                      onOpenMonetize={() => setActiveTab('monetize')}
                      onWatchSpotlight={handleOpenWatchBreak}
                      adsLoading={remoteAdsLoading}
                      compact
                    />
                  </div>
                  <GamingZoneView
                    currentUser={currentUser}
                    appLang={appLang}
                    onViewProfile={openProfile}
                  />
                </div>
              )}

              {activeTab === 'monetize' && currentUser && (
                <MonetizationView
                  currentUser={currentUser}
                  appLang={appLang}
                  settings={monetizationSettings}
                  ads={mergedAds}
                  myProPass={myProPass}
                  orders={proOrders}
                />
              )}

              {activeTab === 'directory' && currentUser && (
                <DirectoryView
                  currentUser={currentUser}
                  onlineUserIds={onlineUserIds}
                  friendships={friendships}
                  userBlocks={userBlocks}
                  onViewProfile={openProfile}
                  onMessageUser={openDirectMessage}
                  onStartCall={handleStartCall}
                />
              )}

              {activeTab === 'profile' && currentUser && (
                (profileUserId === null || profileUserId === currentUser.id) && requiresBiometricUnlock ? (
                  <BiometricLockGate
                    userId={currentUser.id}
                    studentName={currentUser.full_name}
                    areaLabelEn="Student Profile"
                    areaLabelBn="শিক্ষার্থী প্রোফাইল"
                    appLang={appLang}
                    onUnlocked={() => setBiometricUnlocked(true)}
                    onReturnToStudy={() => setActiveTab('hub')}
                  />
                ) : (
                  <div className="space-y-4">
                    <ProfileView
                      profileUserId={profileUserId ?? currentUser.id}
                      currentUser={currentUser}
                      onlineUserIds={onlineUserIds}
                      bookmarks={bookmarks}
                      bookmarkedPostIds={bookmarkedPostIds}
                      appLang={appLang}
                      friendships={friendships}
                      userBlocks={userBlocks}
                      onStartCall={handleStartCall}
                      onProfileUpdated={(u) => setCurrentUser(u)}
                      onViewProfile={openProfile}
                      onMessageUser={openDirectMessage}
                      onBiometricChanged={refreshBiometricStatus}
                      onLockNow={() => setBiometricUnlocked(false)}
                    />
                    {(profileUserId === null || profileUserId === currentUser.id) && (
                      <div className="px-6 pb-8 md:hidden space-y-2.5">
                        {isNativeApp ? (
                          <button
                            type="button"
                            onClick={() => setAndroidUpdateCheckTick((n) => n + 1)}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 py-2.5 text-xs font-semibold text-violet-700 dark:text-violet-300"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>{bn ? 'অ্যাপ আপডেট যাচাই করুন' : 'Check for App Update'}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDownloadAppOpen(true)}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>{bn ? 'Android অ্যাপ ডাউনলোড (.apk)' : 'Download Android App (.apk)'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                        >
                          Sign Out of HSC ULTIMATE OS
                        </button>
                      </div>
                    )}
                  </div>
                )
              )}

              {activeTab === 'admin' && currentUser?.role === 'admin' && (
                <AdminDashboardView
                  currentUser={currentUser}
                  onNavigateTab={(t) => setActiveTab(t)}
                />
              )}
              </div>
            </Suspense>
          </ErrorBoundary>
        </div>
      </main>

      {/* Right Utility Rail (Desktop XL) */}
      {!wideWorkspace && (
        <aside className="hidden xl:block w-80 shrink-0 p-5 space-y-6 sticky top-0 h-screen overflow-y-auto">
          {/* Student Stream Badge Card */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 bg-zinc-50/70 dark:bg-zinc-900/40">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {bn ? 'একাডেমিক বিভাগ' : 'Academic Track'}
              </span>
              <GraduationCap className="h-4 w-4 text-violet-500" />
            </div>
            <p className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {currentUser?.section || 'Science'}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {bn
                ? 'বাংলাদেশ HSC স্টুডেন্ট ওয়ার্কস্পেস — বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা।'
                : 'Bangladesh HSC Student Workspace — Science, Arts / Humanities & Commerce.'}
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('hub')}
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
            >
              {bn ? 'একাডেমিক হাব খুলুন' : 'Open Academic Hub'}
            </button>
          </div>

          {currentUser && (
            <Suspense fallback={null}>
              <BoardCountdownStreakWidget
                currentUser={currentUser}
                appLang={appLang}
                compact
                onOpenHub={() => setActiveTab('hub')}
              />
            </Suspense>
          )}

          <SponsorAdBanner
            placement="rail"
            settings={monetizationSettings}
            ads={mergedAds}
            isPro={hasProPass}
            appLang={appLang}
            onOpenMonetize={() => setActiveTab('monetize')}
            onWatchSpotlight={handleOpenWatchBreak}
            adsLoading={remoteAdsLoading}
            compact
          />

          {/* Pinned Notices Summary */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                {bn ? 'গুরুত্বপূর্ণ নোটিশ' : 'Pinned Notices'}
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('notices')}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                {bn ? 'সব দেখুন' : 'All'}
              </button>
            </div>
            {pinnedNotices.length === 0 ? (
              <p className="text-xs text-zinc-500">
                {bn ? 'এই মুহূর্তে পিন করা কোনো নোটিশ নেই।' : 'No pinned announcements right now.'}
              </p>
            ) : (
              <div className="space-y-3">
                {pinnedNotices.slice(0, 2).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveTab('notices')}
                    className="w-full text-left group"
                  >
                    <p className="text-[11px] text-violet-600 dark:text-violet-400 flex items-center gap-1">
                      <Pin className="h-3 w-3" />
                      {n.category}
                    </p>
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 group-hover:underline mt-0.5 line-clamp-2">
                      {n.title}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Featured Poll Summary */}
          {featuredPoll && (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                  {bn ? 'শিক্ষার্থী পোল' : 'Student Poll'}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('polls')}
                  className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
                >
                  {bn ? 'ভোট দিন' : 'Vote'}
                </button>
              </div>
              <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                {featuredPoll.question}
              </p>
              <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                {featuredPoll.total_votes} {bn ? 'ভোট পড়েছে' : 'votes cast'}
              </p>
            </div>
          )}

          {/* Online Students */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                {bn ? `অনলাইনে আছেন (${onlinePeers.length})` : `Online Now (${onlinePeers.length})`}
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('directory')}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                {bn ? 'তালিকা' : 'Directory'}
              </button>
            </div>
            {onlinePeers.length === 0 ? (
              <p className="text-xs text-zinc-500">No other classmates online right now.</p>
            ) : (
              <div className="space-y-2.5">
                {onlinePeers.slice(0, 8).map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => openProfile(p.id)}
                      className="flex items-center gap-2 min-w-0 text-left hover:underline"
                    >
                      <Avatar name={p.full_name} src={p.avatar_url} size="xs" online />
                      <span className="text-xs font-medium truncate">{p.full_name}</span>
                    </button>
                    {p.id !== currentUser?.id && (
                      <button
                        type="button"
                        onClick={() => openDirectMessage(p.id)}
                        className="text-[11px] text-violet-600 dark:text-violet-400 hover:underline shrink-0"
                      >
                        DM
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Mobile Fixed Bottom Navigation Bar (4 Core Daily Items + Organized More Sheet) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md pb-safe">
        <div className="grid grid-cols-5 h-16 items-center">
          {mobileTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !mobileMoreOpen;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => prefetchTab(item.id)}
                onFocus={() => prefetchTab(item.id)}
                onTouchStart={() => prefetchTab(item.id)}
                onClick={() => {
                  setMobileMoreOpen(false);
                  if (item.id === 'messages') setDmPeerId(null);
                  setActiveTab(item.id);
                }}
                className={`relative flex flex-col items-center justify-center min-h-[44px] gap-0.5 transition-colors cursor-pointer ${
                  isActive ? 'text-violet-600 dark:text-violet-400' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" />
                  {item.id === 'messages' && unreadDmCount > 0 && (
                    <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-violet-600 text-[10px] font-mono font-bold text-white flex items-center justify-center">
                      {unreadDmCount > 9 ? '9+' : unreadDmCount}
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-medium tracking-tight truncate max-w-full px-1">
                  {item.label}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileMoreOpen((v) => !v)}
            aria-expanded={mobileMoreOpen}
            aria-label={bn ? 'আরও মডিউল দেখুন' : 'More modules'}
            className={`relative flex flex-col items-center justify-center min-h-[44px] gap-0.5 transition-colors cursor-pointer ${
              mobileMoreOpen || !mobileTabIds.includes(activeTab)
                ? 'text-violet-600 dark:text-violet-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <LayoutGrid className="h-5 w-5" />
            <span className="text-[10px] font-medium tracking-tight truncate max-w-full px-1">
              {bn ? 'আরও' : 'More'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Organized Explore / More Bottom Sheet */}
      {mobileMoreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label={bn ? 'সকল মডিউল' : 'Explore Modules'}
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            className="w-full max-h-[78vh] overflow-y-auto rounded-t-3xl border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 pb-8 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {bn ? 'সব মডিউল ও টুলস' : 'Explore All Modules'}
                </h2>
                <p className="text-[11px] text-zinc-500">
                  {focusMode
                    ? bn
                      ? 'ফোকাস মোড চালু — ডিস্ট্র্যাকশন লুকানো আছে'
                      : 'Focus Mode is active — distractions hidden'
                    : bn
                      ? 'একাডেমিক, AI ল্যাব ও কমিউনিটি'
                      : 'Academic, AI Labs, Community & Account'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(false)}
                aria-label={bn ? 'বন্ধ করুন' : 'Close menu'}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {groupedNavSections.map((section) => (
              <div key={section.group} className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {section.label}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          if (item.id === 'profile' && currentUser) setProfileUserId(currentUser.id);
                          if (item.id === 'messages') setDmPeerId(null);
                          setActiveTab(item.id);
                          setMobileMoreOpen(false);
                        }}
                        className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition-colors ${
                          isActive
                            ? 'border-violet-500 bg-violet-600/10 text-violet-700 dark:text-violet-300 font-semibold'
                            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="text-[11px] leading-tight line-clamp-1">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {!isNativeApp && (
              <button
                type="button"
                onClick={() => {
                  setMobileMoreOpen(false);
                  setDownloadAppOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <Download className="h-4 w-4" />
                <span>{bn ? 'Android অ্যাপ ডাউনলোড (.apk)' : 'Download Android App (.apk)'}</span>
              </button>
            )}
          </div>
        </div>
      )}
      </div>

      <Suspense fallback={null}>
        {currentUser && !hasProPass && monetizationSettings.ads_enabled && (
          <SponsorInterstitialModal
            open={interstitialOpen}
            onClose={() => setInterstitialOpen(false)}
            onRewardEarned={async () => {
              await activateRewardedProPass(currentUser.id, monetizationSettings.rewarded_pass_hours);
              setInterstitialOpen(false);
            }}
            rewardLabelEn={`Unlock ${monetizationSettings.rewarded_pass_hours}h Ad-Free Pro Pass`}
            rewardLabelBn={`${monetizationSettings.rewarded_pass_hours} ঘণ্টার প্রো পাস চালু করুন`}
            settings={monetizationSettings}
            ads={mergedAds}
            appLang={appLang}
            preferredAd={interstitialAd}
            isPro={hasProPass}
          />
        )}

        {currentUser && (
          <StudyCommandPalette
            open={spotlightOpen}
            appLang={appLang}
            onClose={() => setSpotlightOpen(false)}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenLabModel={(module, bioModel) => {
              setLabTarget((prev) => ({ module, bioModel, nonce: prev.nonce + 1 }));
              setActiveTab('lab3d');
            }}
          />
        )}

        {currentUser && (
          <CallOverlayModal
            currentUser={currentUser}
            incomingCall={activeCall ? null : incomingCalls[0] || null}
            activeCall={activeCall}
            localStream={localStream}
            remoteStream={remoteStream}
            callStateLabel={callStateLabel}
            callDurationSec={callDurationSec}
            micMuted={micMuted}
            camEnabled={camEnabled}
            callError={callError}
            onAcceptIncoming={(call) => void handleAcceptIncomingCall(call)}
            onDeclineIncoming={(call) => void handleDeclineIncomingCall(call)}
            onEndCall={() => void handleEndCall()}
            onToggleMic={handleToggleMic}
            onToggleCam={handleToggleCam}
          />
        )}
        {!isNativeApp ? (
          <DownloadAppModal
            open={downloadAppOpen}
            onClose={() => setDownloadAppOpen(false)}
            isBn={bn}
          />
        ) : (
          <AndroidUpdateModal
            isBn={bn}
            manualCheckTick={androidUpdateCheckTick}
          />
        )}
      </Suspense>
    </div>
  );
}
