import {
  CheckCircle2,
  ExternalLink,
  Megaphone,
  Play,
  Sparkles,
  Tag,
  Timer,
  Video,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { recordSponsorClick, recordSponsorImpression } from '../lib/store';
import type { MonetizationSettings, SponsorAd } from '../types';

interface SponsorInterstitialModalProps {
  open: boolean;
  onClose: () => void;
  onRewardEarned?: () => void | Promise<void>;
  rewardLabelEn?: string;
  rewardLabelBn?: string;
  settings: MonetizationSettings;
  ads: SponsorAd[];
  appLang: AppLanguage;
  preferredAd?: SponsorAd | null;
  isPro?: boolean;
  allowPreview?: boolean;
}

const BREAK_SECONDS = 10;

export function SponsorInterstitialModal({
  open,
  onClose,
  onRewardEarned,
  rewardLabelEn = 'Claim Reward',
  rewardLabelBn = 'পুরস্কার সংগ্রহ করুন',
  settings,
  ads,
  appLang,
  preferredAd = null,
  isPro = false,
  allowPreview = false,
}: SponsorInterstitialModalProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const [secondsLeft, setSecondsLeft] = useState(BREAK_SECONDS);
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedAdsenseRef = useRef(false);

  const activeAds = ads.filter((a) => a.active);
  const spotlightAd =
    preferredAd ||
    activeAds.find((a) => a.placement === 'interstitial' || a.category === 'Video Spotlight') ||
    activeAds[0] ||
    null;

  const adsenseClient = settings.adsense_client_id.trim();
  const interstitialSlot = (
    settings.adsense_slot_interstitial || settings.adsense_slot_feed
  ).trim();
  const hasValidAdsense =
    /^ca-pub-\d{10,20}$/.test(adsenseClient) && /^\d{6,20}$/.test(interstitialSlot);

  const blockedForPro = isPro && !allowPreview;

  useEffect(() => {
    if (!open || blockedForPro) return;
    setSecondsLeft(BREAK_SECONDS);
    setClaimed(false);
    setClaiming(false);
    pushedAdsenseRef.current = false;

    if (spotlightAd) {
      void recordSponsorImpression(spotlightAd.id);
    }
  }, [open, blockedForPro, spotlightAd?.id]);

  useEffect(() => {
    if (!open || blockedForPro || secondsLeft <= 0) return;
    const id = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [open, blockedForPro, secondsLeft]);

  useEffect(() => {
    if (!open || blockedForPro || spotlightAd || !hasValidAdsense || pushedAdsenseRef.current) return;
    const existing = document.querySelector('script[data-hsc-adsense="1"]');
    if (!existing) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        adsenseClient
      )}`;
      script.crossOrigin = 'anonymous';
      script.setAttribute('data-hsc-adsense', '1');
      document.head.appendChild(script);
    }
    const insEl = insRef.current;
    if (!insEl || insEl.dataset.adsbygoogleStatus) return;
    try {
      const q = (window.adsbygoogle = window.adsbygoogle || []);
      q.pauseAdRequests = 0;
      q.push({});
      pushedAdsenseRef.current = true;
    } catch {
      // AdSense blocked or waiting for domain approval
    }
  }, [open, blockedForPro, spotlightAd, hasValidAdsense, adsenseClient, interstitialSlot]);

  if (!open || blockedForPro) return null;

  const isDirectVideoFile = Boolean(
    spotlightAd?.video_url && /\.(mp4|webm|ogg)(\?|$)/i.test(spotlightAd.video_url)
  );
  const progressPct = Math.round(((BREAK_SECONDS - secondsLeft) / BREAK_SECONDS) * 100);

  const handleClaim = async () => {
    if (secondsLeft > 0 || claiming || claimed) return;
    setClaiming(true);
    try {
      await onRewardEarned?.();
      setClaimed(true);
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Sponsor Spotlight & Web Interstitial', 'স্পন্সর স্পটলাইট ও ইন্টারস্টিশিয়াল')}
      className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              {spotlightAd?.video_url ? (
                <Video className="h-3 w-3" />
              ) : (
                <Megaphone className="h-3 w-3" />
              )}
              {spotlightAd
                ? t('Paid Sponsor Spotlight', 'পেইড স্পন্সর স্পটলাইট')
                : t('AdSense Web Interstitial', 'AdSense ওয়েব ইন্টারস্টিশিয়াল')}
            </span>
            <span className="font-mono text-xs font-bold tabular-nums text-zinc-600 dark:text-zinc-300">
              {secondsLeft > 0
                ? t(`${secondsLeft}s remaining`, `${secondsLeft} সেকেন্ড বাকি`)
                : t('Ready', 'সম্পন্ন')}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close spotlight', 'স্পটলাইট বন্ধ করুন')}
            className="h-8 w-8 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Countdown Progress Bar */}
        <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
          <div
            className="h-full bg-violet-600 transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-5 space-y-4">
          {spotlightAd ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {spotlightAd.sponsor_name} · {spotlightAd.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                    {spotlightAd.title}
                  </h3>
                </div>
                {spotlightAd.price_badge && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                    <Tag className="h-3.5 w-3.5" />
                    {spotlightAd.price_badge}
                  </span>
                )}
              </div>

              {spotlightAd.video_url ? (
                isDirectVideoFile ? (
                  <video
                    src={spotlightAd.video_url}
                    controls
                    autoPlay
                    muted
                    playsInline
                    className="w-full max-h-60 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-black object-cover"
                  />
                ) : (
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-4 flex items-center justify-between gap-3 text-white">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center shrink-0">
                        <Play className="h-4 w-4 text-violet-300" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">
                          {t('Sponsor Video Feature', 'স্পন্সর ভিডিও স্পটলাইট')}
                        </p>
                        <p className="text-[11px] text-zinc-400 truncate">
                          {spotlightAd.video_url}
                        </p>
                      </div>
                    </div>
                    <a
                      href={spotlightAd.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => void recordSponsorClick(spotlightAd.id)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {t('Watch Video', 'ভিডিও দেখুন')}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )
              ) : null}

              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                {spotlightAd.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={spotlightAd.cta_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => void recordSponsorClick(spotlightAd.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-4 py-2 text-xs font-semibold hover:opacity-90"
                >
                  <span>{spotlightAd.cta_label || t('Visit Sponsor', 'স্পন্সর দেখুন')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : hasValidAdsense ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3 min-h-[220px] flex flex-col justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  {t('Google AdSense Interstitial Slot', 'Google AdSense ইন্টারস্টিশিয়াল স্লট')}
                </span>
                <ins
                  ref={insRef}
                  key={`${adsenseClient}:${interstitialSlot}`}
                  className="adsbygoogle block min-h-[160px] w-full overflow-hidden rounded-lg"
                  data-ad-client={adsenseClient}
                  data-ad-slot={interstitialSlot}
                  data-ad-format="auto"
                  data-full-width-responsive="true"
                />
                <p className="text-[11px] text-zinc-500">
                  {t(
                    'Note: Live AdSense creatives render only after domain approval in Google AdSense.',
                    'দ্রষ্টব্য: আপনার ডোমেইন Google AdSense-এ অনুমোদিত হলেই এখানে লাইভ বিজ্ঞাপন প্রদর্শিত হবে।'
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                {t('HSC Focus & Sponsor Break', 'HSC ফোকাস ও স্পন্সর বিরতি')}
              </p>
              <p className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                {t(
                  'Configure a Paid Sponsor Video or AdSense Interstitial Slot in Earn Studio.',
                  'আর্ন স্টুডিও থেকে পেইড স্পন্সর ভিডিও বা AdSense ইন্টারস্টিশিয়াল স্লট যুক্ত করুন।'
                )}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t(
                  'Once this 10-second break completes, your reward unlocks automatically—even while testing.',
                  'এই ১০ সেকেন্ডের বিরতি শেষ হলেই আপনার পুরস্কার স্বয়ংক্রিয়ভাবে আনলক হবে।'
                )}
              </p>
            </div>
          )}

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <span className="text-[11px] text-zinc-500 inline-flex items-center gap-1.5">
              <Timer className="h-3.5 w-3.5 text-amber-500" />
              {secondsLeft > 0
                ? t(
                    `Reward unlocks in ${secondsLeft}s`,
                    `${secondsLeft} সেকেন্ড পর আনলক হবে`
                  )
                : t('Spotlight break completed', 'স্পটলাইট বিরতি সম্পন্ন হয়েছে')}
            </span>

            <div className="flex items-center gap-2">
              {onRewardEarned && (
                <button
                  type="button"
                  disabled={secondsLeft > 0 || claiming || claimed}
                  onClick={() => void handleClaim()}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                    claimed
                      ? 'bg-emerald-600 text-white'
                      : secondsLeft > 0
                        ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed'
                        : 'bg-violet-600 hover:bg-violet-700 text-white'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {claimed
                    ? t('Unlocked!', 'আনলক হয়েছে!')
                    : claiming
                      ? t('Activating...', 'চালু হচ্ছে...')
                      : t(rewardLabelEn, rewardLabelBn)}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                {t('Close', 'বন্ধ করুন')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
