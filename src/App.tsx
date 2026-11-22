import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  BarChart3,
  CalendarClock,
  Camera,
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
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AuthGate } from './components/AuthGate';
import { Avatar } from './components/Avatar';
import { DirectoryView } from './components/DirectoryView';
import { FeedView } from './components/FeedView';
import { GamingZoneView } from './components/GamingZoneView';
import { MemoriesView } from './components/MemoriesView';
import { MessagingView } from './components/MessagingView';
import { NoticesView } from './components/NoticesView';
import { PollsView } from './components/PollsView';
import { ProfileView } from './components/ProfileView';
import { RagDayCountdown } from './components/RagDayCountdown';
import { RagDayHubView } from './components/RagDayHubView';
import { firebaseAuth, persistenceReady, testConnection } from './lib/firebase';
import {
  subscribeToApprovedStudents,
  subscribeToEventConfig,
  subscribeToNotices,
  subscribeToPolls,
  syncAuthenticatedUser,
  updateLastSeenHeartbeat,
} from './lib/store';
import type { Notice, Poll, RagDayEventConfig, User } from './types';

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

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [booting, setBooting] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [activeTab, setActiveTab] = useState<NavTab>('feed');
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [dmPeerId, setDmPeerId] = useState<string | null>(null);

  // Side rail summary data (real-time Firestore subscriptions)
  const [pinnedNotices, setPinnedNotices] = useState<Notice[]>([]);
  const [featuredPoll, setFeaturedPoll] = useState<Poll | null>(null);
  const [approvedPeers, setApprovedPeers] = useState<User[]>([]);
  const [eventConfig, setEventConfig] = useState<RagDayEventConfig>({
    title: 'HSC Batch 27 Rag Day',
    eventDate: '2026-12-18T09:00:00.000Z',
  });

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
    currentUser && currentUser.status === 'approved' && currentUser.profile_completed === 1
  );

  // Subscribe to live Firestore collections once authenticated & approved
  useEffect(() => {
    if (!isFullyReady || !currentUser) return;

    const unsubNotices = subscribeToNotices((all) => {
      setPinnedNotices(all.filter((n) => n.pinned));
    });
    const unsubPolls = subscribeToPolls(currentUser.id, (all) => {
      const openPoll = all.find((p) => !p.is_expired) || all[0] || null;
      setFeaturedPoll(openPoll);
    });
    const unsubStudents = subscribeToApprovedStudents((students) => {
      setApprovedPeers(students);
    });
    const unsubEvent = subscribeToEventConfig((cfg) => {
      setEventConfig(cfg);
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
      window.clearInterval(heartbeat);
    };
  }, [isFullyReady, currentUser?.id]);

  const onlineUserIds = useMemo(
    () => approvedPeers.filter((p) => p.is_online).map((p) => p.id),
    [approvedPeers]
  );

  const handleLogout = async () => {
    await signOut(firebaseAuth).catch(() => {});
    setCurrentUser(null);
    setActiveTab('feed');
    setProfileUserId(null);
    setDmPeerId(null);
  };

  const openProfile = (userId: string) => {
    setProfileUserId(userId);
    setActiveTab('profile');
  };

  const openDirectMessage = (userId: string) => {
    setDmPeerId(userId);
    setActiveTab('messages');
  };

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
  const onlinePeers = approvedPeers.filter((p) => onlineUserIds.includes(p.id));
  const wideWorkspace =
    activeTab === 'messages' || activeTab === 'admin' || activeTab === 'memories' || activeTab === 'games';

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col md:flex-row">
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col justify-between border-r border-zinc-200 dark:border-zinc-800 sticky top-0 h-screen p-4">
        <div className="space-y-6">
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
                  className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        {currentUser && (
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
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

        <div className="flex items-center gap-1">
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

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${profileUserId ?? ''}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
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
            </motion.div>
          </AnimatePresence>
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
                className={`flex flex-col items-center justify-center min-h-[44px] gap-0.5 transition-colors ${
                  isActive ? 'text-violet-600 dark:text-violet-400' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-medium tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
