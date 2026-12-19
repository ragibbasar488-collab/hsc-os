import { Component, Suspense, lazy, useCallback, useEffect, useState, type ReactNode } from 'react';
import { PublicSeoPortal } from './components/PublicSeoPortal';
import {
  NATIVE_AUTH_CALLBACK_EVENT,
  isNativeAuthCallbackUrl,
  savePendingNativeAuthCallbackUrl,
} from './lib/nativeAuth';
import { isNativeCapacitor } from './lib/runtimeOrigin';

const AuthenticatedApp = lazy(() => import('./AuthenticatedApp'));
const NativeAuthHandoff = lazy(() => import('./components/NativeAuthHandoff'));

function detectInitialEntry(): {
  enterAuthImmediately: boolean;
  initialAuthMode: 'login' | 'register' | null;
  triggeredByHint: boolean;
} {
  if (typeof window === 'undefined') {
    return { enterAuthImmediately: false, initialAuthMode: null, triggeredByHint: false };
  }
  if (isNativeCapacitor()) {
    return { enterAuthImmediately: true, initialAuthMode: null, triggeredByHint: false };
  }
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);

  if (path === '/login') {
    return { enterAuthImmediately: true, initialAuthMode: 'login', triggeredByHint: false };
  }
  if (path === '/signup' || path === '/register') {
    return { enterAuthImmediately: true, initialAuthMode: 'register', triggeredByHint: false };
  }
  if (
    params.has('tab') ||
    params.has('peer') ||
    path.startsWith('/admin') ||
    path.startsWith('/dashboard') ||
    path.startsWith('/messages') ||
    path.startsWith('/profile') ||
    path.startsWith('/directory') ||
    path.startsWith('/monetize')
  ) {
    return { enterAuthImmediately: true, initialAuthMode: null, triggeredByHint: false };
  }
  try {
    if (window.localStorage.getItem('hsc_os_auth_hint') === '1') {
      return { enterAuthImmediately: true, initialAuthMode: null, triggeredByHint: true };
    }
  } catch {
    // ignore storage access errors
  }
  return { enterAuthImmediately: false, initialAuthMode: null, triggeredByHint: false };
}

const THEME_STORAGE_KEY = 'hsc_os_theme';

function readStoredDarkMode(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // ignore storage access errors
  }
  return true;
}

class AuthChunkBoundary extends Component<
  { children: ReactNode; onFallbackToPublic: () => void },
  { failed: boolean }
> {
  public state = { failed: false };

  public static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  public componentDidCatch(error: Error): void {
    console.warn('Authenticated workspace chunk error:', error.message);
  }

  public render(): ReactNode {
    if (this.state.failed) {
      return (
        <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6 space-y-4 text-center">
            <h1 className="font-display text-lg font-bold">Connection Interrupted</h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Could not load the student workspace right now. You can retry or continue browsing the public HSC library.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white"
              >
                Retry Load
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    window.localStorage.removeItem('hsc_os_auth_hint');
                  } catch {
                    // ignore storage errors
                  }
                  this.setState({ failed: false });
                  this.props.onFallbackToPublic();
                }}
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold"
              >
                Open Public HSC Portal
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AuthLoadingFallback({
  slowLoad,
  onFallbackToPublic,
}: {
  slowLoad: boolean;
  onFallbackToPublic: () => void;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex flex-col items-center justify-center gap-4 p-6">
      <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
        <img
          src="/hsc-logo.svg"
          alt="HSC ULTIMATE OS"
          width={36}
          height={36}
          className="h-9 w-9 rounded-xl object-cover"
        />
        <span className="font-display font-semibold">Loading HSC ULTIMATE OS...</span>
      </div>
      {slowLoad && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <button
            type="button"
            onClick={onFallbackToPublic}
            className="rounded-xl border border-zinc-300 dark:border-zinc-700 px-3.5 py-1.5 font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500"
          >
            Browse Public HSC Guides
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl bg-violet-600 px-3.5 py-1.5 font-semibold text-white hover:bg-violet-500"
          >
            Refresh
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(readStoredDarkMode);
  const [isNativeAuthPage] = useState<boolean>(() => {
    if (typeof window === 'undefined' || isNativeCapacitor()) return false;
    const normalized = window.location.pathname.replace(/\/+$/, '').toLowerCase();
    return normalized === '/auth/native';
  });
  const [entryState] = useState(() => detectInitialEntry());
  const [authAppActive, setAuthAppActive] = useState<boolean>(entryState.enterAuthImmediately);
  const [requestedAuthMode, setRequestedAuthMode] = useState<'login' | 'register' | null>(
    entryState.initialAuthMode
  );
  const [bgProbeActive, setBgProbeActive] = useState(false);
  const [slowAuthChunk, setSlowAuthChunk] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage access errors
    }
    if (isNativeCapacitor()) {
      void import('@capacitor/status-bar')
        .then(async ({ StatusBar, Style }) => {
          await StatusBar.setStyle({ style: darkMode ? Style.Dark : Style.Light });
          await StatusBar.setBackgroundColor({ color: darkMode ? '#09090b' : '#ffffff' });
        })
        .catch(() => {});
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  // Configure native Capacitor SplashScreen & Android hardware back button
  useEffect(() => {
    if (!isNativeCapacitor()) return;
    void import('@capacitor/splash-screen')
      .then(({ SplashScreen }) => SplashScreen.hide())
      .catch(() => {});

    let removeBackListener: (() => Promise<void>) | undefined;
    let removeUrlListener: (() => Promise<void>) | undefined;
    const dispatchNativeAuthCallback = (url?: string | null) => {
      if (!url || !isNativeAuthCallbackUrl(url)) return;
      savePendingNativeAuthCallbackUrl(url);
      setAuthAppActive(true);
      window.dispatchEvent(new CustomEvent(NATIVE_AUTH_CALLBACK_EVENT, { detail: { url } }));
    };

    void import('@capacitor/app')
      .then(async ({ App: CapApp }) => {
        const backHandle = await CapApp.addListener('backButton', ({ canGoBack }) => {
          const backEvent = new CustomEvent('hsc-os-back', { cancelable: true });
          window.dispatchEvent(backEvent);
          if (backEvent.defaultPrevented) {
            return;
          }
          if (canGoBack) {
            window.history.back();
          } else {
            void CapApp.exitApp();
          }
        });
        removeBackListener = () => backHandle.remove();

        const urlHandle = await CapApp.addListener('appUrlOpen', ({ url }) => {
          dispatchNativeAuthCallback(url);
        });
        removeUrlListener = () => urlHandle.remove();

        const launchUrl = await CapApp.getLaunchUrl().catch(() => null);
        if (launchUrl?.url) {
          dispatchNativeAuthCallback(launchUrl.url);
        }
      })
      .catch(() => {});

    return () => {
      if (removeBackListener) {
        void removeBackListener();
      }
      if (removeUrlListener) {
        void removeUrlListener();
      }
    };
  }, []);

  // Register Service Worker non-blockingly on web (skipped inside native Capacitor APK bundle)
  useEffect(() => {
    if (isNativeCapacitor()) return;
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    let cancelled = false;
    const registerSw = () => {
      if (cancelled) return;
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Non-fatal in restricted/private WebViews
      });
    };

    let idleHandle: number | undefined;
    let timerHandle: number | undefined;
    const winWithIdle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof winWithIdle.requestIdleCallback === 'function') {
      idleHandle = winWithIdle.requestIdleCallback(registerSw, { timeout: 1200 });
    } else {
      timerHandle = window.setTimeout(registerSw, 200);
    }

    return () => {
      cancelled = true;
      if (idleHandle !== undefined && typeof winWithIdle.cancelIdleCallback === 'function') {
        winWithIdle.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== undefined) {
        window.clearTimeout(timerHandle);
      }
    };
  }, []);

  // Silently verify pre-existing Firebase sessions only when a prior session hint exists
  useEffect(() => {
    if (authAppActive || !entryState.triggeredByHint) return;
    setBgProbeActive(true);
  }, [authAppActive, entryState.triggeredByHint]);

  // Provide quick escape hatch if lazy auth chunk stalls on slow networks
  useEffect(() => {
    if (!authAppActive) {
      setSlowAuthChunk(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSlowAuthChunk(true);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [authAppActive]);

  const handleOpenAuth = useCallback((nextMode?: 'login' | 'register') => {
    setRequestedAuthMode(nextMode || 'login');
    setBgProbeActive(false);
    setAuthAppActive(true);
  }, []);

  const handleDetectedSignedIn = useCallback(() => {
    setBgProbeActive(false);
    setAuthAppActive(true);
  }, []);

  const handleDetectedSignedOut = useCallback(() => {
    setBgProbeActive(false);
  }, []);

  const handleBackToPublic = useCallback(() => {
    setRequestedAuthMode(null);
    setAuthAppActive(false);
  }, []);

  if (isNativeAuthPage) {
    return (
      <Suspense
        fallback={
          <AuthLoadingFallback slowLoad={false} onFallbackToPublic={handleBackToPublic} />
        }
      >
        <NativeAuthHandoff />
      </Suspense>
    );
  }

  if (authAppActive) {
    return (
      <AuthChunkBoundary onFallbackToPublic={handleBackToPublic}>
        <Suspense
          fallback={
            <AuthLoadingFallback
              slowLoad={slowAuthChunk}
              onFallbackToPublic={handleBackToPublic}
            />
          }
        >
          <AuthenticatedApp
            initialAuthScreenMode={requestedAuthMode}
            darkMode={darkMode}
            onToggleDark={toggleDarkMode}
            onBackToPublic={handleBackToPublic}
          />
        </Suspense>
      </AuthChunkBoundary>
    );
  }

  return (
    <>
      <PublicSeoPortal
        darkMode={darkMode}
        onToggleDark={toggleDarkMode}
        onOpenAuth={handleOpenAuth}
      />
      {bgProbeActive && (
        <AuthChunkBoundary onFallbackToPublic={handleBackToPublic}>
          <Suspense fallback={null}>
            <AuthenticatedApp
              backgroundProbeOnly
              darkMode={darkMode}
              onToggleDark={toggleDarkMode}
              onDetectedSignedIn={handleDetectedSignedIn}
              onDetectedSignedOut={handleDetectedSignedOut}
            />
          </Suspense>
        </AuthChunkBoundary>
      )}
    </>
  );
}
