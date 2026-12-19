import { CheckCircle2, Download, ExternalLink, RefreshCw, ShieldAlert, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  getAndroidApkDownloadUrl,
  isNativeCapacitor,
  resolveApiUrl,
} from '../lib/runtimeOrigin';

interface ApkReleaseMeta {
  appName?: string;
  appId?: string;
  apkSizeBytes?: number | null;
  localSizeBytes?: number | null;
  remoteFallbackUrl?: string;
  latestVersionName?: string;
  latestVersionCode?: number;
  minVersionCode?: number;
  forceUpdate?: boolean;
  releaseNotes?: string;
  releaseNotesBn?: string;
  publishedAt?: string | null;
  releasePageUrl?: string;
}

interface InstalledAppVersion {
  versionName: string;
  versionCode: number;
}

interface AndroidUpdateModalProps {
  isBn?: boolean;
  manualCheckTick?: number;
  onVisibilityChange?: (open: boolean) => void;
}

const DISMISS_STORAGE_KEY = 'hsc_os_dismissed_apk_version_code';

function compareSemver(a: string, b: string): number {
  const pa = a
    .replace(/^v/i, '')
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const pb = b
    .replace(/^v/i, '')
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

function formatApkMb(bytes?: number | null): string | null {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AndroidUpdateModal({
  isBn = false,
  manualCheckTick = 0,
  onVisibilityChange,
}: AndroidUpdateModalProps) {
  const [open, setOpen] = useState(false);
  const [installed, setInstalled] = useState<InstalledAppVersion | null>(null);
  const [release, setRelease] = useState<ApkReleaseMeta | null>(null);
  const [upToDateBanner, setUpToDateBanner] = useState(false);

  const setDialogOpen = useCallback(
    (next: boolean) => {
      setOpen(next);
      onVisibilityChange?.(next);
    },
    [onVisibilityChange]
  );

  const runUpdateCheck = useCallback(
    async (isManual: boolean, signal?: AbortSignal) => {
      if (!isNativeCapacitor()) return;
      try {
        const { App: CapApp } = await import('@capacitor/app');
        const info = await CapApp.getInfo();
        const installedVersion = (info.version || '1.0.0').trim();
        const installedCode = Math.max(1, Number.parseInt(String(info.build || '1'), 10) || 1);
        setInstalled({ versionName: installedVersion, versionCode: installedCode });

        const resp = await fetch(resolveApiUrl('/api/app/apk-info'), {
          cache: 'no-store',
          signal,
        });
        if (!resp.ok) return;
        const meta = (await resp.json()) as ApkReleaseMeta;
        const latestCode = Math.max(1, Number(meta.latestVersionCode || 1));
        const latestName = (meta.latestVersionName || '1.0.0').trim();
        const minCode = Math.max(1, Number(meta.minVersionCode || 1));
        const mustUpdate = Boolean(meta.forceUpdate) || installedCode < minCode;

        const hasNewerBuild =
          latestCode > installedCode || compareSemver(latestName, installedVersion) > 0;

        if (!hasNewerBuild && !mustUpdate) {
          if (isManual) {
            setUpToDateBanner(true);
            window.setTimeout(() => setUpToDateBanner(false), 3800);
          }
          return;
        }

        if (!isManual && !mustUpdate) {
          try {
            const dismissedCode = Number.parseInt(
              window.localStorage.getItem(DISMISS_STORAGE_KEY) || '0',
              10
            );
            if (dismissedCode >= latestCode) {
              return;
            }
          } catch {
            // ignore storage errors
          }
        }

        setRelease(meta);
        setDialogOpen(true);
      } catch {
        // Silent fallback when offline or blocked — never disturb student mid-study
      }
    },
    [setDialogOpen]
  );

  // Silent non-blocking startup check on native Android
  useEffect(() => {
    if (!isNativeCapacitor()) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void runUpdateCheck(false, controller.signal);
    }, 1800);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [runUpdateCheck]);

  // Manual check triggered from mobile Profile settings
  useEffect(() => {
    if (manualCheckTick <= 0 || !isNativeCapacitor()) return;
    const controller = new AbortController();
    void runUpdateCheck(true, controller.signal);
    return () => controller.abort();
  }, [manualCheckTick, runUpdateCheck]);

  const handleDismiss = useCallback(() => {
    if (release?.forceUpdate || (installed && release?.minVersionCode && installed.versionCode < release.minVersionCode)) {
      return;
    }
    if (release?.latestVersionCode) {
      try {
        window.localStorage.setItem(DISMISS_STORAGE_KEY, String(release.latestVersionCode));
      } catch {
        // ignore storage errors
      }
    }
    setDialogOpen(false);
  }, [installed, release, setDialogOpen]);

  useEffect(() => {
    if (!open) return;
    const onBack = (ev: Event) => {
      const mandatory =
        Boolean(release?.forceUpdate) ||
        Boolean(installed && release?.minVersionCode && installed.versionCode < release.minVersionCode);
      if (!mandatory) {
        ev.preventDefault();
        handleDismiss();
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') handleDismiss();
    };
    window.addEventListener('hsc-os-back', onBack);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hsc-os-back', onBack);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, release, installed, handleDismiss]);

  if (!isNativeCapacitor()) return null;

  const mandatory =
    Boolean(release?.forceUpdate) ||
    Boolean(installed && release?.minVersionCode && installed.versionCode < release.minVersionCode);
  const downloadHref = getAndroidApkDownloadUrl();
  const sizeLabel = formatApkMb(release?.apkSizeBytes ?? release?.localSizeBytes);
  const notesText = isBn
    ? release?.releaseNotesBn || release?.releaseNotes
    : release?.releaseNotes;

  return (
    <>
      {upToDateBanner && !open && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-xl border border-emerald-500/40 bg-zinc-950/95 text-emerald-300 px-4 py-2 text-xs font-semibold shadow-xl flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>
            {isBn
              ? `আপনার অ্যাপটি আপ-টু-ডেট আছে (v${installed?.versionName || '1.0.0'})`
              : `Your app is up to date (v${installed?.versionName || '1.0.0'})`}
          </span>
        </div>
      )}

      {open && release && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="android-update-modal-title"
          onClick={mandatory ? undefined : handleDismiss}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="panel-enter w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 rounded-xl bg-violet-600/15 border border-violet-500/30 flex items-center justify-center shrink-0">
                  {mandatory ? (
                    <ShieldAlert className="h-5 w-5 text-amber-500" />
                  ) : (
                    <Sparkles className="h-5 w-5 text-violet-500" />
                  )}
                </div>
                <div className="min-w-0">
                  <h2
                    id="android-update-modal-title"
                    className="font-display text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                  >
                    {isBn ? 'নতুন Android আপডেট পাওয়া গেছে!' : 'New App Update Available!'}
                  </h2>
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums mt-0.5">
                    v{installed?.versionName || '1.0.0'} (#{installed?.versionCode || 1}) →{' '}
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      v{release.latestVersionName || '1.0.0'} (#{release.latestVersionCode || 1})
                    </span>
                    {sizeLabel ? ` · ${sizeLabel}` : ''}
                  </p>
                </div>
              </div>

              {!mandatory && (
                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
                  className="h-8 w-8 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {notesText && (
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3.5 space-y-1.5 text-xs">
                <p className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5 text-violet-500" />
                  <span>{isBn ? 'এই আপডেটে যা থাকছে:' : 'What’s new in this release:'}</span>
                </p>
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                  {notesText}
                </p>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <a
                href={downloadHref}
                target="_blank"
                rel="noopener noreferrer"
                download="hsc-ultimate-os.apk"
                className="btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>{isBn ? 'আপডেট ডাউনলোড ও ইনস্টল (.apk)' : 'Download & Install Update (.apk)'}</span>
              </a>

              {release.releasePageUrl && (
                <a
                  href={release.releasePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-400 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{isBn ? 'রিলিজ নোটস দেখুন' : 'View Release Notes'}</span>
                </a>
              )}

              {!mandatory && (
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="w-full rounded-xl py-2 text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                >
                  {isBn ? 'পরে মনে করাবেন' : 'Remind Me Later'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
