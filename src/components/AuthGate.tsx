import {
  GoogleAuthProvider,
  getRedirectResult,
  signInWithCredential,
  signInWithPopup,
  signInWithRedirect,
} from 'firebase/auth';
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
import { useEffect, useRef, useState } from 'react';
import {
  BATCH_SECTIONS,
  HSC_BATCH_OPTIONS,
  isOfficialAcademicGroup,
  isValidDateOfBirth,
  isValidHscBatch,
  normalizeAcademicGroup,
} from '../lib/api';
import {
  firebaseAuth,
  getStoredRememberMe,
  googleProvider,
  setAuthPersistence,
} from '../lib/firebase';
import { uploadCloudMedia } from '../lib/media';
import {
  NATIVE_AUTH_CALLBACK_EVENT,
  clearPendingNativeAuthState,
  consumePendingNativeAuthCallbackUrl,
  exchangeNativeAuthCallback,
  isNativeAuthCallbackUrl,
  startNativeBrowserGoogleAuth,
} from '../lib/nativeAuth';
import { isNativeCapacitor } from '../lib/runtimeOrigin';
import { isValidGender } from '../lib/social';
import {
  redeemInviteCodeForPendingUser,
  saveProfileData,
  syncAuthenticatedUser,
  validatePrimaryIdentityProvider,
} from '../lib/store';
import type { User, UserGender } from '../types';
import { Avatar } from './Avatar';

interface AuthGateProps {
  currentUser: User | null;
  darkMode: boolean;
  onToggleDark: () => void;
  onAuthenticated: (user: User) => void;
  onRefreshStatus: () => Promise<void>;
  onLogout: () => Promise<void>;
  onBackToPublic?: () => void;
  initialMode?: 'login' | 'register';
}

export function AuthGate({
  currentUser,
  darkMode,
  onToggleDark,
  onAuthenticated,
  onRefreshStatus,
  onLogout,
  onBackToPublic,
  initialMode = 'login',
}: AuthGateProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);
  const [joinMethod, setJoinMethod] = useState<'invite' | 'approval'>('invite');
  const [joinGender, setJoinGender] = useState<UserGender | ''>('');
  const [inviteCode, setInviteCode] = useState('');
  const [pendingInviteCode, setPendingInviteCode] = useState('');

  const [setupName, setSetupName] = useState(currentUser?.full_name || '');
  const [setupNickname, setSetupNickname] = useState(currentUser?.nickname || '');
  const [setupDob, setSetupDob] = useState(currentUser?.date_of_birth || '');
  const [setupBatch, setSetupBatch] = useState(currentUser?.hsc_batch || '');
  const [setupCollege, setSetupCollege] = useState(currentUser?.college_name || '');
  const [setupSection, setSetupSection] = useState(() => {
    const norm = normalizeAcademicGroup(currentUser?.section);
    return isOfficialAcademicGroup(norm) ? norm : '';
  });
  const [setupGender, setSetupGender] = useState<UserGender | ''>(() =>
    isValidGender(currentUser?.gender) ? currentUser.gender : ''
  );
  const [setupBio, setSetupBio] = useState(currentUser?.bio || '');
  const [setupAvatar, setSetupAvatar] = useState(currentUser?.avatar_url || '');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [rememberMe, setRememberMe] = useState<boolean>(() => getStoredRememberMe());
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoNotice, setInfoNotice] = useState('');

  const [awaitingNativeBrowser, setAwaitingNativeBrowser] = useState(false);
  const nativeCallbackInFlightRef = useRef(false);

  useEffect(() => {
    if (!isNativeCapacitor()) return;
    let cancelled = false;
    let removeBrowserFinished: (() => Promise<void>) | undefined;

    const handleCallbackUrl = async (rawUrl?: string | null) => {
      if (!rawUrl || !isNativeAuthCallbackUrl(rawUrl) || cancelled) return;
      nativeCallbackInFlightRef.current = true;
      setAwaitingNativeBrowser(false);
      setGoogleLoading(true);
      setError('');
      setInfoNotice('Completing Google Sign-In...');
      try {
        try {
          const { Browser } = await import('@capacitor/browser');
          await Browser.close();
        } catch {
          // ignore if browser was already closed
        }
        const { googleIdToken, googleAccessToken, pending } =
          await exchangeNativeAuthCallback(rawUrl);
        if (cancelled) return;
        await setAuthPersistence(rememberMe);
        const oauthCred = GoogleAuthProvider.credential(googleIdToken, googleAccessToken);
        const cred = await signInWithCredential(firebaseAuth, oauthCred);
        const verifiedProvider = validatePrimaryIdentityProvider(cred.user);
        setInfoNotice(
          `Verified primary identity (${verifiedProvider.providerId}: ${verifiedProvider.email}). Completing workspace check...`
        );
        const synced = await syncAuthenticatedUser(
          cred.user,
          pending.mode === 'register' ? pending.inviteCode : '',
          pending.mode === 'register' ? pending.joinGender : undefined
        );
        if (!cancelled) {
          onAuthenticated(synced);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const code = (err as { code?: string })?.code;
          if (code === 'auth/network-request-failed') {
            setError('Network error while connecting to Google. Please check your internet and try again.');
          } else if (code === 'auth/invalid-credential') {
            setError('Google sign-in credential expired or was invalid. Please try again.');
          } else {
            setError(
              err instanceof Error ? err.message : 'Google Sign-In failed in the Android app. Please try again.'
            );
          }
          setInfoNotice('');
        }
      } finally {
        nativeCallbackInFlightRef.current = false;
        if (!cancelled) {
          setGoogleLoading(false);
        }
      }
    };

    const pendingUrl = consumePendingNativeAuthCallbackUrl();
    if (pendingUrl) {
      void handleCallbackUrl(pendingUrl);
    }

    const onCallbackEvent = (event: Event) => {
      const detailUrl = (event as CustomEvent<{ url?: string }>).detail?.url;
      const urlToUse = consumePendingNativeAuthCallbackUrl() || detailUrl;
      if (urlToUse) {
        void handleCallbackUrl(urlToUse);
      }
    };
    window.addEventListener(NATIVE_AUTH_CALLBACK_EVENT, onCallbackEvent);

    void import('@capacitor/browser')
      .then(async ({ Browser }) => {
        const handle = await Browser.addListener('browserFinished', () => {
          if (cancelled || nativeCallbackInFlightRef.current) return;
          setAwaitingNativeBrowser(false);
          setGoogleLoading(false);
        });
        removeBrowserFinished = () => handle.remove();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      window.removeEventListener(NATIVE_AUTH_CALLBACK_EVENT, onCallbackEvent);
      if (removeBrowserFinished) {
        void removeBrowserFinished();
      }
    };
  }, [onAuthenticated, rememberMe]);

  useEffect(() => {
    if (isNativeCapacitor()) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await getRedirectResult(firebaseAuth);
        if (cancelled || !res?.user) return;
        setGoogleLoading(true);
        let pendingMode: 'login' | 'register' = 'login';
        let pendingCode = '';
        let pendingGender: UserGender | undefined;
        try {
          const raw = window.sessionStorage.getItem('hsc_pending_google_join');
          window.sessionStorage.removeItem('hsc_pending_google_join');
          if (raw) {
            const parsed = JSON.parse(raw) as {
              mode?: 'login' | 'register';
              inviteCode?: string;
              joinGender?: UserGender;
            };
            if (parsed.mode === 'register') pendingMode = 'register';
            if (parsed.inviteCode) pendingCode = parsed.inviteCode;
            if (isValidGender(parsed.joinGender)) pendingGender = parsed.joinGender;
          }
        } catch {
          // ignore storage errors
        }
        const verifiedProvider = validatePrimaryIdentityProvider(res.user);
        setInfoNotice(
          `Verified primary identity (${verifiedProvider.providerId}: ${verifiedProvider.email}). Completing workspace check...`
        );
        const synced = await syncAuthenticatedUser(
          res.user,
          pendingMode === 'register' ? pendingCode : '',
          pendingMode === 'register' ? pendingGender : undefined
        );
        if (!cancelled) {
          onAuthenticated(synced);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Google Sign-In redirect failed. Please try again.');
        }
      } finally {
        if (!cancelled) {
          setGoogleLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [onAuthenticated]);

  useEffect(() => {
    if (!currentUser) return;
    setSetupName((prev) => prev || currentUser.full_name || '');
    setSetupNickname((prev) => prev || currentUser.nickname || '');
    setSetupDob((prev) => prev || currentUser.date_of_birth || '');
    setSetupBatch((prev) => prev || currentUser.hsc_batch || '');
    setSetupCollege((prev) => prev || currentUser.college_name || '');
    const norm = normalizeAcademicGroup(currentUser.section);
    setSetupSection(isOfficialAcademicGroup(norm) ? norm : '');
    setSetupGender((prev) =>
      isValidGender(currentUser.gender) ? currentUser.gender : prev || joinGender || ''
    );
    setSetupBio((prev) => prev || currentUser.bio || '');
    setSetupAvatar((prev) => prev || currentUser.avatar_url || '');
  }, [
    currentUser?.id,
    currentUser?.section,
    currentUser?.gender,
    currentUser?.full_name,
    currentUser?.nickname,
    currentUser?.date_of_birth,
    currentUser?.hsc_batch,
    currentUser?.college_name,
    currentUser?.bio,
    currentUser?.avatar_url,
    joinGender,
  ]);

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
                src="/hsc-logo.svg"
                alt="HSC ULTIMATE OS"
                className="h-10 w-10 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <span className="font-display font-bold text-lg tracking-tight">HSC ULTIMATE OS</span>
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
            Access for <span className="font-medium text-zinc-900 dark:text-zinc-200">{currentUser.email}</span> is currently restricted by platform moderation.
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
                src="/hsc-logo.svg"
                alt="HSC ULTIMATE OS"
                className="h-10 w-10 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <span className="font-display font-bold text-lg tracking-tight">HSC ULTIMATE OS</span>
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
              Awaiting Platform Admin Approval
            </h1>
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Your Google account <span className="font-medium text-zinc-900 dark:text-zinc-200">{currentUser.email}</span> is in the Bangladesh HSC verification queue. Once a Platform Admin approves your account—or if you enter an invite code below—you can enter immediately.
          </p>

          <form onSubmit={handleRedeemPendingInvite} className="space-y-2.5">
            <div className="flex gap-2">
              <input
                type="text"
                value={pendingInviteCode}
                onChange={(e) => setPendingInviteCode(e.target.value.toUpperCase())}
                placeholder="Have an invite code? (e.g. HSC2027JOIN)"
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

  const needsProfileCompletion = Boolean(
    currentUser &&
      currentUser.status === 'approved' &&
      (currentUser.profile_completed === 0 ||
        !currentUser.full_name?.trim() ||
        !isValidDateOfBirth(currentUser.date_of_birth) ||
        !isValidHscBatch(currentUser.hsc_batch) ||
        !currentUser.college_name?.trim() ||
        !isOfficialAcademicGroup(currentUser.section) ||
        !isValidGender(currentUser.gender))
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
      if (!setupName.trim()) {
        setError('Please enter your Full Name.');
        return;
      }
      if (!isValidDateOfBirth(setupDob)) {
        setError('Please enter your Date of Birth.');
        return;
      }
      if (!isValidHscBatch(setupBatch)) {
        setError('Please select your HSC Batch (e.g. HSC 2027).');
        return;
      }
      if (!setupCollege.trim()) {
        setError('Please enter your College Name.');
        return;
      }
      if (!isOfficialAcademicGroup(setupSection)) {
        setError('Please select your HSC academic group (Science, Arts / Humanities, or Commerce / Business Studies).');
        return;
      }
      const effectiveGender = isValidGender(currentUser.gender) ? currentUser.gender : setupGender;
      if (!isValidGender(effectiveGender)) {
        setError('Please select Male or Female. Gender cannot be changed once selected.');
        return;
      }
      setLoading(true);
      setError('');
      try {
        const updated = await saveProfileData(currentUser.id, {
          fullName: setupName.trim(),
          nickname: setupNickname.trim(),
          section: setupSection,
          gender: effectiveGender,
          dateOfBirth: setupDob,
          hscBatch: setupBatch,
          collegeName: setupCollege.trim(),
          bio: setupBio,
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
              <h1 className="font-display text-2xl font-bold tracking-tight">Complete Your Student Profile</h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Choose your HSC group to join the nationwide student community.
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
              <Avatar
                name={setupName || currentUser.full_name}
                src={setupAvatar || currentUser.avatar_url}
                size="xl"
              />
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
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                  Your student profile is saved securely.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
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
                  placeholder="Optional display name"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={setupDob}
                  max={new Date().toISOString().split('T')[0]}
                  min="1990-01-01"
                  onChange={(e) => setSetupDob(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  HSC Batch <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={setupBatch}
                  onChange={(e) => setSetupBatch(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                >
                  <option value="" disabled>
                    Select HSC Batch (e.g. HSC 2027)
                  </option>
                  {HSC_BATCH_OPTIONS.map((batch) => (
                    <option key={batch} value={batch}>
                      {batch}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                College Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={140}
                value={setupCollege}
                onChange={(e) => setSetupCollege(e.target.value)}
                placeholder="e.g. Dhaka College / Viqarunnisa Noon College"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                HSC Academic Group <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={setupSection}
                onChange={(e) => setSetupSection(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
              >
                <option value="" disabled>
                  Select Science, Arts / Humanities, or Commerce / Business Studies
                </option>
                {BATCH_SECTIONS.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>

            {!isValidGender(currentUser.gender) && (
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Gender (Permanent · Locked once selected) <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['male', 'female'] as const).map((g) => {
                    const active = setupGender === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setSetupGender(g)}
                        className={`rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-all ${
                          active
                            ? g === 'male'
                              ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300'
                              : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-violet-400'
                        }`}
                      >
                        {g === 'male' ? 'Male' : 'Female'}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Short Biography
              </label>
              <textarea
                rows={3}
                maxLength={240}
                value={setupBio}
                onChange={(e) => setSetupBio(e.target.value)}
                placeholder="Your board, college, academic goals, or favorite subjects..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading || uploadingAvatar}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50 transition-colors"
            >
              <span>{loading ? 'Saving Profile...' : 'Enter HSC ULTIMATE OS'}</span>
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
    if (mode === 'register' && !isValidGender(joinGender)) {
      setError('Please select Male or Female before joining HSC Ultimate OS.');
      return;
    }
    setGoogleLoading(true);
    const codeToUse = mode === 'register' && joinMethod === 'invite' ? inviteCode.trim() : '';

    const startRedirectAuth = async () => {
      try {
        window.sessionStorage.setItem(
          'hsc_pending_google_join',
          JSON.stringify({
            mode,
            inviteCode: codeToUse,
            joinGender: mode === 'register' ? joinGender : undefined,
          })
        );
      } catch {
        // ignore storage errors
      }
      setInfoNotice('Redirecting to Google Sign-In...');
      await signInWithRedirect(firebaseAuth, googleProvider);
    };

    try {
      await setAuthPersistence(rememberMe);
      if (isNativeCapacitor()) {
        setAwaitingNativeBrowser(true);
        setInfoNotice('Opening your secure browser for Google Sign-In. Return to HSC Ultimate OS when finished.');
        await startNativeBrowserGoogleAuth({
          mode,
          inviteCode: codeToUse,
          joinGender: mode === 'register' && isValidGender(joinGender) ? joinGender : undefined,
        });
        return;
      }
      const cred = await signInWithPopup(firebaseAuth, googleProvider);
      const verifiedProvider = validatePrimaryIdentityProvider(cred.user);
      setInfoNotice(
        `Verified primary identity (${verifiedProvider.providerId}: ${verifiedProvider.email}). Completing workspace check...`
      );
      const user = await syncAuthenticatedUser(
        cred.user,
        codeToUse,
        mode === 'register' ? joinGender : undefined
      );
      onAuthenticated(user);
    } catch (err: unknown) {
      setAwaitingNativeBrowser(false);
      setGoogleLoading(false);
      const code = (err as { code?: string })?.code;
      const message = err instanceof Error ? err.message : '';
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        try {
          await startRedirectAuth();
          return;
        } catch (redirectErr) {
          setError(
            redirectErr instanceof Error
              ? redirectErr.message
              : 'Your browser blocked the Google sign-in popup. Allow popups for this site or try again.'
          );
        }
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setInfoNotice('Google sign-in popup was closed before completing.');
      } else if (code === 'auth/unauthorized-domain') {
        setError(
          `Domain "${host}" is not authorized yet in Firebase Console -> Authentication -> Settings -> Authorized domains.`
        );
      } else if (code === 'auth/network-request-failed') {
        setError('Network error while connecting to Google. Please check your internet connection and try again.');
      } else if (code === 'auth/web-storage-unsupported') {
        setError('Browser storage is blocked. Enable cookies/storage and try signing in again.');
      } else if (message.toLowerCase().includes('disallowed_useragent')) {
        setError('Google blocked embedded browser sign-in. Please update to the latest HSC Ultimate OS APK to sign in via Chrome.');
      } else {
        setError(message || 'Google Sign-In failed. Please try again.');
      }
    } finally {
      if (!isNativeCapacitor()) {
        setGoogleLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 grid grid-cols-1 lg:grid-cols-12">
      <div className="relative lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white overflow-hidden">
        <picture>
          <source
            type="image/webp"
            srcSet="/hsc-students-study-480.webp 480w, /hsc-students-study-768.webp 768w, /hsc-students-study-1080.webp 1080w"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <img
            src="/hsc-students-study.png"
            alt="Students studying together in a library"
            width={1080}
            height={608}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-65"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-indigo-950/55" />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/hsc-logo.svg"
              alt="HSC ULTIMATE OS Crest"
              className="h-10 w-10 rounded-xl object-cover border border-white/15"
            />
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
              HSC ULTIMATE OS
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onBackToPublic && (
              <button
                type="button"
                onClick={onBackToPublic}
                className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10 transition-colors"
              >
                Study Guides
              </button>
            )}
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle color mode"
              className="h-10 w-10 flex items-center justify-center rounded-xl border border-white/15 bg-black/40 text-zinc-200 hover:bg-white/10 transition-colors"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="relative z-10 my-10 lg:my-0 max-w-xl">
          <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
            Bangladesh HSC · Science, Arts / Humanities &amp; Commerce
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-[1.1] mb-4">
            One digital workspace for every HSC student.
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg">
            Study together across all groups, share notes and PDFs up to 15 MB, discuss difficult topics, and organize your HSC board preparation.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
          <span>Google Sign-In</span>
          <span aria-hidden="true">·</span>
          <span>All 3 HSC Groups</span>
          <span aria-hidden="true">·</span>
          <span>Live Group &amp; Private Chat</span>
        </div>
      </div>

      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-md space-y-6">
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
              Join HSC Ultimate OS
            </button>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              {mode === 'login' ? 'Welcome back' : 'Join Bangladesh HSC'}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {mode === 'login'
                ? 'Sign in with Google to access your student account, messages, and study resources.'
                : 'Enter an invitation code for instant admission or request Platform Admin approval.'}
            </p>
          </div>

          {mode === 'register' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Select Gender (Required) <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['male', 'female'] as const).map((g) => {
                    const selected = joinGender === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setJoinGender(g);
                          setError('');
                        }}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                          selected
                            ? g === 'male'
                              ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300'
                              : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-violet-400'
                        }`}
                      >
                        {g === 'male' ? 'Male (Male-Only Group)' : 'Female (Female-Only Group)'}
                      </button>
                    );
                  })}
                </div>
              </div>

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
                    placeholder="Enter invitation code (e.g. HSC2027JOIN)"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-3.5 py-2.5 text-sm font-mono uppercase focus:border-violet-500 focus:outline-none"
                  />
                </div>
              ) : (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-start gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3">
                  <CheckCircle2 className="h-4 w-4 text-violet-500 shrink-0 mt-0.5" />
                  <span>Your Google account will be placed in the Platform Admin approval queue after signing in.</span>
                </p>
              )}
            </div>
          )}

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

          {awaitingNativeBrowser && (
            <button
              type="button"
              onClick={() => {
                clearPendingNativeAuthState();
                setAwaitingNativeBrowser(false);
                setGoogleLoading(false);
                setInfoNotice('');
              }}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel &amp; Try Again
            </button>
          )}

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
              Your student profile, feed posts, and chats stay saved securely in Firebase cloud storage across sessions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
