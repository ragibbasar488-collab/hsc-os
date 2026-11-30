import { AlertTriangle, Play, RotateCcw, Zap } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type Phase = 'TITLE_MENU' | 'WAITING' | 'READY' | 'TOO_EARLY' | 'ROUND_RESULT' | 'GAME_OVER';

interface ReactionDashGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

const TOTAL_ROUNDS = 5;

export function ReactionDashGame({
  muted,
  personalBest,
  lang = 'en',
  onFinishScore,
}: ReactionDashGameProps) {
  const t = (en: string, bn: string) => tLabel(lang, en, bn);
  const [phase, setPhase] = useState<Phase>('TITLE_MENU');
  const [times, setTimes] = useState<number[]>([]);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [finalPoints, setFinalPoints] = useState(0);

  const readyAtRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const scheduleNextRound = useCallback(() => {
    clearTimer();
    setPhase('WAITING');
    const delayMs = 1100 + Math.floor(Math.random() * 2100);
    timerRef.current = window.setTimeout(() => {
      readyAtRef.current = performance.now();
      setPhase('READY');
      gameAudio.signal(muted);
    }, delayMs);
  }, [muted]);

  const startNewRun = () => {
    setTimes([]);
    setLastMs(null);
    setFinalPoints(0);
    scheduleNextRound();
  };

  const handlePadTap = () => {
    if (phase === 'TITLE_MENU' || phase === 'GAME_OVER') {
      startNewRun();
      return;
    }
    if (phase === 'WAITING') {
      clearTimer();
      gameAudio.gameOver(muted);
      setPhase('TOO_EARLY');
      return;
    }
    if (phase === 'TOO_EARLY' || phase === 'ROUND_RESULT') {
      scheduleNextRound();
      return;
    }
    if (phase === 'READY') {
      const ms = Math.max(80, Math.round(performance.now() - readyAtRef.current));
      gameAudio.pop(muted);
      const nextTimes = [...times, ms];
      setTimes(nextTimes);
      setLastMs(ms);

      if (nextTimes.length >= TOTAL_ROUNDS) {
        const avgMs = Math.round(nextTimes.reduce((a, b) => a + b, 0) / nextTimes.length);
        const pts = Math.max(50, 1000 - avgMs);
        setFinalPoints(pts);
        setPhase('GAME_OVER');
        gameAudio.win(muted);
        onFinishScore(pts, `${avgMs} ms avg`);
      } else {
        setPhase('ROUND_RESULT');
      }
    }
  };

  const avgMs =
    times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3">
        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Round', 'রাউন্ড')} </span>
            <span className="font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {Math.min(TOTAL_ROUNDS, times.length + (phase === 'GAME_OVER' ? 0 : 1))}/{TOTAL_ROUNDS}
            </span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Average', 'গড়')} </span>
            <span className="font-mono font-bold tabular-nums">{avgMs !== null ? `${avgMs} ms` : '—'}</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Your Best', 'আপনার সেরা')} </span>
            <span className="font-mono font-bold tabular-nums">{Math.max(personalBest, finalPoints)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={startNewRun}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t('Reset', 'রিসেট')}
        </button>
      </div>

      {/* Main Reflex Pad */}
      <button
        type="button"
        onClick={handlePadTap}
        className={`w-full min-h-[300px] sm:min-h-[340px] rounded-2xl border p-6 flex flex-col items-center justify-center text-center transition-colors select-none ${
          phase === 'READY'
            ? 'border-violet-400 bg-violet-600 text-white'
            : phase === 'TOO_EARLY'
              ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300'
              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-zinc-950 dark:text-zinc-50 hover:border-violet-500/60'
        }`}
      >
        {phase === 'TITLE_MENU' && (
          <div className="space-y-3 max-w-xs">
            <Zap className="h-9 w-9 text-violet-500 mx-auto" />
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {t('Reflex Dash', 'রিফ্লেক্স ড্যাশ')}
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t(
                'Test your reaction speed across 5 rounds. Wait for the violet signal, then tap immediately.',
                '৫ রাউন্ডে আপনার রিঅ্যাকশন গতি পরীক্ষা করুন। বেগুনি সংকেত দেখামাত্র দ্রুত ট্যাপ করুন।'
              )}
            </p>
            <span className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white">
              <Play className="h-4 w-4" />
              {t('Start 5-Round Test', '৫ রাউন্ড শুরু করুন')}
            </span>
          </div>
        )}

        {phase === 'WAITING' && (
          <div className="space-y-2">
            <p className="font-display text-2xl font-bold tracking-tight">
              {t('Hold Steady...', 'অপেক্ষা করুন...')}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('Tap as soon as the signal turns violet.', 'সংকেত বেগুনি হওয়ার সাথে সাথে ট্যাপ করুন।')}
            </p>
          </div>
        )}

        {phase === 'READY' && (
          <div className="space-y-2">
            <Zap className="h-10 w-10 mx-auto" />
            <p className="font-display text-3xl font-extrabold tracking-tight">
              {t('TAP NOW', 'এখনই ট্যাপ করুন')}
            </p>
          </div>
        )}

        {phase === 'TOO_EARLY' && (
          <div className="space-y-2">
            <AlertTriangle className="h-8 w-8 mx-auto" />
            <p className="font-display text-xl font-bold">{t('Too Early', 'খুব তাড়াতাড়ি!')}</p>
            <p className="text-xs">{t('Tap anywhere here to retry this round.', 'আবার চেষ্টা করতে এখানে ট্যাপ করুন।')}</p>
          </div>
        )}

        {phase === 'ROUND_RESULT' && (
          <div className="space-y-2">
            <p className="font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {lastMs} ms
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t(
                `Round ${times.length} of ${TOTAL_ROUNDS} recorded · Tap for next round`,
                `${TOTAL_ROUNDS} এর মধ্যে ${times.length} রাউন্ড সম্পন্ন · পরের রাউন্ডের জন্য ট্যাপ করুন`
              )}
            </p>
          </div>
        )}

        {phase === 'GAME_OVER' && (
          <div className="space-y-3 max-w-xs">
            <p className="font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {avgMs} ms avg
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {t('Round Score:', 'রাউন্ড স্কোর:')}{' '}
              <strong className="font-mono tabular-nums">{finalPoints} pts</strong>
            </p>
            <span className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white">
              <Play className="h-4 w-4" />
              {t('Play Again', 'আবার খেলুন')}
            </span>
          </div>
        )}
      </button>

      {times.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-500 font-mono tabular-nums">
          {times.map((tm, idx) => (
            <span key={idx}>
              R{idx + 1}: {tm}ms
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
