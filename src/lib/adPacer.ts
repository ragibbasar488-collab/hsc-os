import { useEffect, useRef } from 'react';

export interface ActivityAdPacerOptions {
  enabled: boolean;
  hasEligibleAd: boolean;
  activeTab: string;
  eligibleTabs: ReadonlySet<string>;
  /** Minimum calm idle duration (ms) after interaction before showing an interstitial */
  calmDelayMs?: number;
  /** Minimum cooldown (ms) between interstitial prompts */
  cooldownMs?: number;
  onShowInterstitial: () => void;
}

const HIGH_INTENSITY_WINDOW_MS = 12_000;
const HIGH_INTENSITY_EVENT_LIMIT = 6;
const DEFAULT_CALM_DELAY_MS = 2_500;
const DEFAULT_COOLDOWN_MS = 180_000;
const SESSION_KEY = 'hsc_os_last_interstitial_at';

function isUserTypingInInput(): boolean {
  if (typeof document === 'undefined') return false;
  const el = document.activeElement as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (el.isContentEditable) return true;
  return false;
}

function canPassCooldown(cooldownMs: number): boolean {
  try {
    const lastShown = Number(window.sessionStorage.getItem(SESSION_KEY) || '0');
    return Date.now() - lastShown >= cooldownMs;
  } catch {
    return true;
  }
}

function markInterstitialShown(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, String(Date.now()));
  } catch {
    // Ignore storage quota / restriction errors
  }
}

/**
 * Activity-intensity ad-pacing engine:
 * - Observes pointer clicks, keystrokes, typing focus, and scrolling bursts.
 * - Accumulates navigation transition interest across eligible study tabs.
 * - Instead of interrupting mid-scroll, mid-typing, or rapid interaction bursts,
 *   waits for a natural content break (calm idle period >= calmDelayMs and no focused form input).
 */
export function useActivityAdPacer({
  enabled,
  hasEligibleAd,
  activeTab,
  eligibleTabs,
  calmDelayMs = DEFAULT_CALM_DELAY_MS,
  cooldownMs = DEFAULT_COOLDOWN_MS,
  onShowInterstitial,
}: ActivityAdPacerOptions): void {
  const prevTabRef = useRef<string>(activeTab);
  const transitionScoreRef = useRef(0);
  const pendingBreakRef = useRef(false);
  const lastInteractionAtRef = useRef<number>(Date.now());
  const eventTimestampsRef = useRef<number[]>([]);
  const settleTimerRef = useRef<number | null>(null);
  const onShowRef = useRef(onShowInterstitial);
  onShowRef.current = onShowInterstitial;

  const activeTabRef = useRef(activeTab);
  activeTabRef.current = activeTab;
  const enabledRef = useRef(enabled && hasEligibleAd);
  enabledRef.current = enabled && hasEligibleAd;

  const scheduleEvaluation = useRef<() => void>(() => {});

  useEffect(() => {
    const clearSettleTimer = () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };

    const tryDispatch = () => {
      clearSettleTimer();
      if (!enabledRef.current || !pendingBreakRef.current) return;
      if (!eligibleTabs.has(activeTabRef.current)) return;

      const now = Date.now();
      eventTimestampsRef.current = eventTimestampsRef.current.filter(
        (ts) => now - ts <= HIGH_INTENSITY_WINDOW_MS
      );

      const quietDuration = now - lastInteractionAtRef.current;
      const highBurst = eventTimestampsRef.current.length >= HIGH_INTENSITY_EVENT_LIMIT;
      const typing = isUserTypingInInput();

      // Defer if user is typing, experiencing a high interaction burst, or hasn't reached calm break
      if (typing || highBurst || quietDuration < calmDelayMs) {
        const waitMs = Math.max(
          900,
          calmDelayMs - quietDuration + (highBurst ? 1400 : 0) + (typing ? 2000 : 0)
        );
        settleTimerRef.current = window.setTimeout(tryDispatch, waitMs);
        return;
      }

      if (!canPassCooldown(cooldownMs)) {
        pendingBreakRef.current = false;
        transitionScoreRef.current = 0;
        return;
      }

      pendingBreakRef.current = false;
      transitionScoreRef.current = 0;
      markInterstitialShown();
      onShowRef.current();
    };

    scheduleEvaluation.current = () => {
      clearSettleTimer();
      if (!enabledRef.current || !pendingBreakRef.current) return;
      const sinceLast = Date.now() - lastInteractionAtRef.current;
      const initialWait = sinceLast >= calmDelayMs && !isUserTypingInInput() ? 700 : calmDelayMs;
      settleTimerRef.current = window.setTimeout(tryDispatch, initialWait);
    };

    const recordActivity = (weight = 1) => {
      const now = Date.now();
      lastInteractionAtRef.current = now;
      const next = eventTimestampsRef.current.filter((ts) => now - ts <= HIGH_INTENSITY_WINDOW_MS);
      for (let i = 0; i < weight; i += 1) {
        next.push(now);
      }
      eventTimestampsRef.current = next.slice(-24);

      if (pendingBreakRef.current) {
        scheduleEvaluation.current();
      }
    };

    const onPointerOrKey = () => recordActivity(1);
    let lastScrollTick = 0;
    const onScroll = () => {
      const now = Date.now();
      if (now - lastScrollTick < 650) return;
      lastScrollTick = now;
      recordActivity(1);
    };

    window.addEventListener('pointerdown', onPointerOrKey, { passive: true });
    window.addEventListener('keydown', onPointerOrKey, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });

    return () => {
      clearSettleTimer();
      window.removeEventListener('pointerdown', onPointerOrKey);
      window.removeEventListener('keydown', onPointerOrKey);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [calmDelayMs, cooldownMs, eligibleTabs]);

  useEffect(() => {
    if (prevTabRef.current === activeTab) return;
    prevTabRef.current = activeTab;

    if (!enabled || !hasEligibleAd) {
      pendingBreakRef.current = false;
      return;
    }

    if (!eligibleTabs.has(activeTab)) {
      return;
    }

    if (!canPassCooldown(cooldownMs)) {
      return;
    }

    transitionScoreRef.current += 1;
    if (transitionScoreRef.current < 3) {
      return;
    }

    pendingBreakRef.current = true;
    scheduleEvaluation.current();
  }, [activeTab, enabled, hasEligibleAd, eligibleTabs, cooldownMs]);
}
