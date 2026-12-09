import { useEffect, useState } from 'react';
import type { AdPlacement, MonetizationSettings, SponsorAd } from '../types';
import { isNativeCapacitor, resolveApiUrl } from './runtimeOrigin';

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { pauseAdRequests?: number };
  }
}

const autoAdsInitializedForClient = new Set<string>();

const PLACEMENT_OFFSET: Record<AdPlacement, number> = {
  feed: 0,
  rail: 1,
  games: 2,
  formulas: 3,
  interstitial: 4,
};

export function isValidAdsenseClient(clientId: string): boolean {
  return /^ca-pub-\d{10,20}$/.test((clientId || '').trim());
}

export function isValidAdsenseSlot(slotId: string): boolean {
  return /^\d{6,20}$/.test((slotId || '').trim());
}

export function resolveAdSenseSlotForPlacement(
  settings: MonetizationSettings,
  placement: AdPlacement
): string {
  if (placement === 'rail') {
    return (settings.adsense_slot_rail || settings.adsense_slot_feed).trim();
  }
  if (placement === 'interstitial') {
    return (settings.adsense_slot_interstitial || settings.adsense_slot_feed).trim();
  }
  return settings.adsense_slot_feed.trim();
}

export function isRemoteSyncedAd(ad: Pick<SponsorAd, 'id'> | null | undefined): boolean {
  return Boolean(ad?.id?.startsWith('remote_'));
}

export function isAdSenseEligibleRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  if (isNativeCapacitor()) return false;
  try {
    if (window.self !== window.top) return false;
  } catch {
    return false;
  }
  const host = (window.location.hostname || '').toLowerCase();
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '[::1]') {
    return false;
  }
  if (
    host.endsWith('.run.app') ||
    host.endsWith('.web.app') ||
    host.endsWith('.firebaseapp.com')
  ) {
    return false;
  }
  return true;
}

export function ensureAdSenseScript(adsenseClient: string): void {
  const clean = adsenseClient.trim();
  if (!isValidAdsenseClient(clean) || typeof document === 'undefined') return;
  if (!isAdSenseEligibleRuntime()) return;
  const expectedSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    clean
  )}`;
  const existing = document.querySelector<HTMLScriptElement>('script[data-hsc-adsense="1"]');
  if (existing) {
    if (existing.src !== expectedSrc) {
      existing.src = expectedSrc;
    }
    return;
  }
  const script = document.createElement('script');
  script.async = true;
  script.src = expectedSrc;
  script.crossOrigin = 'anonymous';
  const activeNonce =
    document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce ||
    document.querySelector<HTMLScriptElement>('script[nonce]')?.getAttribute('nonce') ||
    '';
  if (activeNonce) {
    script.setAttribute('nonce', activeNonce);
  }
  script.setAttribute('data-hsc-adsense', '1');
  document.head.appendChild(script);
}

export function syncAdSenseEngine(options: {
  isReady: boolean;
  isPro: boolean;
  settings: MonetizationSettings;
}): void {
  const { isReady, isPro, settings } = options;
  const suppressAds = !isReady || isPro || !settings.ads_enabled || !isAdSenseEligibleRuntime();
  const adsenseClient = settings.adsense_client_id.trim();

  try {
    const q = (window.adsbygoogle = window.adsbygoogle || []);
    q.pauseAdRequests = suppressAds ? 1 : 0;

    if (
      !suppressAds &&
      settings.auto_sync_enabled &&
      settings.adsense_auto_ads &&
      isValidAdsenseClient(adsenseClient)
    ) {
      ensureAdSenseScript(adsenseClient);
      if (!autoAdsInitializedForClient.has(adsenseClient)) {
        autoAdsInitializedForClient.add(adsenseClient);
        q.push({
          google_ad_client: adsenseClient,
          enable_page_level_ads: true,
        });
      }
    }
  } catch {
    // Ignore when blocked by privacy extensions or offline
  }
}

export function getEligibleSponsorPool(
  ads: SponsorAd[],
  placement: AdPlacement
): SponsorAd[] {
  const active = ads.filter((a) => a.active);
  if (active.length === 0) return [];

  const exactPool =
    placement === 'interstitial'
      ? active.filter((a) => a.placement === 'interstitial' || a.category === 'Video Spotlight')
      : active.filter((a) => a.placement === placement);

  const fallbackPool =
    placement === 'interstitial'
      ? active
      : active.filter((a) => a.placement !== 'interstitial');

  const base = exactPool.length > 0 ? exactPool : fallbackPool.length > 0 ? fallbackPool : active;
  if (base.length <= 1) return base;

  const offset = (PLACEMENT_OFFSET[placement] || 0) % base.length;
  return [...base.slice(offset), ...base.slice(0, offset)];
}

export function pickSyncedSponsorAd(
  ads: SponsorAd[],
  placement: AdPlacement,
  rotationTick: number
): SponsorAd | null {
  const pool = getEligibleSponsorPool(ads, placement);
  if (pool.length === 0) return null;
  const idx = Math.abs(rotationTick) % pool.length;
  return pool[idx] || pool[0];
}

export function useAutoRotationTick(
  enabled: boolean,
  intervalSeconds: number,
  activeAdCount: number
): number {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!enabled || activeAdCount <= 1) return;
    const clampedMs = Math.max(10, Math.min(300, Math.round(intervalSeconds || 10))) * 1000;
    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, clampedMs);
    return () => window.clearInterval(id);
  }, [enabled, intervalSeconds, activeAdCount]);

  return tick;
}

export async function fetchRemoteSyncedAds(options?: {
  testUrl?: string;
  refresh?: boolean;
}): Promise<{ ads: SponsorAd[]; syncedAt: string; sourceHost: string }> {
  const { firebaseAuth } = await import('./firebase');
  const token = await firebaseAuth.currentUser?.getIdToken().catch(() => null);
  if (!token) {
    return { ads: [], syncedAt: '', sourceHost: '' };
  }
  const params = new URLSearchParams();
  if (options?.testUrl?.trim()) {
    params.set('url', options.testUrl.trim());
  }
  if (options?.refresh) {
    params.set('refresh', '1');
  }
  const qs = params.toString();
  const resp = await fetch(resolveApiUrl(`/api/ads/remote-feed${qs ? `?${qs}` : ''}`), {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = (await resp.json().catch(() => ({}))) as {
    ads?: SponsorAd[];
    syncedAt?: string;
    sourceHost?: string;
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(data.error || 'Could not sync remote ad feed.');
  }
  return {
    ads: Array.isArray(data.ads) ? data.ads : [],
    syncedAt: String(data.syncedAt || ''),
    sourceHost: String(data.sourceHost || ''),
  };
}
