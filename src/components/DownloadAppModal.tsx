import { CheckCircle2, Download, ShieldCheck, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { getAndroidApkDownloadUrl, isNativeCapacitor, resolveApiUrl } from '../lib/runtimeOrigin';

interface DownloadAppModalProps {
  open: boolean;
  onClose: () => void;
  isBn?: boolean;
}

interface ApkInfoPayload {
  appName?: string;
  appId?: string;
  hasLocalApk?: boolean;
  localSizeBytes?: number | null;
  downloadPath?: string;
  remoteFallbackUrl?: string;
}

function formatMb(bytes?: number | null): string | null {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DownloadAppModal({ open, onClose, isBn = false }: DownloadAppModalProps) {
  const { canInstall, isIOS, isInstalled, promptInstall } = usePWAInstall();
  const [apkInfo, setApkInfo] = useState<ApkInfoPayload | null>(null);

  useEffect(() => {
    if (!open || isNativeCapacitor()) return;
    let active = true;
    const controller = new AbortController();

    fetch(resolveApiUrl('/api/app/apk-info'), { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<ApkInfoPayload>) : null))
      .then((data) => {
        if (active && data) setApkInfo(data);
      })
      .catch(() => {});

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      active = false;
      controller.abort();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || isNativeCapacitor()) return null;

  const downloadHref = getAndroidApkDownloadUrl();
  const sizeLabel = formatMb(apkInfo?.localSizeBytes);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-app-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/hsc-logo.svg"
              alt="HSC Ultimate OS"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl border border-zinc-200 dark:border-zinc-800 shrink-0"
            />
            <div className="min-w-0">
              <h2
                id="download-app-modal-title"
                className="font-display text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                {isBn ? 'HSC Ultimate OS অ্যাপ ডাউনলোড' : 'Download HSC Ultimate OS'}
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {isBn
                  ? 'অফিশিয়াল Android APK — সরাসরি এই ওয়েবসাইট থেকে'
                  : 'Official signed Android APK · Direct download'}
                {sizeLabel ? ` · ${sizeLabel}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
            className="h-8 w-8 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          <a
            href={downloadHref}
            download="hsc-ultimate-os.apk"
            className="btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>{isBn ? 'Android APK ডাউনলোড করুন' : 'Download Android APK (.apk)'}</span>
          </a>

          {canInstall && (
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500 transition-colors"
            >
              <Smartphone className="h-4 w-4 text-violet-500" />
              <span>{isBn ? 'ব্রাউজার অ্যাপ হিসেবে ইনস্টল করুন' : 'Install Fast Web App (PWA)'}</span>
            </button>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-3.5 space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
          <p className="font-semibold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>{isBn ? 'সহজ ৩ ধাপে Android ফোনে ইনস্টল:' : 'How to install on Android (3 quick steps):'}</span>
          </p>
          <ol className="space-y-1.5 pl-4 list-decimal text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            <li>
              {isBn
                ? 'উপরের "Android APK ডাউনলোড করুন" বাটনে ট্যাপ করে hsc-ultimate-os.apk ফাইলটি নামান।'
                : 'Tap "Download Android APK (.apk)" above to save hsc-ultimate-os.apk.'}
            </li>
            <li>
              {isBn
                ? 'ডাউনলোড শেষ হলে ফাইলে ট্যাপ করুন এবং চাইলে "Allow from this source" চালু করে দিন।'
                : 'Open the downloaded file and allow "Install from this source" if Android prompts once.'}
            </li>
            <li>
              {isBn
                ? 'Install-এ ট্যাপ করুন — অ্যাপ ওপেন করে সরাসরি পড়াশোনা শুরু করুন।'
                : 'Tap Install and launch HSC Ultimate OS straight from your home screen.'}
            </li>
          </ol>
        </div>

        {isIOS && !isInstalled && (
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-start gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3">
            <CheckCircle2 className="h-4 w-4 text-violet-500 shrink-0 mt-0.5" />
            <span>
              {isBn
                ? 'iPhone বা iPad ব্যবহার করলে Safari-তে Share বাটন চাপুন এবং "Add to Home Screen" সিলেক্ট করুন।'
                : 'On iPhone or iPad, tap Share in Safari and select "Add to Home Screen" to install the app.'}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
