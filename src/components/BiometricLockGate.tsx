import { Fingerprint, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { AppLanguage } from '../lib/i18n';
import { verifyBiometricCredential } from '../lib/webauthn';

interface BiometricLockGateProps {
  userId: string;
  studentName: string;
  areaLabelEn: string;
  areaLabelBn: string;
  appLang: AppLanguage;
  onUnlocked: () => void;
  onReturnToStudy: () => void;
}

export function BiometricLockGate({
  userId,
  studentName,
  areaLabelEn,
  areaLabelBn,
  appLang,
  onUnlocked,
  onReturnToStudy,
}: BiometricLockGateProps) {
  const bn = appLang === 'bn';
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    setVerifying(true);
    setError('');
    try {
      await verifyBiometricCredential(userId, appLang);
      onUnlocked();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : bn
            ? 'বায়োমেট্রিক যাচাই ব্যর্থ হয়েছে।'
            : 'Biometric verification failed.'
      );
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="p-6 sm:p-10 min-h-[420px] flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/60 p-6 sm:p-7 space-y-5 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-600 dark:text-violet-400 border border-violet-500/25">
          <Fingerprint className="h-7 w-7" />
        </div>

        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            <Lock className="h-3.5 w-3.5" />
            <span>{bn ? 'বায়োমেট্রিক সুরক্ষা চালু' : 'Biometric Security Lock'}</span>
          </div>
          <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
            {bn ? `${areaLabelBn} আনলক করুন` : `Unlock ${areaLabelEn}`}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {bn
              ? `${studentName}, আপনার প্রোফাইল ও মেসেজ সুরক্ষিত রাখতে ডিভাইসের ফিঙ্গারপ্রিন্ট / ফেস আইডি দিয়ে যাচাই করুন।`
              : `${studentName}, verify with your device fingerprint, Face ID, or passkey to access private profile & messages.`}
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300 text-left">
            {error}
          </div>
        )}

        <div className="space-y-2.5">
          <button
            type="button"
            disabled={verifying}
            onClick={() => void handleVerify()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
          >
            <ShieldCheck className="h-4 w-4" />
            {verifying
              ? bn
                ? 'বায়োমেট্রিক যাচাই চলছে...'
                : 'Verifying Biometrics...'
              : bn
                ? 'ফিঙ্গারপ্রিন্ট / বায়োমেট্রিক দিয়ে খুলুন'
                : 'Unlock with Fingerprint / Biometrics'}
          </button>

          <button
            type="button"
            onClick={onReturnToStudy}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {bn ? 'একাডেমিক হাবে ফিরে যান' : 'Return to Academic Hub'}
          </button>
        </div>
      </div>
    </div>
  );
}
