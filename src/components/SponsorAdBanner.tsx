import { Crown, ExternalLink, Megaphone, Play, Sparkles, Tag } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { recordSponsorClick, recordSponsorImpression } from '../lib/store';
import type { AdPlacement, MonetizationSettings, SponsorAd } from '../types';

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { pauseAdRequests?: number };
  }
}

const recordedSessionImpressions = new Set<string>();

interface SponsorAdBannerProps {
  placement: AdPlacement;
  settings: MonetizationSettings;
  ads: SponsorAd[];
  isPro: boolean;
  appLang: AppLanguage;
  onOpenMonetize: () => void;
  onWatchSpotlight?: (ad: SponsorAd) => void;
  compact?: boolean;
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
}: SponsorAdBannerProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedSlotKeyRef = useRef<string>('');

  const adsenseClient = settings.adsense_client_id.trim();
  const adsenseSlot =
    placement === 'rail'
      ? settings.adsense_slot_rail.trim()
      : placement === 'interstitial'
        ? (settings.adsense_slot_interstitial || settings.adsense_slot_feed).trim()
        : settings.adsense_slot_feed.trim();
  const hasValidAdsense =
    /^ca-pub-\d{10,20}$/.test(adsenseClient) && /^\d{6,20}$/.test(adsenseSlot);

  const { exactSponsor, fallbackSponsor } = useMemo(() => {
    const active = ads.filter((a) => a.active);
    const exact = active.find((a) => a.placement === placement) || null;
    const inlineFallback = active.find((a) => a.placement !== 'interstitial') || active[0] || null;
    return { exactSponsor: exact, fallbackSponsor: inlineFallback };
  }, [ads, placement]);

  // Prioritize exact-placement Sponsor first; otherwise if valid AdSense slot is configured,
  // render live Google AdSense banner instead of letting another placement's sponsor override it.
  const activeAd = exactSponsor || (hasValidAdsense ? null : fallbackSponsor);
  const shouldRenderAdsense = settings.ads_enabled && !isPro && !activeAd && hasValidAdsense;

  useEffect(() => {
    if (!settings.ads_enabled || isPro || !activeAd) return;
    const key = `${placement}:${activeAd.id}`;
    if (recordedSessionImpressions.has(key)) return;
    recordedSessionImpressions.add(key);
    void recordSponsorImpression(activeAd.id);
  }, [settings.ads_enabled, isPro, activeAd, placement]);

  useEffect(() => {
    if (!shouldRenderAdsense) return;
    const scriptKey = `${adsenseClient}:${adsenseSlot}:${placement}`;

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
    if (!insEl || insEl.dataset.adsbygoogleStatus || pushedSlotKeyRef.current === scriptKey) {
      return;
    }

    try {
      const q = (window.adsbygoogle = window.adsbygoogle || []);
      q.pauseAdRequests = 0;
      q.push({});
      pushedSlotKeyRef.current = scriptKey;
    } catch {
      // AdSense script still loading or blocked by browser extension
    }
  }, [shouldRenderAdsense, adsenseClient, adsenseSlot, placement]);

  // Strictly hide all ads for Pro pass holders or when global ads are disabled
  if (!settings.ads_enabled || isPro) {
    return null;
  }

  if (activeAd) {
    const categoryLabel =
      activeAd.category === 'Affiliate'
        ? t('Affiliate', 'অ্যাফিলিয়েট')
        : activeAd.category === 'Course'
          ? t('Course', 'কোর্স')
          : activeAd.category === 'Video Spotlight'
            ? t('Video Spotlight', 'ভিডিও স্পটলাইট')
            : t('Sponsored', 'স্পন্সরড');

    return (
      <div
        className={`rounded-2xl border border-amber-200/80 dark:border-amber-800/40 bg-gradient-to-br from-amber-50/80 via-white to-violet-50/60 dark:from-amber-950/20 dark:via-zinc-950 dark:to-violet-950/20 ${
          compact ? 'p-3.5' : 'p-4'
        } space-y-2.5`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <Megaphone className="h-3 w-3" />
              {categoryLabel}
            </span>
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 truncate">
              {activeAd.sponsor_name}
            </span>
          </div>
          {activeAd.price_badge && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
              <Tag className="h-3 w-3" />
              {activeAd.price_badge}
            </span>
          )}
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
              onClick={() => void recordSponsorClick(activeAd.id)}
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
          <button
            type="button"
            onClick={onOpenMonetize}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
          >
            <Crown className="h-3 w-3 text-amber-500" />
            {t('Go Ad-Free', 'বিজ্ঞাপন বন্ধ করুন')}
          </button>
        </div>
      </div>
    );
  }

  if (shouldRenderAdsense) {
    return (
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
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
        <ins
          ref={insRef}
          key={`${adsenseClient}:${adsenseSlot}:${placement}`}
          className="adsbygoogle block min-h-[90px] w-full overflow-hidden rounded-xl"
          data-ad-client={adsenseClient}
          data-ad-slot={adsenseSlot}
          data-ad-format={placement === 'rail' ? 'vertical' : 'auto'}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-900/30 ${
        compact ? 'p-3.5' : 'p-4'
      } flex flex-wrap items-center justify-between gap-3`}
    >
      <div className="min-w-0 space-y-0.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          {t('HSC Pro & AdSense Slot', 'HSC প্রো ও AdSense স্লট')}
        </p>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          {t(
            'Go Ad-Free with a 24h Reward Pass or configure AdSense & Sponsors in Earn Studio.',
            '২৪ ঘণ্টার ফ্রি প্রো পাস নিন অথবা আর্ন স্টুডিও থেকে AdSense ও স্পন্সর বিজ্ঞাপন যুক্ত করুন।'
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenMonetize}
        className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity"
      >
        <Crown className="h-3.5 w-3.5 text-amber-400 dark:text-amber-600" />
        {t('HSC Pro & Earn', 'HSC প্রো ও আয়')}
      </button>
    </div>
  );
}
