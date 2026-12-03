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
  Gamepad2,
  GraduationCap,
  Home,
  LogOut,
  MapPin,
  Megaphone,
  MessageCircle,
  Moon,
  Pin,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  User as UserIcon,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthGate } from './components/AuthGate';
import { Avatar } from './components/Avatar';
import { BiometricLockGate } from './components/BiometricLockGate';
import { BoardCountdownStreakWidget } from './components/BoardCountdownStreakWidget';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FeedView } from './components/FeedView';
import {
  NotificationToasts,
  playNotificationChime,
  showDeviceNotification,
  type AppPopupNotification,
} from './components/NotificationCenter';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { SponsorAdBanner } from './components/SponsorAdBanner';
import { SponsorInterstitialModal } from './components/SponsorInterstitialModal';
import { StudyCommandPalette } from './components/StudyCommandPalette';
import type { BioModelKey, LabModule } from './components/ThreeLabView';
import { usePWAInstall } from './hooks/usePWAInstall';
import type { AppLanguage } from './data/hscBanglaTranslations';
import { useActivityAdPacer } from './lib/adPacer';
import {
  fetchRemoteSyncedAds,
  isValidAdsenseClient,
  isValidAdsenseSlot,
  syncAdSenseEngine,
} from './lib/adSync';
import { isOfficialAcademicGroup } from './lib/api';
import { firebaseAuth, persistenceReady, testConnection } from './lib/firebase';
import {
  detectInAppBrowser,
  enableDevicePushNotifications,
  isRunningInIframe,
  registerPushServiceWorker,
  sendTestPushToSelf,
  syncExistingPushSubscription,
} from './lib/pushClient';
import {
  DEFAULT_MONETIZATION_SETTINGS,
  activateRewardedProPass,
  isProPassActive,
  subscribeToApprovedStudents,
  subscribeToDmThreads,
  subscribeToMonetizationSettings,
  subscribeToMyProPass,
  subscribeToNewBatchMessagesSignal,
  subscribeToNewPostsSignal,
  subscribeToNotices,
  subscribeToPolls,
  subscribeToProOrders,
  subscribeToSponsorAds,
  subscribeToUserBookmarks,
  syncAuthenticatedUser,
  updateLastSeenHeartbeat,
} from './lib/store';
import { isBiometricLockEnabled } from './lib/webauthn';
import type {
  BookmarkItem,
  MonetizationSettings,
  Notice,
  Poll,
  ProOrder,
  ProPass,
  SponsorAd,
  User,
} from './types';

const MessagingView = lazy(() =>
  import('./components/MessagingView').then((m) => ({ default: m.MessagingView }))
);
const NoticesView = lazy(() =>
  import('./components/NoticesView').then((m) => ({ default: m.NoticesView }))
);
const PollsView = lazy(() =>
  import('./components/PollsView').then((m) => ({ default: m.PollsView }))
);
const ResourceLibraryView = lazy(() =>
  import('./components/ResourceLibraryView').then((m) => ({ default: m.ResourceLibraryView }))
);
const AcademicHubView = lazy(() =>
  import('./components/AcademicHubView').then((m) => ({ default: m.AcademicHubView }))
);
const GamingZoneView = lazy(() =>
  import('./components/GamingZoneView').then((m) => ({ default: m.GamingZoneView }))
);
const DirectoryView = lazy(() =>
  import('./components/DirectoryView').then((m) => ({ default: m.DirectoryView }))
);
const ProfileView = lazy(() =>
  import('./components/ProfileView').then((m) => ({ default: m.ProfileView }))
);
const AdminDashboardView = lazy(() =>
  import('./components/AdminDashboardView').then((m) => ({ default: m.AdminDashboardView }))
);
const FormulaVaultView = lazy(() =>
  import('./components/FormulaVaultView').then((m) => ({ default: m.FormulaVaultView }))
);
const AiStudioView = lazy(() =>
  import('./components/AiStudioView').then((m) => ({ default: m.AiStudioView }))
);
const ThreeLabView = lazy(() =>
  import('./components/ThreeLabView').then((m) => ({ default: m.ThreeLabView }))
);
const CampusMapView = lazy(() =>
  import('./components/CampusMapView').then((m) => ({ default: m.CampusMapView }))
);
const MonetizationView = lazy(() =>
  import('./components/MonetizationView').then((m) => ({ default: m.MonetizationView }))
);

type NavTab =
  | 'feed'
  | 'messages'
  | 'notices'
  | 'polls'
  | 'resources'
  | 'hub'
  | 'formulas'
  | 'ai-studio'
  | 'lab3d'
  | 'campus-map'
  | 'games'
  | 'monetize'
  | 'directory'
  | 'profile'
  | 'admin';

const VALID_TABS: ReadonlySet<NavTab> = new Set([
  'feed',
  'messages',
  'notices',
  'polls',
  'resources',
  'hub',
  'formulas',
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

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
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
  const [booting, setBooting] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const initialRoute = useMemo(() => readInitialRoute(), []);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [dmPeerId, setDmPeerId] = useState<string | null>(initialRoute.peerId);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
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

  const [pinnedNotices, setPinnedNotices] = useState<Notice[]>([]);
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

  const [toasts, setToasts] = useState<AppPopupNotification[]>([]);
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

  useEffect(() => {
    testConnection();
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

    persistenceReady.finally(() => {
      if (!active) return;
      unsubscribeAuth = onAuthStateChanged(firebaseAuth, async (fbUser) => {
        if (!fbUser) {
          setCurrentUser(null);
          setBooting(false);
          return;
        }
        try {
          const synced = await syncAuthenticatedUser(fbUser);
          setCurrentUser(synced);
        } catch (err) {
          console.warn('Initial Firebase profile sync deferred:', err);
        } finally {
          setBooting(false);
        }
      });
    });

    return () => {
      active = false;
      unsubscribeAuth?.();
    };
  }, []);

  const isFullyReady = Boolean(
    currentUser &&
      currentUser.status === 'approved' &&
      currentUser.profile_completed === 1 &&
      isOfficialAcademicGroup(currentUser.section)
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
    if (focusMode && (activeTab === 'feed' || activeTab === 'games')) {
      setActiveTab('hub');
    }
  }, [focusMode, activeTab]);

  useEffect(() => {
    if (!currentUser?.id) {
      setBiometricEnrolled(false);
      setBiometricUnlocked(false);
      return;
    }
    setBiometricEnrolled(isBiometricLockEnabled(currentUser.id));
    setBiometricUnlocked(false);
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
  }, []);

  useEffect(() => {
    if (!isFullyReady || !currentUser) return;
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotifPermission(Notification.permission);
    }
    syncExistingPushSubscription();
  }, [isFullyReady, currentUser?.id]);

  useEffect(() => {
    if (!isFullyReady || !currentUser) return;

    let noticesInit = false;
    const seenNoticeIds = new Set<string>();
    const unsubNotices = subscribeToNotices((all) => {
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
      const viewingGroupInFocus =
        activeTabRef.current === 'messages' &&
        !dmPeerIdRef.current &&
        document.visibilityState === 'visible';
      if (viewingGroupInFocus) return;

      const body =
        msg.content.trim() ||
        (msg.attachmentName
          ? `Shared file: ${msg.attachmentName}`
          : msg.hasVoice
            ? 'Sent a voice message'
            : 'Sent a photo');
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
            const viewingThisDm =
              activeTabRef.current === 'messages' &&
              dmPeerIdRef.current === peerId &&
              document.visibilityState === 'visible';
            if (!viewingThisDm) {
              const peerName =
                approvedPeersRef.current.find((p) => p.id === peerId)?.full_name || 'Classmate';
              const body =
                last.content.trim() ||
                (last.attachment_name
                  ? `Sent you a file: ${last.attachment_name}`
                  : last.voice_url
                    ? 'Sent you a voice message'
                    : 'Sent you a photo');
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
      window.clearInterval(heartbeat);
    };
  }, [isFullyReady, currentUser?.id, currentUser?.role, openDirectMessage, pushPopupNotification]);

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

  const handleLogout = async () => {
    await signOut(firebaseAuth).catch(() => {});
    setCurrentUser(null);
    setActiveTab('feed');
    setProfileUserId(null);
    setDmPeerId(null);
    setToasts([]);
    setUnreadDmCount(0);
    setBookmarks([]);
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
    const suppressAds = !isFullyReady || hasProPass || !monetizationSettings.ads_enabled;
    if (suppressAds) {
      setInterstitialOpen(false);
    }
    syncAdSenseEngine({
      isReady: isFullyReady,
      isPro: hasProPass,
      settings: monetizationSettings,
    });
  }, [isFullyReady, hasProPass, monetizationSettings]);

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
    return (
      <AuthGate
        currentUser={currentUser}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onAuthenticated={(user) => setCurrentUser(user)}
        onRefreshStatus={refreshAuthStatus}
        onLogout={handleLogout}
      />
    );
  }

  const navItems: Array<{ id: NavTab; label: string; icon: typeof Home; adminOnly?: boolean }> = [
    { id: 'feed', label: bn ? 'স্টাডি ফিড' : 'Study Feed', icon: Home },
    { id: 'messages', label: bn ? 'মেসেজ' : 'Messages', icon: MessageCircle },
    { id: 'hub', label: bn ? 'একাডেমিক হাব' : 'Academic Hub', icon: GraduationCap },
    { id: 'formulas', label: bn ? 'সূত্র ভাণ্ডার' : 'Formula Vault', icon: Atom },
    { id: 'ai-studio', label: bn ? 'AI স্টাডি স্টুডিও' : 'AI Study Studio', icon: Sparkles },
    { id: 'lab3d', label: bn ? '3D বিজ্ঞান ল্যাব' : '3D Science Lab', icon: Box },
    { id: 'campus-map', label: bn ? 'ক্যাম্পাস ম্যাপ' : 'Campus Map', icon: MapPin },
    { id: 'resources', label: bn ? 'রিসোর্স লাইব্রেরি' : 'Resources', icon: BookOpen },
    { id: 'notices', label: bn ? 'নোটিশ বোর্ড' : 'Notices', icon: Megaphone },
    { id: 'polls', label: bn ? 'পোলস' : 'Polls', icon: BarChart3 },
    { id: 'games', label: bn ? 'ব্রেক এরিনা' : 'Break Arena', icon: Gamepad2 },
    { id: 'monetize', label: bn ? 'প্রো, সাপোর্ট ও আয়' : 'Pro, Support & Earn', icon: Crown },
    { id: 'directory', label: bn ? 'শিক্ষার্থী তালিকা' : 'Students', icon: Users },
    { id: 'profile', label: bn ? 'প্রোফাইল' : 'Profile', icon: UserIcon },
    ...(currentUser?.role === 'admin'
      ? [{ id: 'admin' as NavTab, label: bn ? 'অ্যাডমিন' : 'Admin', icon: ShieldCheck, adminOnly: true }]
      : []),
  ];

  const visibleNavItems = focusMode
    ? navItems.filter((item) => item.id !== 'feed' && item.id !== 'games')
    : navItems;

  const mobileTabIds: readonly NavTab[] = focusMode
    ? ['hub', 'messages', 'formulas', 'ai-studio', 'resources']
    : ['feed', 'messages', 'hub', 'formulas', 'ai-studio'];
  const mobileTabs = mobileTabIds
    .map((id) => visibleNavItems.find((n) => n.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const mobileQuickLinks: Array<{ id: NavTab; label: string; icon: typeof Home }> = [
    { id: 'monetize', label: bn ? 'সাপোর্ট ও আয়' : 'Support & Earn', icon: Crown },
    { id: 'resources', label: bn ? 'রিসোর্স' : 'Resources', icon: BookOpen },
    { id: 'lab3d', label: bn ? '3D ল্যাব' : '3D Lab', icon: Box },
    { id: 'campus-map', label: bn ? 'ম্যাপ' : 'Campus Map', icon: MapPin },
    { id: 'notices', label: bn ? 'নোটিশ' : 'Notices', icon: Megaphone },
    { id: 'polls', label: bn ? 'পোল' : 'Polls', icon: BarChart3 },
    { id: 'games', label: bn ? 'গেমস' : 'Games', icon: Gamepad2 },
    { id: 'directory', label: bn ? 'শিক্ষার্থী' : 'Students', icon: Users },
  ];
  const visibleMobileQuickLinks = focusMode
    ? mobileQuickLinks.filter((item) => item.id !== 'games')
    : mobileQuickLinks;

  const requiresBiometricUnlock = Boolean(currentUser && biometricEnrolled && !biometricUnlocked);

  const wideWorkspace =
    activeTab === 'messages' ||
    activeTab === 'admin' ||
    activeTab === 'resources' ||
    activeTab === 'hub' ||
    activeTab === 'formulas' ||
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
    Boolean(pushNotice) ||
    (notifPermission !== 'granted' && notifPermission !== 'unsupported' && !bannerDismissed);

  const pageHeadingMap: Record<NavTab, string> = {
    feed: bn ? 'স্টাডি ফিড' : 'Study Feed',
    messages: bn ? 'গ্রুপ চ্যাট ও ডাইরেক্ট মেসেজ' : 'Group Chat & Direct Messages',
    hub: bn ? 'একাডেমিক হাব — অধ্যায়, টাস্ক ও ফোকাস টাইমার' : 'Academic Hub — Chapters, Tasks & Focus Timer',
    formulas: bn
      ? 'সূত্র ভাণ্ডার, বিজ্ঞান ক্যালকুলেটর, পর্যায় সারণি ও GPA'
      : 'Formula Vault, Periodic Table & GPA Calculator',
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
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle light or dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <nav className="space-y-1">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeTab === item.id &&
                (item.id !== 'profile' || profileUserId === null || profileUserId === currentUser?.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'profile' && currentUser) setProfileUserId(currentUser.id);
                    if (item.id === 'messages') setDmPeerId(null);
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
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
                <p className="text-xs font-semibold truncate">{currentUser.full_name}</p>
                <p className="text-[11px] text-zinc-500 truncate">
                  {currentUser.section} · {currentUser.role}
                </p>
              </div>
            </button>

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
          <button
            type="button"
            onClick={handleToggleNotifications}
            aria-label={alertsLabel}
            title={alertsLabel}
            className="h-9 w-9 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            {focusMode ? (
              <BellOff className="h-4 w-4 text-emerald-500" />
            ) : alertsSound ? (
              <BellRing className="h-4 w-4 text-violet-500" />
            ) : (
              <Bell className="h-4 w-4" />
            )}
          </button>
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
          {currentUser?.role === 'admin' && (
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              aria-label="Admin Console"
              className={`h-9 w-9 flex items-center justify-center rounded-xl ${
                activeTab === 'admin'
                  ? 'bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400'
                  : 'text-violet-600 dark:text-violet-400'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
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
      <main className="flex-1 min-w-0 pb-20 md:pb-0 flex justify-center">
        <div
          className={`w-full min-h-screen md:border-x border-zinc-200 dark:border-zinc-800 ${
            wideWorkspace ? 'max-w-5xl' : 'max-w-2xl'
          }`}
        >
          {/* Mobile Scrollable Tool Strip (non-sticky) */}
          <div className="md:hidden flex items-center gap-1.5 overflow-x-auto px-3 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40">
            {visibleMobileQuickLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-violet-600 text-white'
                      : 'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Top Contextual Strip */}
          <div className="hidden md:flex items-center justify-between gap-3 px-6 h-14 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
            <h1 className="font-display text-sm font-bold truncate">{pageHeadingMap[activeTab]}</h1>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleFocusMode}
                aria-pressed={focusMode}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-500 hover:border-violet-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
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

              <span
                className={`text-xs inline-flex items-center gap-1.5 whitespace-nowrap ${
                  isOffline
                    ? 'text-amber-600 dark:text-amber-400 font-medium'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {isOffline ? (
                  <>
                    <WifiOff className="h-3.5 w-3.5" />
                    {bn ? 'অফলাইন — ইন্টারনেট নেই' : 'Offline — changes will not sync until reconnected'}
                  </>
                ) : bn ? (
                  'ক্লাউড সিঙ্কড'
                ) : (
                  'Cloud synced'
                )}
              </span>
            </div>
          </div>

          {focusMode && (
            <div className="border-b border-emerald-500/30 bg-emerald-50/90 dark:bg-emerald-950/35 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200">
              <span className="inline-flex items-center gap-2 font-medium">
                <BellOff className="h-3.5 w-3.5 shrink-0" />
                {bn
                  ? 'ডিপ ফোকাস মোড সক্রিয় — পপআপ নোটিফিকেশন মিউট এবং স্টাডি ফিড ও গেমস ট্যাব লুকানো আছে।'
                  : 'Deep Focus Mode active — incoming alerts are muted and Study Feed & Break Arena tabs are hidden.'}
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
                <div className="p-10 text-center text-xs text-zinc-500">Loading workspace...</div>
              }
            >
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
                    onViewProfile={openProfile}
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
                  onViewProfile={openProfile}
                  onMessageUser={openDirectMessage}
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
                      onProfileUpdated={(u) => setCurrentUser(u)}
                      onViewProfile={openProfile}
                      onMessageUser={openDirectMessage}
                      onBiometricChanged={refreshBiometricStatus}
                      onLockNow={() => setBiometricUnlocked(false)}
                    />
                    {(profileUserId === null || profileUserId === currentUser.id) && (
                      <div className="px-6 pb-8 md:hidden">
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
            <BoardCountdownStreakWidget
              currentUser={currentUser}
              appLang={appLang}
              compact
              onOpenHub={() => setActiveTab('hub')}
            />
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

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md pb-safe">
        <div className="grid grid-cols-5 h-16 items-center">
          {mobileTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'messages') setDmPeerId(null);
                  setActiveTab(item.id);
                }}
                className={`relative flex flex-col items-center justify-center min-h-[44px] gap-0.5 transition-colors ${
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
        </div>
      </nav>
      </div>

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
    </div>
  );
}
