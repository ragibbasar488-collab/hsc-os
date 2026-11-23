import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  BarChart3,
  Bell,
  BellRing,
  CalendarClock,
  Camera,
  Download,
  Gamepad2,
  Home,
  LogOut,
  Megaphone,
  MessageCircle,
  Moon,
  Pin,
  ShieldCheck,
  Sun,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthGate } from './components/AuthGate';
import { Avatar } from './components/Avatar';
import { FeedView } from './components/FeedView';
import {
  NotificationToasts,
  playNotificationChime,
  showDeviceNotification,
  type AppPopupNotification,
} from './components/NotificationCenter';
import { RagDayCountdown } from './components/RagDayCountdown';
import { usePWAInstall } from './hooks/usePWAInstall';
import { BATCH_SECTIONS, TSHIRT_SIZES } from './lib/api';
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
  subscribeToApprovedStudents,
  subscribeToDmThreads,
  subscribeToEventConfig,
  subscribeToNewBatchMessagesSignal,
  subscribeToNewPostsSignal,
  subscribeToNotices,
  subscribeToPolls,
  syncAuthenticatedUser,
  updateLastSeenHeartbeat,
} from './lib/store';
import type { Notice, Poll, RagDayEventConfig, User } from './types';

const MessagingView = lazy(() =>
  import('./components/MessagingView').then((m) => ({ default: m.MessagingView }))
);
const NoticesView = lazy(() =>
  import('./components/NoticesView').then((m) => ({ default: m.NoticesView }))
);
const PollsView = lazy(() =>
  import('./components/PollsView').then((m) => ({ default: m.PollsView }))
);
const MemoriesView = lazy(() =>
  import('./components/MemoriesView').then((m) => ({ default: m.MemoriesView }))
);
const RagDayHubView = lazy(() =>
  import('./components/RagDayHubView').then((m) => ({ default: m.RagDayHubView }))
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

type NavTab =
  | 'feed'
  | 'messages'
  | 'notices'
  | 'polls'
  | 'memories'
  | 'hub'
  | 'games'
  | 'directory'
  | 'profile'
  | 'admin';

const VALID_TABS: ReadonlySet<NavTab> = new Set([
  'feed',
  'messages',
  'notices',
  'polls',
  'memories',
  'hub',
  'games',
  'directory',
  'profile',
  'admin',
]);

function readInitialRoute(): { tab: NavTab; peerId: string | null } {
  if (typeof window === 'undefined') return { tab: 'feed', peerId: null };
  const params = new URLSearchParams(window.location.search);
  const rawTab = params.get('tab') as NavTab | null;
  const peer = params.get('peer');
  const tab = rawTab && VALID_TABS.has(rawTab) ? rawTab : 'feed';
  if (rawTab || peer) {
    window.history.replaceState({}, '', window.location.pathname);
  }
  return { tab, peerId: peer || null };
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [booting, setBooting] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const initialRoute = useMemo(() => readInitialRoute(), []);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [dmPeerId, setDmPeerId] = useState<string | null>(initialRoute.peerId);

  // Side rail summary data (real-time Firestore subscriptions)
  const [pinnedNotices, setPinnedNotices] = useState<Notice[]>([]);
  const [featuredPoll, setFeaturedPoll] = useState<Poll | null>(null);
  const [approvedPeers, setApprovedPeers] = useState<User[]>([]);
  const [onlineUserIds, setOnlineUserIds] = useState<string[]>([]);
  const [eventConfig, setEventConfig] = useState<RagDayEventConfig>({
    title: 'HSC Batch 27 Rag Day',
    eventDate: '2026-12-18T09:00:00.000Z',
  });

  // Real-time & background Web Push notifications state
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
    typeof window !== 'undefined' && window.sessionStorage.getItem('rv27_push_banner_dismissed') === '1'
  );
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const inAppBrowser = useMemo(() => detectInAppBrowser(), []);

  const activeTabRef = useRef(activeTab);
  activeTabRef.current = activeTab;
  const dmPeerIdRef = useRef(dmPeerId);
  dmPeerIdRef.current = dmPeerId;
  const alertsSoundRef = useRef(alertsSound);
  alertsSoundRef.current = alertsSound;
  const approvedPeersRef = useRef<User[]>([]);
  approvedPeersRef.current = approvedPeers;

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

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
      BATCH_SECTIONS.includes(currentUser.section) &&
      TSHIRT_SIZES.includes(currentUser.tshirt_size)
  );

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

  // Register Service Worker, listen for OS notification clicks, & sync existing Push subscription
  useEffect(() => {
    registerPushServiceWorker();
    if (!('serviceWorker' in navigator)) return;

    const handleSwMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; tab?: string; peerId?: string } | undefined;
      if (data?.type !== 'RAGVERSE_NOTIFICATION_CLICK') return;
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

  // Subscribe to live Firestore collections once authenticated & approved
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
    const unsubEvent = subscribeToEventConfig((cfg) => {
      setEventConfig(cfg);
    });

    // Real-time pop-up alerts for newly published posts
    const unsubPostAlerts = subscribeToNewPostsSignal(currentUser.id, (post) => {
      const body =
        post.content.trim() ||
        (post.hasImage ? 'Shared a new photo in the feed' : 'Shared a new voice note');
      pushPopupNotification(
        {
          id: `post_${post.id}`,
          kind: 'post',
          title: `${post.authorName} posted in Batch 27`,
          body,
        },
        () => setActiveTab('feed')
      );
    });

    // Real-time pop-up alerts for newly received Batch Chat messages
    const unsubBatchAlerts = subscribeToNewBatchMessagesSignal(currentUser.id, (msg) => {
      const viewingBatchInFocus =
        activeTabRef.current === 'messages' &&
        !dmPeerIdRef.current &&
        document.visibilityState === 'visible';
      if (viewingBatchInFocus) return;

      const body =
        msg.content.trim() || (msg.hasVoice ? 'Sent a voice message' : 'Sent a photo');
      pushPopupNotification(
        {
          id: `bmsg_${msg.id}`,
          kind: 'batch',
          title: `${msg.senderName} · Batch Group Chat`,
          body,
        },
        () => {
          setDmPeerId(null);
          setActiveTab('messages');
        }
      );
    });

    // Real-time pop-up alerts & unread badge for 1:1 Direct Messages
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
                (last.voice_url ? 'Sent you a voice message' : 'Sent you a photo');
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

    // Presence heartbeat
    updateLastSeenHeartbeat(currentUser.id);
    const heartbeat = window.setInterval(() => {
      updateLastSeenHeartbeat(currentUser.id);
    }, 45_000);

    return () => {
      unsubNotices();
      unsubPolls();
      unsubStudents();
      unsubEvent();
      unsubPostAlerts();
      unsubBatchAlerts();
      unsubDmAlerts();
      window.clearInterval(heartbeat);
    };
  }, [isFullyReady, currentUser?.id, openDirectMessage, pushPopupNotification]);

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
  };

  const onlinePeers = useMemo(
    () => approvedPeers.filter((p) => onlineUserIds.includes(p.id)),
    [approvedPeers, onlineUserIds]
  );

  if (booting) {
    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <img
            src="/src/assets/images/brand_emblem_1795273030826.jpg"
            alt="RAGVERSE 27"
            className="h-9 w-9 rounded-xl object-cover"
          />
          <span className="font-display font-semibold">Loading RAGVERSE 27...</span>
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
    { id: 'feed', label: 'Feed', icon: Home },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'notices', label: 'Notices', icon: Megaphone },
    { id: 'polls', label: 'Polls', icon: BarChart3 },
    { id: 'memories', label: 'Memories', icon: Camera },
    { id: 'hub', label: 'Rag Day Hub', icon: CalendarClock },
    { id: 'games', label: 'Gaming Zone', icon: Gamepad2 },
    { id: 'directory', label: 'Batchmates', icon: Users },
    { id: 'profile', label: 'Profile', icon: UserIcon },
    ...(currentUser?.role === 'admin'
      ? [{ id: 'admin' as NavTab, label: 'Admin', icon: ShieldCheck, adminOnly: true }]
      : []),
  ];

  const mobileTabs = navItems.slice(0, 5);
  const wideWorkspace =
    activeTab === 'messages' || activeTab === 'admin' || activeTab === 'memories' || activeTab === 'games';

  const alertsLabel =
    notifPermission !== 'granted'
      ? 'Enable Phone Bar Alerts'
      : alertsSound
        ? 'Phone Bar Alerts On'
        : 'Phone Bar (Muted)';

  const showDeviceAlertBanner =
    Boolean(pushNotice) || (notifPermission !== 'granted' && notifPermission !== 'unsupported' && !bannerDismissed);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col md:flex-row">
      {/* Real-Time Pop-Up Notifications Overlay */}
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
              onClick={() => setActiveTab('feed')}
              className="flex items-center gap-2.5 text-left"
            >
              <img
                src="/src/assets/images/brand_emblem_1795273030826.jpg"
                alt="RAGVERSE 27"
                className="h-9 w-9 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <div>
                <span className="font-display text-base font-bold tracking-tight block leading-none">
                  RAGVERSE 27
                </span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">HSC Batch 27</span>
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

          {currentUser && (
            <div className={wideWorkspace ? 'block' : 'xl:hidden'}>
              <RagDayCountdown
                compact
                eventConfig={eventConfig}
                currentUser={currentUser}
                onUpdated={setEventConfig}
              />
            </div>
          )}

          <nav className="space-y-1">
            {navItems.map((item) => {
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
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Top App Bar (compact 52px) */}
      <header className="md:hidden sticky top-0 z-30 h-13 px-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveTab('feed')}
          className="flex items-center gap-2"
        >
          <img
            src="/src/assets/images/brand_emblem_1795273030826.jpg"
            alt="RAGVERSE 27"
            className="h-7 w-7 rounded-lg object-cover"
          />
          <span className="font-display text-sm font-bold tracking-tight">RAGVERSE 27</span>
        </button>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={handleToggleNotifications}
            aria-label={alertsLabel}
            title={alertsLabel}
            className="h-10 w-10 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            {alertsSound ? (
              <BellRing className="h-4 w-4 text-violet-500" />
            ) : (
              <Bell className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hub')}
            aria-label="Rag Day Schedule & Farewell Wall"
            className="h-10 w-10 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            <CalendarClock className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('games')}
            aria-label="Gaming Zone"
            className="h-10 w-10 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            <Gamepad2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('directory')}
            aria-label="Batchmates Directory"
            className="h-10 w-10 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
          >
            <Users className="h-4 w-4" />
          </button>
          {currentUser?.role === 'admin' && (
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              aria-label="Admin Console"
              className="h-10 w-10 flex items-center justify-center rounded-xl text-violet-600 dark:text-violet-400"
            >
              <ShieldCheck className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle theme"
            className="h-10 w-10 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300"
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
          {/* Desktop Top Contextual Strip */}
          <div className="hidden md:flex items-center justify-between px-6 h-14 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
            <h1 className="font-display text-sm font-bold capitalize">
              {activeTab === 'directory'
                ? 'HSC Batch 27 Directory'
                : activeTab === 'hub'
                  ? 'Rag Day Schedule & Farewell Wall'
                  : activeTab === 'games'
                    ? 'Batch 27 Gaming Zone'
                    : activeTab}
            </h1>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Cloud synced</span>
          </div>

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
                      If prompted inside preview doesn&apos;t stick, open RagVerse-27 directly in your phone browser tab and tap Allow.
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
                    window.sessionStorage.setItem('rv27_push_banner_dismissed', '1');
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 hover:bg-violet-100 dark:hover:bg-violet-900/40"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          <Suspense
            fallback={
              <div className="p-10 text-center text-xs text-zinc-500">Loading view...</div>
            }
          >
            {activeTab === 'feed' && currentUser && (
              <FeedView
                currentUser={currentUser}
                onlineUserIds={onlineUserIds}
                pinnedNotices={pinnedNotices}
                onViewProfile={openProfile}
                onOpenNotices={() => setActiveTab('notices')}
              />
            )}

            {activeTab === 'messages' && currentUser && (
              <MessagingView
                currentUser={currentUser}
                onlineUserIds={onlineUserIds}
                initialPeerId={dmPeerId}
                onViewProfile={openProfile}
              />
            )}

            {activeTab === 'notices' && currentUser && <NoticesView currentUser={currentUser} />}

            {activeTab === 'polls' && currentUser && <PollsView currentUser={currentUser} />}

            {activeTab === 'memories' && currentUser && (
              <MemoriesView currentUser={currentUser} onViewProfile={openProfile} />
            )}

            {activeTab === 'hub' && currentUser && (
              <RagDayHubView currentUser={currentUser} onViewProfile={openProfile} />
            )}

            {activeTab === 'games' && currentUser && (
              <GamingZoneView currentUser={currentUser} onViewProfile={openProfile} />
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
              <div className="space-y-4">
                <ProfileView
                  profileUserId={profileUserId ?? currentUser.id}
                  currentUser={currentUser}
                  onlineUserIds={onlineUserIds}
                  onProfileUpdated={(u) => setCurrentUser(u)}
                  onViewProfile={openProfile}
                  onMessageUser={openDirectMessage}
                />
                {(profileUserId === null || profileUserId === currentUser.id) && (
                  <div className="px-6 pb-8 md:hidden">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Sign Out of RAGVERSE 27
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'admin' && currentUser?.role === 'admin' && (
              <AdminDashboardView
                currentUser={currentUser}
                onNavigateTab={(t) => setActiveTab(t)}
              />
            )}
          </Suspense>
        </div>
      </main>

      {/* Right Utility Rail (Desktop XL) */}
      {!wideWorkspace && (
        <aside className="hidden xl:block w-80 shrink-0 p-5 space-y-6 sticky top-0 h-screen overflow-y-auto">
          {currentUser && (
            <RagDayCountdown
              eventConfig={eventConfig}
              currentUser={currentUser}
              onUpdated={setEventConfig}
            />
          )}

          {/* Pinned Notices Summary */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                Pinned Notices
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('notices')}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                All
              </button>
            </div>
            {pinnedNotices.length === 0 ? (
              <p className="text-xs text-zinc-500">No pinned announcements right now.</p>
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
                  Batch Poll
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('polls')}
                  className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
                >
                  Vote
                </button>
              </div>
              <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                {featuredPoll.question}
              </p>
              <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                {featuredPoll.total_votes} votes cast
              </p>
            </div>
          )}

          {/* Online Batchmates */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                Online Now ({onlinePeers.length})
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('directory')}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                Directory
              </button>
            </div>
            {onlinePeers.length === 0 ? (
              <p className="text-xs text-zinc-500">No other batchmates online at this moment.</p>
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
                <span className="text-[10px] font-medium tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
