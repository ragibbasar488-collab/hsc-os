import { signInWithPopup } from 'firebase/auth';
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Clock,
  KeyRound,
  LogOut,
  Moon,
  PauseCircle,
  ShieldCheck,
  Sun,
  Upload,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BATCH_SECTIONS, TSHIRT_SIZES } from '../lib/api';
import { firebaseAuth, getStoredRememberMe, googleProvider, setAuthPersistence } from '../lib/firebase';
import { uploadCloudMedia } from '../lib/media';
import { redeemInviteCodeForPendingUser, saveProfileData, syncAuthenticatedUser } from '../lib/store';
import type { User } from '../types';
import { Avatar } from './Avatar';

interface AuthGateProps {
  currentUser: User | null;
  darkMode: boolean;
  onToggleDark: () => void;
  onAuthenticated: (user: User) => void;
  onRefreshStatus: () => Promise<void>;
  onLogout: () => Promise<void>;
}

export function AuthGate({
  currentUser,
  darkMode,
  onToggleDark,
  onAuthenticated,
  onRefreshStatus,
  onLogout,
}: AuthGateProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [joinMethod, setJoinMethod] = useState<'invite' | 'approval'>('invite');
  const [inviteCode, setInviteCode] = useState('');
  const [pendingInviteCode, setPendingInviteCode] = useState('');

  // Profile setup state (never silently defaults section or T-shirt size)
  const [setupName, setSetupName] = useState(currentUser?.full_name || '');
  const [setupNickname, setSetupNickname] = useState(currentUser?.nickname || '');
  const [setupSection, setSetupSection] = useState(
    currentUser?.section && BATCH_SECTIONS.includes(currentUser.section) ? currentUser.section : ''
  );
  const [setupBio, setSetupBio] = useState(currentUser?.bio || '');
  const [setupTshirt, setSetupTshirt] = useState(
    currentUser?.tshirt_size && TSHIRT_SIZES.includes(currentUser.tshirt_size) ? currentUser.tshirt_size : ''
  );
  const [setupAvatar, setSetupAvatar] = useState(currentUser?.avatar_url || '');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [rememberMe, setRememberMe] = useState<boolean>(() => getStoredRememberMe());
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoNotice, setInfoNotice] = useState('');

  useEffect(() => {
    if (!currentUser) return;
    setSetupName((prev) => prev || currentUser.full_name || '');
    setSetupNickname((prev) => prev || currentUser.nickname || '');
    setSetupSection(
      currentUser.section && BATCH_SECTIONS.includes(currentUser.section) ? currentUser.section : ''
    );
    setSetupBio((prev) => prev || currentUser.bio || '');
    setSetupTshirt(
      currentUser.tshirt_size && TSHIRT_SIZES.includes(currentUser.tshirt_size)
        ? currentUser.tshirt_size
        : ''
    );
    setSetupAvatar((prev) => prev || currentUser.avatar_url || '');
  }, [currentUser?.id, currentUser?.section, currentUser?.tshirt_size]);

  // Suspended / Banned / Rejected screen
  if (
    currentUser &&
    (currentUser.status === 'suspended' ||
      currentUser.status === 'banned' ||
      currentUser.status === 'rejected')
  ) {
    const isBanned = currentUser.status === 'banned';
    const isRejected = currentUser.status === 'rejected';
    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/images/brand_emblem_1795273030826.jpg"
                alt="RAGVERSE 27"
                className="h-10 w-10 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <span className="font-display font-bold text-lg tracking-tight">RAGVERSE 27</span>
            </div>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle theme"
              className="h-10 w-10 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
            {isBanned ? <Ban className="h-5 w-5" /> : <PauseCircle className="h-5 w-5" />}
            <h1 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {isBanned
                ? 'Account Permanently Banned'
                : isRejected
                  ? 'Membership Request Declined'
                  : 'Account Temporarily Suspended'}
            </h1>
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Access for <span className="font-medium text-zinc-900 dark:text-zinc-200">{currentUser.email}</span> is currently restricted by Batch 27 moderation.
            {currentUser.status_reason ? ` Reason: ${currentUser.status_reason}` : ''}
          </p>

          <button
            type="button"
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  // Pending approval screen
  if (currentUser && currentUser.status === 'pending') {
    const handleRedeemPendingInvite = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!pendingInviteCode.trim()) return;
      setLoading(true);
      setError('');
      try {
        const updated = await redeemInviteCodeForPendingUser(currentUser.id, pendingInviteCode);
        onAuthenticated(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Invalid invitation code.');
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/images/brand_emblem_1795273030826.jpg"
                alt="RAGVERSE 27"
                className="h-10 w-10 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <span className="font-display font-bold text-lg tracking-tight">RAGVERSE 27</span>
            </div>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle theme"
              className="h-10 w-10 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-center gap-3 text-violet-600 dark:text-violet-400">
            <Clock className="h-5 w-5" />
            <h1 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Awaiting Batch Admin Approval
            </h1>
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Your Google account <span className="font-medium text-zinc-900 dark:text-zinc-200">{currentUser.email}</span> is in the HSC Batch 27 verification queue. Once a Batch Admin approves your account—or if you enter an invite code below—you can enter immediately.
          </p>

          <form onSubmit={handleRedeemPendingInvite} className="space-y-2.5">
            <div className="flex gap-2">
              <input
                type="text"
                value={pendingInviteCode}
                onChange={(e) => setPendingInviteCode(e.target.value.toUpperCase())}
                placeholder="Have an invite code? (e.g. BATCH27-RAG)"
                className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-mono uppercase focus:border-violet-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !pendingInviteCode.trim()}
                className="rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
              >
                Redeem
              </button>
            </div>
            {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
          </form>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onRefreshStatus}
              className="flex-1 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-500 transition-colors"
            >
              Check Approval Status
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Mandatory Profile Setup after registration (or if section / T-shirt size missing)
  const needsProfileCompletion = Boolean(
    currentUser &&
      currentUser.status === 'approved' &&
      (currentUser.profile_completed === 0 ||
        !BATCH_SECTIONS.includes(currentUser.section) ||
        !TSHIRT_SIZES.includes(currentUser.tshirt_size))
  );

  if (currentUser && needsProfileCompletion) {
    const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      setUploadingAvatar(true);
      setError('');
      try {
        const res = await uploadCloudMedia(file, 'image');
        setSetupAvatar(res.url);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to save profile photo.');
      } finally {
        setUploadingAvatar(false);
      }
    };

    const handleCompleteProfile = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!BATCH_SECTIONS.includes(setupSection)) {
        setError('Please select your Batch 27 Group / Section to continue.');
        return;
      }
      if (!TSHIRT_SIZES.includes(setupTshirt)) {
        setError('Please select your Rag Day T-Shirt Size to continue.');
        return;
      }
      setLoading(true);
      setError('');
      try {
        const updated = await saveProfileData(currentUser.id, {
          fullName: setupName || currentUser.full_name,
          nickname: setupNickname,
          section: setupSection,
          bio: setupBio,
          tshirtSize: setupTshirt,
          avatarUrl: setupAvatar || currentUser.avatar_url,
        });
        onAuthenticated(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not save profile.');
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight">Complete Your Batch 27 Profile</h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Set up how classmates recognize you on the feed and Rag Day gallery.
              </p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            >
              Sign Out
            </button>
          </div>

          <form onSubmit={handleCompleteProfile} className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar name={setupName || currentUser.full_name} src={setupAvatar || currentUser.avatar_url} size="xl" />
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-xs font-medium hover:border-violet-500 transition-colors">
                  <Upload className="h-3.5 w-3.5 text-violet-500" />
                  <span>{uploadingAvatar ? 'Saving Photo...' : 'Upload Profile Photo'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={handleAvatarChange}
                    className="sr-only"
                  />
                </label>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">Stored permanently in Batch 27 cloud.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={setupName}
                  onChange={(e) => setSetupName(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Nickname</label>
                <input
                  type="text"
                  value={setupNickname}
                  onChange={(e) => setSetupNickname(e.target.value)}
                  placeholder="Optional batch nickname"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Group / Section <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={setupSection}
                  onChange={(e) => setSetupSection(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                >
                  <option value="" disabled>
                    Select your Section
                  </option>
                  {BATCH_SECTIONS.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Rag Day T-Shirt Size <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={setupTshirt}
                  onChange={(e) => setSetupTshirt(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                >
                  <option value="" disabled>
                    Select T-Shirt Size
                  </option>
                  {TSHIRT_SIZES.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Short Biography</label>
              <textarea
                rows={3}
                maxLength={240}
                value={setupBio}
                onChange={(e) => setSetupBio(e.target.value)}
                placeholder="Favorite campus memory, squad quote, or farewell line..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading || uploadingAvatar}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50 transition-colors"
            >
              <span>{loading ? 'Saving Profile...' : 'Enter RAGVERSE 27'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  const handleGoogleClick = async () => {
    setError('');
    setInfoNotice('');
    setGoogleLoading(true);
    try {
      await setAuthPersistence(rememberMe);
      const cred = await signInWithPopup(firebaseAuth, googleProvider);
      const codeToUse = mode === 'register' && joinMethod === 'invite' ? inviteCode.trim() : '';
      const user = await syncAuthenticatedUser(cred.user, codeToUse);
      onAuthenticated(user);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setInfoNotice('Google sign-in popup was closed before completing.');
      } else if (code === 'auth/popup-blocked') {
        setError('Your browser blocked the Google sign-in popup. Allow popups for this site and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setError('This domain needs authorization in Firebase Auth Console.');
      } else {
        setError(err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Brand Showcase */}
      <div className="relative lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white overflow-hidden">
        <img
          src="/src/assets/images/ragday_banner_1795273031479.jpg"
          alt="HSC Batch 27 Rag Day celebration"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/60" />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/brand_emblem_1795273030826.jpg"
              alt="RAGVERSE 27 Crest"
              className="h-10 w-10 rounded-xl object-cover border border-white/15"
            />
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
              RAGVERSE 27
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle color mode"
            className="h-10 w-10 flex items-center justify-center rounded-xl border border-white/15 bg-black/40 text-zinc-200 hover:bg-white/10 transition-colors"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        <div className="relative z-10 my-10 lg:my-0 max-w-xl">
          <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
            HSC Batch 27 · Private Student Network
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-[1.1] mb-4">
            One private space for every Batch 27 Rag Day moment.
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg">
            Share threads and voice notes, coordinate in real-time batch &amp; direct chats, vote on Rag Day polls, follow pinned committee announcements, and build our permanent shared photo archive.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
          <span>Google Verified Accounts</span>
          <span aria-hidden="true">·</span>
          <span>Permanent Cloud History</span>
          <span aria-hidden="true">·</span>
          <span>Live Batch &amp; Private DMs</span>
        </div>
      </div>

      {/* Right Auth Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-md space-y-6">
          {/* Segmented Auth Mode Switch */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => {
                setError('');
                setInfoNotice('');
                setMode('login');
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setError('');
                setInfoNotice('');
                setMode('register');
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mode === 'register'
                  ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              Join Batch 27
            </button>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              {mode === 'login' ? 'Welcome back, Batch 27' : 'Join HSC Batch 27'}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {mode === 'login'
                ? 'Sign in with Google to access your permanent Batch 27 account, messages, and memories.'
                : 'Enter a Batch 27 invitation code for instant admission or request Batch Admin approval.'}
            </p>
          </div>

          {mode === 'register' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setJoinMethod('invite')}
                  className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                    joinMethod === 'invite'
                      ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-500'
                  }`}
                >
                  Invitation Code
                </button>
                <button
                  type="button"
                  onClick={() => setJoinMethod('approval')}
                  className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                    joinMethod === 'approval'
                      ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-500'
                  }`}
                >
                  Admin Approval
                </button>
              </div>

              {joinMethod === 'invite' ? (
                <div className="relative">
                  <KeyRound className="h-4 w-4 text-zinc-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                    placeholder="Enter Batch 27 Invite Code (e.g. BATCH27-RAG)"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-3.5 py-2.5 text-sm font-mono uppercase focus:border-violet-500 focus:outline-none"
                  />
                </div>
              ) : (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-start gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3">
                  <CheckCircle2 className="h-4 w-4 text-violet-500 shrink-0 mt-0.5" />
                  <span>Your Google account will be placed in the Batch Admin approval queue after signing in.</span>
                </p>
              )}
            </div>
          )}

          {/* Remember Me Session Strategy */}
          <label className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3.5 py-2.5 cursor-pointer select-none">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Remember me on this browser
            </span>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => {
                const next = e.target.checked;
                setRememberMe(next);
                void setAuthPersistence(next);
              }}
              className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-700 text-violet-600 focus:ring-violet-500 accent-violet-600"
            />
          </label>

          {/* Google OAuth Button */}
          <button
            type="button"
            disabled={googleLoading || loading}
            onClick={handleGoogleClick}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50 transition-colors shadow-sm"
          >
            <svg className="h-4 w-4 bg-white rounded-full p-0.5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>
              {googleLoading
                ? 'Connecting Google...'
                : mode === 'register'
                  ? 'Continue with Google to Join'
                  : 'Continue with Google'}
            </span>
          </button>

          {infoNotice && (
            <p className="text-xs text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800/60 rounded-xl p-3">
              {infoNotice}
            </p>
          )}
          {error && (
            <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl p-3">
              {error}
            </p>
          )}

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5 flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-violet-500 shrink-0 mt-0.5" />
            <p>
              All accounts, photos, voice notes, and chat histories are saved permanently in cloud storage so nothing is ever lost between sessions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
