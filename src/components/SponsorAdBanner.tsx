import {
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  Megaphone,
  Play,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ensureAdSenseScript,
  getEligibleSponsorPool,
  isAdSenseEligibleRuntime,
  isRemoteSyncedAd,
  isValidAdsenseClient,
  isValidAdsenseSlot,
  resolveAdSenseSlotForPlacement,
} from '../lib/adSync';
import type { AppLanguage } from '../data/hscBanglaTranslations';
import type { AdPlacement, MonetizationSettings, SponsorAd } from '../types';

const tLabel = (lang: AppLanguage, en: string, bn: string): string => (lang === 'bn' ? bn : en);

const recordedSessionImpressions = new Set<string>();
const CAROUSEL_INTERVAL_MS = 10_000;

interface SponsorAdBannerProps {
  placement: AdPlacement;
  settings: MonetizationSettings;
  ads: SponsorAd[];
  isPro: boolean;
  appLang: AppLanguage;
  onOpenMonetize: () => void;
  onWatchSpotlight?: (ad: SponsorAd) => void;
  compact?: boolean;
  adsLoading?: boolean;
}

function AdContainerSkeleton({
  compact,
  placement,
  label,
}: {
  compact: boolean;
  placement: AdPlacement;
  label: string;
}) {
  const minHeightClass =
    placement === 'rail'
      ? 'min-h-[210px]'
      : compact
        ? 'min-h-[124px]'
        : 'min-h-[148px]';

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={`rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 ${
        compact ? 'p-3.5' : 'p-4'
      } ${minHeightClass} flex flex-col justify-between animate-pulse`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="h-5 w-20 rounded-md bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-3.5 w-28 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        </div>
        <div className="h-5 w-14 rounded-md bg-zinc-200 dark:bg-zinc-800" />
      </div>

      <div className="space-y-2 py-1">
        <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-3 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="h-8 w-28 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-20 rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
      </div>
    </div>
  );
}

export function SponsorAdBanner({
  placement,
  settings,
  ads,
  isPro,
  appLang,
  onOpenMonetize,
  onWatchSpotlight,
  compact = false,
  adsLoading = false,
}: SponsorAdBannerProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedSlotKeyRef = useRef<string>('');
  const [adsenseState, setAdsenseState] = useState<'idle' | 'loading' | 'filled' | 'unfilled'>('idle');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const adsenseClient = settings.adsense_client_id.trim();
  const adsenseSlot = resolveAdSenseSlotForPlacement(settings, placement);
  const hasValidAdsense =
    isAdSenseEligibleRuntime() &&
    isValidAdsenseClient(adsenseClient) &&
    isValidAdsenseSlot(adsenseSlot);

  const eligiblePool = useMemo(() => getEligibleSponsorPool(ads, placement), [ads, placement]);

  // Keep carouselIndex bounded when pool size changes
  const safeCarouselIndex = eligiblePool.length > 0 ? carouselIndex % eligiblePool.length : 0;

  // Automatic 10-second carousel rotation when multiple active sponsor ads are available
  useEffect(() => {
    if (!settings.ads_enabled || isPro || eligiblePool.length <= 1 || carouselPaused) return;
    const id = window.setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % eligiblePool.length);
    }, CAROUSEL_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [settings.ads_enabled, isPro, eligiblePool.length, carouselPaused]);

  const pickedSponsor = eligiblePool[safeCarouselIndex] ?? null;

  const exactMatchExists = useMemo(
    () =>
      ads.some(
        (a) =>
          a.active &&
          (placement === 'interstitial'
            ? a.placement === 'interstitial' || a.category === 'Video Spotlight'
            : a.placement === placement)
      ),
    [ads, placement]
  );

  // Automatic source arbitration:
  // - 'adsense_first': Try AdSense slot first when configured; auto-fallback to pickedSponsor if AdSense is unfilled.
  // - 'sponsors_first': Show active sponsor carousel first; fallback to AdSense if no active sponsor exists.
  // - 'auto': Exact-placement active sponsor wins first; otherwise try AdSense (and auto-fallback if unfilled).
  const tryAdsenseNow = useMemo(() => {
    if (!settings.ads_enabled || isPro || !hasValidAdsense) return false;
    if (adsenseState === 'unfilled' && settings.auto_sync_enabled) return false;
    if (settings.ad_source_mode === 'adsense_first') return true;
    if (settings.ad_source_mode === 'sponsors_first') return !pickedSponsor;
    return !exactMatchExists;
  }, [
    settings.ads_enabled,
    isPro,
    hasValidAdsense,
    adsenseState,
    settings.auto_sync_enabled,
    settings.ad_source_mode,
    pickedSponsor,
    exactMatchExists,
  ]);

  const activeAd = tryAdsenseNow ? null : pickedSponsor;
  const shouldRenderAdsense = settings.ads_enabled && !isPro && tryAdsenseNow;

  useEffect(() => {
    setAdsenseState('idle');
    pushedSlotKeyRef.current = '';
  }, [adsenseClient, adsenseSlot, placement, settings.ad_source_mode]);

  useEffect(() => {
    if (!settings.ads_enabled || isPro || !activeAd || isRemoteSyncedAd(activeAd)) return;
    const key = `${placement}:${activeAd.id}`;
    if (recordedSessionImpressions.has(key)) return;
    recordedSessionImpressions.add(key);
    void import('../lib/store').then((m) => m.recordSponsorImpression(activeAd.id));
  }, [settings.ads_enabled, isPro, activeAd, placement]);

  useEffect(() => {
    if (!shouldRenderAdsense) return;
    const scriptKey = `${adsenseClient}:${adsenseSlot}:${placement}`;

    ensureAdSenseScript(adsenseClient);

    const insEl = insRef.current;
    if (!insEl) return;

    const syncDomStatus = () => {
      const status = insEl.getAttribute('data-ad-status');
      if (status === 'filled') {
        setAdsenseState('filled');
      } else if (status === 'unfilled') {
        setAdsenseState('unfilled');
      }
    };

    const observer = new MutationObserver(syncDomStatus);
    observer.observe(insEl, { attributes: true, attributeFilter: ['data-ad-status'] });

    const attemptPush = (measuredWidth?: number) => {
      if (insEl.dataset.adsbygoogleStatus || pushedSlotKeyRef.current === scriptKey) {
        syncDomStatus();
        return true;
      }
      if (typeof measuredWidth === 'number' && measuredWidth < 200) {
        return false;
      }
      setAdsenseState('loading');
      try {
        const q = (window.adsbygoogle = window.adsbygoogle || []);
        q.pauseAdRequests = 0;
        q.push({});
        pushedSlotKeyRef.current = scriptKey;
      } catch {
        setAdsenseState('unfilled');
      }
      return true;
    };

    let resizeObserver: ResizeObserver | null = null;
    let rafId = 0;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect?.width ?? 0;
        if (attemptPush(w)) {
          resizeObserver?.disconnect();
        }
      });
      resizeObserver.observe(insEl);
    } else {
      rafId = window.requestAnimationFrame(() => {
        attemptPush(320);
      });
    }

    // Auto-fallback timer if AdSense does not fill on unapproved domains or ad-blocked clients
    const fallbackTimer = window.setTimeout(() => {
      const currentStatus = insEl.getAttribute('data-ad-status');
      if (currentStatus !== 'filled' && settings.auto_sync_enabled) {
        setAdsenseState('unfilled');
      }
    }, 6500);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [shouldRenderAdsense, adsenseClient, adsenseSlot, placement, settings.auto_sync_enabled]);

  // Strictly hide all ads for Pro pass holders or when global ads are disabled
  if (!settings.ads_enabled || isPro) {
    return null;
  }

  // Skeleton loading state during initial remote feed sync to prevent CLS
  if (adsLoading && !activeAd && !shouldRenderAdsense) {
    return (
      <AdContainerSkeleton
        compact={compact}
        placement={placement}
        label={t('Loading advertisement', 'বিজ্ঞাপন লোড হচ্ছে')}
      />
    );
  }

  const slotHeightClass =
    placement === 'rail'
      ? 'min-h-[210px]'
      : compact
        ? 'min-h-[124px]'
        : 'min-h-[148px]';

  if (activeAd) {
    const categoryLabel =
      activeAd.category === 'Affiliate'
        ? t('Affiliate', 'অ্যাফিলিয়েট')
        : activeAd.category === 'Course'
          ? t('Course', 'কোর্স')
          : activeAd.category === 'Video Spotlight'
            ? t('Video Spotlight', 'ভিডিও স্পটলাইট')
            : t('Sponsored', 'স্পন্সরড');

    const hasMultiple = eligiblePool.length > 1;

    return (
      <div
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocusCapture={() => setCarouselPaused(true)}
        onBlurCapture={() => setCarouselPaused(false)}
        className={`relative overflow-hidden rounded-2xl border border-amber-200/80 dark:border-amber-800/40 bg-gradient-to-br from-amber-50/80 via-white to-violet-50/60 dark:from-amber-950/20 dark:via-zinc-950 dark:to-violet-950/20 ${
          compact ? 'p-3.5' : 'p-4'
        } ${slotHeightClass} flex flex-col justify-between`}
      >
        <div
          key={activeAd.id}
          className="tab-reveal flex-1 flex flex-col justify-between space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Megaphone className="h-3 w-3" />
                {categoryLabel}
              </span>
              <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-300 truncate">
                {activeAd.sponsor_name}
              </span>
            </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {activeAd.price_badge && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Tag className="h-3 w-3" />
                    {activeAd.price_badge}
                  </span>
                )}
                {hasMultiple && (
                  <div className="inline-flex items-center gap-0.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-1 py-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselIndex((prev) => (prev - 1 + eligiblePool.length) % eligiblePool.length)
                      }
                      aria-label={t('Previous sponsor ad', 'পূর্ববর্তী বিজ্ঞাপন')}
                      className="p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                    <span className="px-1 font-mono text-[10px] font-semibold text-zinc-500 tabular-nums">
                      {safeCarouselIndex + 1}/{eligiblePool.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCarouselIndex((prev) => (prev + 1) % eligiblePool.length)}
                      aria-label={t('Next sponsor ad', 'পরবর্তী বিজ্ঞাপন')}
                      className="p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                {activeAd.title}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                {activeAd.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
              <div className="flex items-center gap-2">
                <a
                  href={activeAd.cta_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (!isRemoteSyncedAd(activeAd)) {
                      void import('../lib/store').then((m) => m.recordSponsorClick(activeAd.id));
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  <span>{activeAd.cta_label || t('View Offer', 'অফার দেখুন')}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                {onWatchSpotlight && (activeAd.video_url || activeAd.category === 'Video Spotlight') && (
                  <button
                    type="button"
                    onClick={() => onWatchSpotlight(activeAd)}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-700 px-2.5 py-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100/60 dark:hover:bg-amber-950/40"
                  >
                    <Play className="h-3 w-3" />
                    {t('Watch Break', 'ব্রেক দেখুন')}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {hasMultiple && (
                  <div className="flex items-center gap-1" aria-label={t('Sponsor carousel slide', 'স্পন্সর স্লাইড')}>
                    {eligiblePool.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCarouselIndex(idx)}
                        aria-label={`${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === safeCarouselIndex
                            ? 'w-4 bg-violet-600 dark:bg-violet-400'
                            : 'w-1.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400'
                        }`}
                      />
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={onOpenMonetize}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
                >
                  <Crown className="h-3 w-3 text-amber-500" />
                  {t('Go Ad-Free', 'বিজ্ঞাপন বন্ধ করুন')}
                </button>
              </div>
            </div>
        </div>
      </div>
    );
  }

  if (shouldRenderAdsense) {
    const showAdsenseSkeleton = adsenseState === 'idle' || adsenseState === 'loading';
    return (
      <div
        className={`relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 space-y-2 ${slotHeightClass}`}
      >
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
          <span>{t('Advertisement', 'বিজ্ঞাপন')}</span>
          <button
            type="button"
            onClick={onOpenMonetize}
            className="text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1"
          >
            <Crown className="h-3 w-3 text-amber-500" />
            {t('Remove Ads', 'বিজ্ঞাপন সরান')}
          </button>
        </div>

        <div className="relative min-h-[96px] w-full overflow-hidden rounded-xl">
          {showAdsenseSkeleton && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 flex flex-col justify-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 p-3 animate-pulse"
            >
              <div className="h-3.5 w-1/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-3 w-3/4 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
              <div className="h-3 w-1/2 rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
            </div>
          )}
          <ins
            ref={insRef}
            key={`${adsenseClient}:${adsenseSlot}:${placement}`}
            className="adsbygoogle block min-h-[96px] w-full overflow-hidden rounded-xl"
            data-ad-client={adsenseClient}
            data-ad-slot={adsenseSlot}
            data-ad-format={placement === 'rail' ? 'vertical' : 'auto'}
            data-full-width-responsive="true"
          />
        </div>
      </div>
    );
  }

  // If admin enabled auto_hide_unfilled and no external ad filled this slot, collapse gracefully
  if (settings.auto_hide_unfilled) {
    return null;
  }

  // Clean student-facing internal HSC Pro / Reward Pass promo when external slots are unfilled
  return (
    <div
      className={`rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 ${
        compact ? 'p-3.5' : 'p-4'
      } ${slotHeightClass} flex flex-wrap items-center justify-between gap-3`}
    >
      <div className="min-w-0 space-y-0.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          {t('HSC Pro & 24h Free Pass', 'HSC প্রো ও ২৪ ঘণ্টার ফ্রি পাস')}
        </p>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          {t(
            'Unlock AI Mock Tests, printable PDF Packs, and an ad-free workspace.',
            'AI মক টেস্ট, PDF নোটস প্যাক ও বিজ্ঞাপন-মুক্ত স্টাডি স্পেস আনলক করুন।'
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenMonetize}
        className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
      >
        <Crown className="h-3.5 w-3.5 text-amber-400 dark:text-amber-600" />
        {t('Unlock HSC Pro', 'HSC প্রো খুলুন')}
      </button>
    </div>
  );
}
