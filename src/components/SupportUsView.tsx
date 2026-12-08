import {
  Award,
  CheckCircle2,
  Clock3,
  ExternalLink,
  HeartHandshake,
  History,
  Link2,
  Lock,
  Send,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { formatRelativeTime } from '../lib/api';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { resolveApiUrl } from '../lib/runtimeOrigin';
import {
  createSupportTransaction,
  maskWalletNumber,
  reviewSupportTransaction,
  saveMonetizationSettings,
  savePayoutSecrets,
  submitSupportTrxId,
  subscribeToPayoutSecrets,
  subscribeToSupportersWall,
  subscribeToSupportTransactions,
} from '../lib/store';
import { getFreshIdToken } from '../lib/studyApi';
import type {
  MonetizationSettings,
  PayoutSecrets,
  SupporterWallEntry,
  SupportTransaction,
  User,
} from '../types';
import { Avatar } from './Avatar';

interface SupportUsViewProps {
  currentUser: User;
  appLang: AppLanguage;
  settings: MonetizationSettings;
}

const PRESET_AMOUNTS = [50, 100, 250, 500];

export function SupportUsView({ currentUser, appLang, settings }: SupportUsViewProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const isAdmin = currentUser.role === 'admin';

  const [transactions, setTransactions] = useState<SupportTransaction[]>([]);
  const [supportersWall, setSupportersWall] = useState<SupporterWallEntry[]>([]);
  const [payoutSecrets, setPayoutSecrets] = useState<PayoutSecrets | null>(null);

  // Payment Initiation Form
  const [method, setMethod] = useState<'bKash' | 'Nagad'>('bKash');
  const [amountInput, setAmountInput] = useState('100');
  const [senderHint, setSenderHint] = useState('');
  const [note, setNote] = useState('');
  const [submittingRequest, setSubmittingRequest] = useState(false);

  // Active Pending Request & Hosted Checkout Launch
  const [activeRequest, setActiveRequest] = useState<{
    tx: SupportTransaction;
    checkoutUrl: string | null;
    message: string;
  } | null>(null);
  const [trxInput, setTrxInput] = useState('');
  const [trxSenderHint, setTrxSenderHint] = useState('');
  const [submittingTrx, setSubmittingTrx] = useState(false);

  // Admin Vault & Confirmation State
  const [showAdminNumber, setShowAdminNumber] = useState(false);
  const [vaultBkash, setVaultBkash] = useState('');
  const [vaultNagad, setVaultNagad] = useState('');
  const [vaultHostedBkash, setVaultHostedBkash] = useState(settings.hosted_bkash_url);
  const [vaultHostedNagad, setVaultHostedNagad] = useState(settings.hosted_nagad_url);
  const [savingVault, setSavingVault] = useState(false);
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [reviewingId, setReviewingId] = useState<string | null>(null);

  const [statusBanner, setStatusBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setVaultHostedBkash(settings.hosted_bkash_url);
    setVaultHostedNagad(settings.hosted_nagad_url);
  }, [settings.hosted_bkash_url, settings.hosted_nagad_url]);

  useEffect(() => {
    const unsubTx = subscribeToSupportTransactions(currentUser, setTransactions);
    const unsubWall = subscribeToSupportersWall(setSupportersWall);
    let unsubSecrets: (() => void) | undefined;
    if (isAdmin) {
      unsubSecrets = subscribeToPayoutSecrets((sec) => {
        setPayoutSecrets(sec);
        setVaultBkash(sec.bkash_number || '');
        setVaultNagad(sec.nagad_number || '');
      });
    }
    return () => {
      unsubTx();
      unsubWall();
      unsubSecrets?.();
    };
  }, [currentUser, isAdmin]);

  const myTransactions = useMemo(
    () => transactions.filter((tx) => tx.user_id === currentUser.id),
    [transactions, currentUser.id]
  );

  const latestConfirmed = useMemo(
    () => myTransactions.find((tx) => tx.status === 'confirmed') || null,
    [myTransactions]
  );

  const pendingAdminQueue = useMemo(
    () => transactions.filter((tx) => tx.status === 'requested' || tx.status === 'submitted'),
    [transactions]
  );

  const wallTotalBdt = useMemo(
    () => supportersWall.reduce((sum, item) => sum + item.amount_bdt, 0),
    [supportersWall]
  );

  const activeHostedUrl =
    method === 'Nagad' ? settings.hosted_nagad_url.trim() : settings.hosted_bkash_url.trim();
  const maskedDestination =
    method === 'Nagad'
      ? settings.nagad_masked || '018••••4505'
      : settings.bkash_masked || '018••••4505';

  const handleInitiateSupport = async (e: FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    const amountBdt = Math.max(10, Math.min(500000, Math.round(Number(amountInput) || 0)));
    if (!Number.isFinite(amountBdt) || amountBdt < 10) {
      setStatusBanner({
        type: 'err',
        text: t('Minimum support amount is ৳10 BDT.', 'সর্বনিম্ন সাপোর্ট পরিমাণ ১০ টাকা।'),
      });
      return;
    }

    setSubmittingRequest(true);
    try {
      const referenceCode = `SUP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      const token = await getFreshIdToken();
      const resp = await fetch(resolveApiUrl('/api/support/initiate'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          method,
          amountBdt,
          referenceCode,
          hostedUrl: activeHostedUrl,
        }),
      });
      const initData = (await resp.json().catch(() => ({}))) as {
        mode?: 'hosted_link' | 'verified_request';
        checkoutUrl?: string | null;
        maskedDestination?: string;
        referenceCode?: string;
        message?: string;
        error?: string;
      };
      if (!resp.ok) {
        throw new Error(initData.error || t('Could not start payment request.', 'পেমেন্ট অনুরোধ শুরু করা যায়নি।'));
      }

      const checkoutUrl = initData.checkoutUrl || (activeHostedUrl.startsWith('https://') ? activeHostedUrl : null);
      const tx = await createSupportTransaction(currentUser, {
        reference_code: initData.referenceCode || referenceCode,
        amount_bdt: amountBdt,
        payment_method: method,
        masked_destination: initData.maskedDestination || maskedDestination,
        gateway_mode: checkoutUrl ? 'hosted_link' : 'verified_request',
        sender_hint: senderHint.trim(),
        note: note.trim(),
      });

      setActiveRequest({
        tx,
        checkoutUrl,
        message:
          initData.message ||
          t(
            'Payment request logged. Complete payment using the hosted link and submit your TrxID.',
            'পেমেন্ট অনুরোধ তৈরি হয়েছে। হোস্টেড লিংকে পেমেন্ট করে নিচে TrxID জমা দিন।'
          ),
      });
      setTrxInput('');
      setTrxSenderHint(senderHint.trim());
      setNote('');
      setStatusBanner({
        type: 'ok',
        text: t(
          `Request ${tx.reference_code} created for ৳${tx.amount_bdt} (${tx.payment_method}).`,
          `${tx.reference_code} রেফারেন্সে ৳${tx.amount_bdt} (${tx.payment_method}) অনুরোধ তৈরি হয়েছে।`
        ),
      });
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : t('Failed to start support request.', 'অনুরোধ তৈরি হয়নি।'),
      });
    } finally {
      setSubmittingRequest(false);
    }
  };

  const handleSubmitTrx = async (txId: string, e: FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    setSubmittingTrx(true);
    try {
      await submitSupportTrxId(txId, trxInput, trxSenderHint);
      setActiveRequest((prev) =>
        prev && prev.tx.id === txId
          ? {
              ...prev,
              tx: { ...prev.tx, trx_id: trxInput.trim(), status: 'submitted' },
            }
          : prev
      );
      setTrxInput('');
      setStatusBanner({
        type: 'ok',
        text: t(
          'Transaction ID submitted! Admin confirmation will publish your support badge shortly.',
          'TrxID জমা হয়েছে! অ্যাডমিন যাচাই করলেই আপনার সাপোর্ট কনফার্মেশন ও ওয়াল ব্যাজ দেখা যাবে।'
        ),
      });
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : t('Could not submit TrxID.', 'TrxID জমা দেওয়া যায়নি।'),
      });
    } finally {
      setSubmittingTrx(false);
    }
  };

  const handleReviewTx = async (tx: SupportTransaction, decision: 'confirmed' | 'declined') => {
    setReviewingId(tx.id);
    setStatusBanner(null);
    try {
      await reviewSupportTransaction(currentUser, tx, decision, reviewNotes[tx.id] || '');
      setStatusBanner({
        type: 'ok',
        text:
          decision === 'confirmed'
            ? t(
                `Confirmed ৳${tx.amount_bdt} from ${tx.user_name} and added to Supporters Wall.`,
                `${tx.user_name}-এর ৳${tx.amount_bdt} সাপোর্ট নিশ্চিত হয়েছে এবং সাপোর্টার ওয়ালে যুক্ত হয়েছে।`
              )
            : t(`Declined request ${tx.reference_code}.`, `${tx.reference_code} অনুরোধ বাতিল করা হয়েছে।`),
      });
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : t('Could not update status.', 'স্ট্যাটাস আপডেট হয়নি।'),
      });
    } finally {
      setReviewingId(null);
    }
  };

  const handleSaveVault = async (e: FormEvent) => {
    e.preventDefault();
    setSavingVault(true);
    setStatusBanner(null);
    try {
      const nextBkash = vaultBkash.trim();
      const nextNagad = vaultNagad.trim();
      await savePayoutSecrets(currentUser, settings, {
        bkash_number: nextBkash,
        nagad_number: nextNagad,
        rocket_number: payoutSecrets?.rocket_number || '',
      });
      await saveMonetizationSettings(currentUser, {
        ...settings,
        bkash_enabled: Boolean(nextBkash) || settings.bkash_enabled,
        nagad_enabled: Boolean(nextNagad) || settings.nagad_enabled,
        bkash_masked: nextBkash ? maskWalletNumber(nextBkash) : settings.bkash_masked,
        nagad_masked: nextNagad ? maskWalletNumber(nextNagad) : settings.nagad_masked,
        hosted_bkash_url: vaultHostedBkash.trim(),
        hosted_nagad_url: vaultHostedNagad.trim(),
      });
      setStatusBanner({
        type: 'ok',
        text: t(
          'Hidden wallet vault and Hosted Payment Links updated.',
          'গোপন ওয়ালেট ও হোস্টেড পেমেন্ট লিংক সংরক্ষিত হয়েছে।'
        ),
      });
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : t('Failed to save vault.', 'সংরক্ষণ করা যায়নি।'),
      });
    } finally {
      setSavingVault(false);
    }
  };

  const statusBadge = (status: SupportTransaction['status']) => {
    if (status === 'confirmed') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-3 w-3" />
          {t('Confirmed', 'নিশ্চিত')}
        </span>
      );
    }
    if (status === 'submitted') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-violet-100 dark:bg-violet-950/60 px-2 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300">
          <Clock3 className="h-3 w-3" />
          {t('Pending Check', 'যাচাই চলছে')}
        </span>
      );
    }
    if (status === 'declined') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
          <XCircle className="h-3 w-3" />
          {t('Declined', 'বাতিল')}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
        <Clock3 className="h-3 w-3" />
        {t('Awaiting TrxID', 'TrxID বাকি')}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {statusBanner && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium flex items-center justify-between gap-2 ${
            statusBanner.type === 'ok'
              ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
              : 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
          }`}
        >
          <span>{statusBanner.text}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-[11px] opacity-70 hover:opacity-100"
          >
            {t('Dismiss', 'বন্ধ করুন')}
          </button>
        </div>
      )}

      {/* Instant Receipt Confirmation Banner when support has been received */}
      {latestConfirmed && (
        <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 p-5 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              {t('Support Received · Verified Receipt', 'সাপোর্ট গৃহীত হয়েছে · রিসিপ্ট')}
            </p>
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
              {latestConfirmed.confirmation_message ||
                t(
                  `Your support of ৳${latestConfirmed.amount_bdt} has been received!`,
                  `আপনার ৳${latestConfirmed.amount_bdt} সাপোর্ট সফলভাবে গৃহীত হয়েছে!`
                )}
            </h3>
            <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400 tabular-nums">
              {latestConfirmed.reference_code} · {latestConfirmed.payment_method} · ৳{latestConfirmed.amount_bdt} ·{' '}
              {latestConfirmed.confirmed_at ? formatRelativeTime(latestConfirmed.confirmed_at) : ''}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">
            <Award className="h-3.5 w-3.5" />
            {t('Supporter Wall Listed', 'সাপোর্টার ওয়ালে যুক্ত')}
          </span>
        </div>
      )}

      {/* Main Grid: Support Request Form + Active Step / Privacy Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <form
          onSubmit={handleInitiateSupport}
          className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                {t('Support HSC ULTIMATE OS', 'HSC ULTIMATE OS-কে সাপোর্ট করুন')}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t(
                  'Help keep servers, AI Tutor, and formula tools free for Bangladesh HSC students.',
                  'শিক্ষার্থীদের জন্য AI টিউটর ও সূত্র ভাণ্ডার ফ্রি রাখতে আপনার সহায়তা গুরুত্বপূর্ণ ভূমিকা রাখে।'
                )}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 shrink-0">
              <Lock className="h-3 w-3 text-emerald-500" />
              {maskedDestination}
            </span>
          </div>

          {/* Method Toggle */}
          <div className="grid grid-cols-2 gap-2.5">
            {(['bKash', 'Nagad'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  method === m
                    ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-950/30'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                }`}
              >
                <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">{m}</p>
                <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {m === 'Nagad'
                    ? settings.nagad_masked || '018••••4505'
                    : settings.bkash_masked || '018••••4505'}
                </p>
              </button>
            ))}
          </div>

          {/* Preset Amounts */}
          <div className="space-y-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {t('Select Support Amount (BDT)', 'সাপোর্টের পরিমাণ নির্বাচন করুন (টাকা)')}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {PRESET_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmountInput(String(amt))}
                  className={`rounded-xl border py-2 font-mono text-xs font-bold tabular-nums transition-colors ${
                    Number(amountInput) === amt
                      ? 'border-violet-600 bg-violet-600 text-white'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }`}
                >
                  ৳{amt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                {t('Custom Amount (BDT)', 'নিজস্ব পরিমাণ (BDT)')}
              </label>
              <input
                type="number"
                min={10}
                max={500000}
                required
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                {t('Sender Hint (optional, e.g. last 4 digits)', 'প্রেরকের শেষ ৪ ডিজিট (ঐচ্ছিক)')}
              </label>
              <input
                type="text"
                maxLength={24}
                value={senderHint}
                onChange={(e) => setSenderHint(e.target.value)}
                placeholder="e.g. ••••1234"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-zinc-500 mb-1">
              {t('Message for Supporters Wall (optional)', 'সাপোর্টার ওয়ালের জন্য বার্তা (ঐচ্ছিক)')}
            </label>
            <input
              type="text"
              maxLength={200}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t('Best wishes for HSC Batch!', 'HSC ব্যাচের সবার জন্য শুভকামনা!')}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <button
            type="submit"
            disabled={submittingRequest}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-4 py-2.5 text-xs font-bold text-white transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
            {submittingRequest
              ? t('Creating Request...', 'অনুরোধ তৈরি হচ্ছে...')
              : t(
                  `Initiate ৳${Number(amountInput) || 100} ${method} Support`,
                  `${method}-এ ৳${Number(amountInput) || 100} সাপোর্ট অনুরোধ শুরু করুন`
                )}
          </button>
        </form>

        {/* Step 2 Card: Hosted Payment Link + TrxID Submission */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              {t('Privacy-Protected Payment Routing', 'গোপনীয়তা-সুরক্ষিত পেমেন্ট ব্যবস্থা')}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t(
                `The receiving ${method} account (${maskedDestination}) is hidden for owner privacy. Use the Hosted Payment Link when available and submit your TrxID so the owner confirms your support directly.`,
                `অ্যাডমিনের নিরাপত্তার জন্য ${method} নম্বরটি (${maskedDestination}) আড়াল রাখা হয়েছে। হোস্টেড পেমেন্ট লিংকের মাধ্যমে পেমেন্ট করে TrxID জমা দিন।`
              )}
            </p>

            {activeRequest ? (
              <div className="rounded-xl border border-violet-300 dark:border-violet-800 bg-white dark:bg-zinc-950 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                    {activeRequest.tx.reference_code}
                  </span>
                  {statusBadge(activeRequest.tx.status)}
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">{activeRequest.message}</p>

                {activeRequest.checkoutUrl ? (
                  <a
                    href={activeRequest.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 px-3.5 py-2 text-xs font-bold text-white transition-colors"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    {t(`Open Hosted ${activeRequest.tx.payment_method} Link`, `হোস্টেড ${activeRequest.tx.payment_method} পেমেন্ট লিংক খুলুন`)}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <p className="text-[11px] text-amber-700 dark:text-amber-300">
                    {t(
                      'No external hosted payment URL saved yet—submit your TrxID once sent, or ask Admin to paste a hosted payment link in Earn Studio.',
                      'হোস্টেড পেমেন্ট লিংক এখনো সেট করা হয়নি—টাকা পাঠিয়ে থাকলে নিচে TrxID জমা দিন।'
                    )}
                  </p>
                )}

                {activeRequest.tx.status !== 'confirmed' && (
                  <form
                    onSubmit={(e) => void handleSubmitTrx(activeRequest.tx.id, e)}
                    className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800"
                  >
                    <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                      {t('Submit Transaction ID (TrxID)', 'ট্রানজ্যাকশন আইডি (TrxID) দিন')}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        minLength={4}
                        maxLength={64}
                        value={trxInput}
                        onChange={(e) => setTrxInput(e.target.value)}
                        placeholder="e.g. BKA94X72M"
                        className="min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                      <button
                        type="submit"
                        disabled={submittingTrx}
                        className="shrink-0 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-3.5 py-2 text-xs font-bold text-white"
                      >
                        {submittingTrx ? '...' : t('Submit', 'জমা দিন')}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : activeHostedUrl ? (
              <a
                href={activeHostedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30"
              >
                <Link2 className="h-3.5 w-3.5" />
                {t(`Preview Hosted ${method} Page`, `হোস্টেড ${method} পেজ দেখুন`)}
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold flex items-center gap-2">
            <History className="h-4 w-4 text-violet-500" />
            {t('My Support Transaction History', 'আমার সাপোর্ট লেনদেনের ইতিহাস')}
          </h3>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            {myTransactions.length} {t('records', 'টি রেকর্ড')}
          </span>
        </div>

        {myTransactions.length === 0 ? (
          <p className="p-6 text-center text-xs text-zinc-500">
            {t('No support requests submitted yet.', 'এখনো কোনো সাপোর্ট লেনদেন নেই।')}
          </p>
        ) : (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {myTransactions.map((tx) => (
              <div key={tx.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      {tx.reference_code}
                    </span>
                    <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                      ৳{tx.amount_bdt} · {tx.payment_method}
                    </span>
                    {statusBadge(tx.status)}
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {tx.trx_id ? `TrxID: ${tx.trx_id}` : t('Waiting for TrxID', 'TrxID জমা বাকি')} ·{' '}
                    {tx.created_at ? formatRelativeTime(tx.created_at) : ''}
                  </p>
                  {tx.confirmation_message && (
                    <p className="text-xs text-emerald-700 dark:text-emerald-300">
                      {tx.confirmation_message}
                    </p>
                  )}
                </div>

                {tx.status === 'requested' && (!activeRequest || activeRequest.tx.id !== tx.id) && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveRequest({
                        tx,
                        checkoutUrl:
                          (tx.payment_method === 'Nagad'
                            ? settings.hosted_nagad_url
                            : settings.hosted_bkash_url) || null,
                        message: t(
                          'Submit your TrxID below once payment is completed.',
                          'পেমেন্ট সম্পন্ন হলে নিচে TrxID জমা দিন।'
                        ),
                      })
                    }
                    className="rounded-lg border border-violet-300 dark:border-violet-700 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30"
                  >
                    {t('Enter TrxID', 'TrxID দিন')}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Public Confirmed Supporters Wall */}
      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold flex items-center gap-2 text-zinc-950 dark:text-zinc-50">
              <Sparkles className="h-4 w-4 text-amber-500" />
              {t('Verified Supporters Wall', 'যাচাইকৃত সাপোর্টার ওয়াল')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t(
                'Batch members appear here automatically after Admin confirms their bKash or Nagad support.',
                'অ্যাডমিন বিকাশ বা নগদ সাপোর্ট নিশ্চিত করলেই শিক্ষার্থীরা স্বয়ংক্রিয়ভাবে এখানে প্রদর্শিত হন।'
              )}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-right">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              {t('Community Support', 'মোট সাপোর্ট')}
            </p>
            <p className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              ৳{wallTotalBdt.toLocaleString()} ({supportersWall.length})
            </p>
          </div>
        </div>

        {supportersWall.length === 0 ? (
          <p className="rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-5 text-center text-xs text-zinc-500">
            {t(
              'Be the first verified supporter on the wall!',
              'সাপোর্টার ওয়ালে প্রথম নাম লেখান!'
            )}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {supportersWall.map((entry) => {
              const tierLabel =
                entry.amount_bdt >= 500
                  ? t('Gold Patron', 'গোল্ড প্যাট্রন')
                  : entry.amount_bdt >= 200
                    ? t('Silver Patron', 'সিলভার প্যাট্রন')
                    : t('Supporter', 'সাপোর্টার');
              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar name={entry.user_name} src={entry.user_avatar} size="xs" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {entry.user_name}
                        </p>
                        <p className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold">
                          {tierLabel} · {entry.payment_method}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                      ৳{entry.amount_bdt}
                    </span>
                  </div>
                  {entry.note && (
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      “{entry.note}”
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Admin Verification Queue & Private Vault */}
      {isAdmin && (
        <section className="rounded-2xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/15 p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                {t('Admin Confirmation Queue & Hidden Wallet Vault', 'অ্যাডমিন যাচাই কিউ ও গোপন ওয়ালেট')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {t(
                  'Configure your private Nokia bKash/Nagad number and Hosted Payment Links, then confirm student TrxID submissions.',
                  'আপনার গোপন বিকাশ/নগদ নম্বর ও হোস্টেড পেমেন্ট লিংক সেট করুন এবং শিক্ষার্থীদের TrxID যাচাই করুন।'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAdminNumber((v) => !v)}
              className="rounded-lg border border-amber-300 dark:border-amber-700 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300"
            >
              {showAdminNumber ? t('Hide Number', 'নম্বর লুকান') : t('Reveal Hidden Number', 'গোপন নম্বর দেখুন')}
            </button>
          </div>

          <form onSubmit={handleSaveVault} className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                {t('Hidden bKash Wallet (Admin Only)', 'গোপন বিকাশ নম্বর (শুধু অ্যাডমিন)')}
              </label>
              <input
                type={showAdminNumber ? 'text' : 'password'}
                value={vaultBkash}
                onChange={(e) => setVaultBkash(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                {t('Hidden Nagad Wallet (Admin Only)', 'গোপন নগদ নম্বর (শুধু অ্যাডমিন)')}
              </label>
              <input
                type={showAdminNumber ? 'text' : 'password'}
                value={vaultNagad}
                onChange={(e) => setVaultNagad(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                {t('Hosted bKash Payment Link (https://)', 'হোস্টেড বিকাশ পেমেন্ট লিংক (https://)')}
              </label>
              <input
                type="url"
                value={vaultHostedBkash}
                onChange={(e) => setVaultHostedBkash(e.target.value)}
                placeholder="https://shop.bkash.com/your-link"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                {t('Hosted Nagad Payment Link (https://)', 'হোস্টেড নগদ পেমেন্ট লিংক (https://)')}
              </label>
              <input
                type="url"
                value={vaultHostedNagad}
                onChange={(e) => setVaultHostedNagad(e.target.value)}
                placeholder="https://nagad.com.bd/..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={savingVault}
                className="rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white"
              >
                {savingVault ? t('Saving...', 'সংরক্ষণ হচ্ছে...') : t('Save Vault & Hosted Links', 'ভল্ট ও লিংক সেভ করুন')}
              </button>
            </div>
          </form>

          {/* Pending Requests */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
              {t(`Pending Confirmations (${pendingAdminQueue.length})`, `অপেক্ষমাণ যাচাই (${pendingAdminQueue.length})`)}
            </h4>
            {pendingAdminQueue.length === 0 ? (
              <p className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-500">
                {t('All support transactions have been reviewed.', 'সকল সাপোর্ট লেনদেন পর্যালোচনা সম্পন্ন হয়েছে।')}
              </p>
            ) : (
              pendingAdminQueue.map((tx) => (
                <div
                  key={tx.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                        {tx.user_name} · <span className="font-mono">৳{tx.amount_bdt}</span> ({tx.payment_method})
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500">
                        Ref: {tx.reference_code} · TrxID: {tx.trx_id || '—'} · Hint: {tx.sender_hint || '—'}
                      </p>
                    </div>
                    {statusBadge(tx.status)}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={reviewNotes[tx.id] ?? ''}
                      onChange={(e) => setReviewNotes((prev) => ({ ...prev, [tx.id]: e.target.value }))}
                      placeholder={t('Thank-you / confirmation message (optional)', 'ধন্যবাদ বার্তা (ঐচ্ছিক)')}
                      className="min-w-[200px] flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      disabled={reviewingId === tx.id}
                      onClick={() => void handleReviewTx(tx, 'confirmed')}
                      className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white"
                    >
                      {t('Confirm & Publish', 'নিশ্চিত ও প্রকাশ করুন')}
                    </button>
                    <button
                      type="button"
                      disabled={reviewingId === tx.id}
                      onClick={() => void handleReviewTx(tx, 'declined')}
                      className="rounded-lg border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 px-3 py-1.5 text-xs font-semibold"
                    >
                      {t('Decline', 'বাতিল')}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
}
