import { Eye, Heart, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type Phase = 'TITLE' | 'MEMORIZE' | 'RECALL' | 'WON_ROUND' | 'GAME_OVER';

interface PatternMatrixGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

function pickRandomTargets(totalCells: number, count: number): number[] {
  const indices = Array.from({ length: totalCells }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, count);
}

export function PatternMatrixGame({
  muted,
  personalBest,
  lang = 'en',
  onFinishScore,
}: PatternMatrixGameProps) {
  const isBn = lang === 'bn';
  const t = (en: string, bn: string) => tLabel(lang, en, bn);

  const [phase, setPhase] = useState<Phase>('TITLE');
  const [round, setRound] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [targets, setTargets] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [wrongTile, setWrongTile] = useState<number | null>(null);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const memorizeTimerRef = useRef<number | null>(null);
  const nextTimerRef = useRef<number | null>(null);

  const gridSize = round >= 7 ? 5 : round >= 3 ? 4 : 3;
  const totalCells = gridSize * gridSize;
  const targetCount = Math.min(totalCells - 2, 2 + round);

  const clearTimers = () => {
    if (memorizeTimerRef.current) window.clearTimeout(memorizeTimerRef.current);
    if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
  };

  useEffect(() => () => clearTimers(), []);

  const launchRound = useCallback((nextRound: number) => {
    clearTimers();
    const g = nextRound >= 7 ? 5 : nextRound >= 3 ? 4 : 3;
    const count = Math.min(g * g - 2, 2 + nextRound);
    const chosen = pickRandomTargets(g * g, count);

    setRound(nextRound);
    setTargets(chosen);
    setFound([]);
    setWrongTile(null);
    setPhase('MEMORIZE');

    const previewMs = Math.max(850, 1450 - nextRound * 50);
    memorizeTimerRef.current = window.setTimeout(() => {
      setPhase('RECALL');
      gameAudio.slide(mutedRef.current);
    }, previewMs);
  }, []);

  const startGame = () => {
    setScore(0);
    setLives(3);
    gameAudio.signal(muted);
    launchRound(1);
  };

  const handleCellClick = (index: number) => {
    if (phase !== 'RECALL') return;
    if (found.includes(index)) return;

    if (targets.includes(index)) {
      const nextFound = [...found, index];
      setFound(nextFound);
      gameAudio.pop(mutedRef.current);

      if (nextFound.length === targets.length) {
        const roundBonus = 100 + round * 35 + lives * 20;
        const nextScore = score + roundBonus;
        setScore(nextScore);
        setPhase('WON_ROUND');
        gameAudio.match(mutedRef.current);
        nextTimerRef.current = window.setTimeout(() => {
          launchRound(round + 1);
        }, 700);
      }
    } else {
      const nextLives = lives - 1;
      setLives(nextLives);
      setWrongTile(index);
      gameAudio.gameOver(mutedRef.current);
      window.setTimeout(() => setWrongTile(null), 320);

      if (nextLives <= 0) {
        clearTimers();
        setPhase('GAME_OVER');
        if (score > 0) {
          onFinishScore(
            score,
            isBn ? `${score} পয়েন্ট · লেভেল ${round}` : `${score} pts · Level ${round}`
          );
        }
      }
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-zinc-500">{t('Level', 'লেভেল')}</span>
            <p className="font-mono text-base font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {round}
            </p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Score', 'স্কোর')}</span>
            <p className="font-mono text-base font-bold tabular-nums">{score}</p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Lives', 'লাইফ')}</span>
            <p className="inline-flex items-center gap-1 ml-1 align-middle">
              {Array.from({ length: 3 }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`h-4 w-4 ${
                    idx < lives ? 'text-rose-500 fill-rose-500' : 'text-zinc-300 dark:text-zinc-700'
                  }`}
                />
              ))}
            </p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Best', 'সেরা')}</span>
            <p className="font-mono text-base font-bold tabular-nums">{personalBest}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t('New Matrix', 'নতুন গ্রিড')}</span>
        </button>
      </div>

      {phase === 'TITLE' && (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
            <Eye className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-display text-base font-bold">
              {t('Pattern Matrix Recall', 'প্যাটার্ন ম্যাট্রিক্স মেমোরি')}
            </h4>
            <p className="text-xs text-zinc-500 mt-1 max-w-md mx-auto leading-relaxed">
              {t(
                'Memorize the glowing tiles within 1.4 seconds, then tap every matching cell from memory! Boosts visual working memory for diagrams and formulas.',
                '১.৪ সেকেন্ডে জ্বলন্ত ঘরগুলো মনে রাখুন এবং পরবর্তীতে স্মৃতি থেকে ঠিক ঘরগুলোতে ট্যাপ করুন!'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
          >
            <Play className="h-4 w-4" />
            <span>{t('Start Matrix', 'খেলা শুরু করুন')}</span>
          </button>
        </div>
      )}

      {(phase === 'MEMORIZE' || phase === 'RECALL' || phase === 'WON_ROUND') && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs px-1">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              {phase === 'MEMORIZE'
                ? t('Memorize glowing squares...', 'জ্বলন্ত ঘরগুলো মনে রাখুন...')
                : phase === 'WON_ROUND'
                  ? t('Perfect! Advancing level...', 'দারুণ! পরবর্তী লেভেল আসছে...')
                  : t(
                      `Recall ${targets.length - found.length} remaining tiles`,
                      `আরো ${targets.length - found.length}টি ঘর চিহ্নিত করুন`
                    )}
            </span>
            <span className="font-mono text-zinc-500 tabular-nums">
              {gridSize}×{gridSize} · {targetCount} {t('targets', 'টি')}
            </span>
          </div>

          <div
            className="grid gap-2 mx-auto max-w-xs sm:max-w-sm"
            style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const isTarget = targets.includes(idx);
              const isFound = found.includes(idx);
              const isWrong = wrongTile === idx;
              const lit = (phase === 'MEMORIZE' && isTarget) || isFound;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={phase !== 'RECALL'}
                  onClick={() => handleCellClick(idx)}
                  aria-label={`Cell ${idx + 1}`}
                  className={`aspect-square rounded-xl border transition-all duration-150 ${
                    lit
                      ? 'border-cyan-400 bg-cyan-500 shadow-sm scale-[0.98]'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/80'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 hover:border-violet-400'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}

      {phase === 'GAME_OVER' && (
        <div className="rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/25 p-6 text-center space-y-4">
          <h4 className="font-display text-lg font-bold">
            {t('Matrix Challenge Over', 'ম্যাট্রিক্স চ্যালেঞ্জ সমাপ্ত')}
          </h4>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {t(
              `Reached Level ${round} with ${score} total points.`,
              `লেভেল ${round} পর্যন্ত পৌঁছে মোট ${score} পয়েন্ট অর্জন করেছেন।`
            )}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t('Try Again', 'আবার খেলুন')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
