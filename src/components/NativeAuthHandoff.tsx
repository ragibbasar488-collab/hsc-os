import {
  GoogleAuthProvider,
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
  type UserCredential,
} from 'firebase/auth';
import { ArrowUpRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { firebaseAuth, googleProvider } from '../lib/firebase';

const NATIVE_HANDOFF_SESSION_KEY = 'hsc_native_handoff_params_v1';
const STATE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const CHALLENGE_RE = /^[A-Za-z0-9_-]{43}$/;

interface HandoffParams {
  state: string;
  challenge: string;
}

function readHandoffParamsFromUrl(): HandoffParams | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const state = (params.get('state') || '').trim();
  const challenge = (params.get('challenge') || '').trim();
  if (STATE_RE.test(state) && CHALLENGE_RE.test(challenge)) {
    return { state, challenge };
  }
  return null;
}

function readStoredHandoffParams(): HandoffParams | null {
  try {
    const raw = window.sessionStorage.getItem(NATIVE_HANDOFF_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<HandoffParams>;
    if (
      typeof parsed.state === 'string' &&
      STATE_RE.test(parsed.state) &&
      typeof parsed.challenge === 'string' &&
      CHALLENGE_RE.test(parsed.challenge)
    ) {
      return { state: parsed.state, challenge: parsed.challenge };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function isSafeAppRedirect(url: string): boolean {
  return /^com\.ragibbasar\.hscultimateos:\/\/auth-callback\?/i.test(url);
}

export default function NativeAuthHandoff() {
  const [params, setParams] = useState<HandoffParams | null>(
    () => readHandoffParamsFromUrl() || readStoredHandoffParams()
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [redirectUrl, setRedirectUrl] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState('');

  const completeHandoff = useCallback(async (cred: UserCredential, handoff: HandoffParams) => {
    const oauthCred = GoogleAuthProvider.credentialFromResult(cred);
    const googleIdToken = oauthCred?.idToken || '';
    const googleAccessToken = oauthCred?.accessToken || '';

    if (!googleIdToken && !googleAccessToken) {
      throw new Error('Could not obtain Google sign-in token from the browser.');
    }

    const firebaseIdToken = await cred.user.getIdToken(true);
    const resp = await fetch('/api/auth/native-handoff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firebaseIdToken,
        googleIdToken: googleIdToken || undefined,
        googleAccessToken: googleAccessToken || undefined,
        state: handoff.state,
        challenge: handoff.challenge,
      }),
    });

    const data = (await resp.json().catch(() => ({}))) as {
      redirectUrl?: string;
      error?: string;
    };

    if (!resp.ok || !data.redirectUrl || !isSafeAppRedirect(data.redirectUrl)) {
      throw new Error(data.error || 'Could not create secure return link for the app.');
    }

    try {
      window.sessionStorage.removeItem(NATIVE_HANDOFF_SESSION_KEY);
    } catch {
      // ignore storage errors
    }

    setVerifiedEmail(cred.user.email || '');
    setRedirectUrl(data.redirectUrl);

    window.setTimeout(() => {
      window.location.href = data.redirectUrl as string;
    }, 150);
  }, []);

  useEffect(() => {
    const fromUrl = readHandoffParamsFromUrl();
    if (fromUrl) {
      setParams(fromUrl);
      try {
        window.sessionStorage.setItem(NATIVE_HANDOFF_SESSION_KEY, JSON.stringify(fromUrl));
      } catch {
        // ignore storage errors
      }
    }

    let cancelled = false;
    void (async () => {
      try {
        const res = await getRedirectResult(firebaseAuth);
        if (cancelled || !res?.user) return;
        const activeParams = fromUrl || readStoredHandoffParams();
        if (!activeParams) return;
        setLoading(true);
        await completeHandoff(res, activeParams);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [completeHandoff]);

  const handleSignIn = async () => {
    if (!params) return;
    setError('');
    setLoading(true);
    try {
      const cred = await signInWithPopup(firebaseAuth, googleProvider);
      await completeHandoff(cred, params);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        try {
          window.sessionStorage.setItem(NATIVE_HANDOFF_SESSION_KEY, JSON.stringify(params));
        } catch {
          // ignore storage errors
        }
        await signInWithRedirect(firebaseAuth, googleProvider);
        return;
      }
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setError('Sign-in popup was closed before completing. Please try again.');
      } else {
        setError(err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex items-center justify-center p-5">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 sm:p-8 space-y-5 shadow-xl">
        <div className="flex items-center gap-3">
          <img
            src="/hsc-logo.svg"
            alt="HSC ULTIMATE OS"
            className="h-10 w-10 rounded-xl object-cover border border-zinc-700"
          />
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight">HSC ULTIMATE OS</h1>
            <p className="text-xs text-zinc-400">Android App Google Sign-In</p>
          </div>
        </div>

        {!params ? (
          <div className="space-y-3">
            <p className="text-sm text-zinc-300 leading-relaxed">
              This sign-in link is missing or expired. Please go back to the HSC Ultimate OS Android app and tap{' '}
              <span className="font-semibold text-white">Continue with Google</span> again.
            </p>
            <a
              href="/"
              className="inline-flex w-full items-center justify-center rounded-xl border border-zinc-700 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 transition-colors"
            >
              Open Web Portal
            </a>
          </div>
        ) : redirectUrl ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3.5 text-xs text-emerald-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-emerald-100">Google account verified</p>
                <p className="text-emerald-200/80">
                  {verifiedEmail ? `Signed in as ${verifiedEmail}. ` : ''}
                  Returning to the HSC Ultimate OS Android app...
                </p>
              </div>
            </div>

            <a
              href={redirectUrl}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>Return to HSC Ultimate OS App</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <p className="text-[11px] text-center text-zinc-400">
              If the app did not open automatically, tap the button above.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-zinc-300 leading-relaxed">
              Sign in with Google using your device browser, then we will securely return you to the HSC Ultimate OS app.
            </p>

            <button
              type="button"
              disabled={loading}
              onClick={handleSignIn}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-3 text-sm font-semibold text-white transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying Google account...</span>
                </>
              ) : (
                <>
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
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {error && (
              <p className="text-xs text-red-300 bg-red-950/40 border border-red-900/60 rounded-xl p-3">
                {error}
              </p>
            )}
          </div>
        )}

        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3 flex items-start gap-2.5 text-[11px] text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
          <span>Protected by one-time PKCE verification. No tokens are placed in the return link.</span>
        </div>
      </div>
    </div>
  );
}
