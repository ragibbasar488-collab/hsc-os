import { Calculator, Flame, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface MathPuzzle {
  prompt: string;
  tag: string;
  options: string[];
  answerIndex: number;
}

function generateEquationPuzzle(level: number): MathPuzzle {
  const mode = Math.floor(Math.random() * 4);
  let prompt = '';
  let tag = 'Algebra';
  let correctVal = 0;

  if (mode === 0) {
    // Linear algebra: ax + b = c -> solve x
    tag = 'Algebra';
    const a = 2 + Math.floor(Math.random() * (3 + Math.min(4, level)));
    const x = 2 + Math.floor(Math.random() * 14);
    const b = 1 + Math.floor(Math.random() * 20);
    const c = a * x + b;
    prompt = `${a}x + ${b} = ${c}   →   x = ?`;
    correctVal = x;
  } else if (mode === 1) {
    // Fast multiplication / mental math
    tag = 'Mental Math';
    const x = 11 + Math.floor(Math.random() * 16);
    const y = 4 + Math.floor(Math.random() * 9);
    const z = 3 + Math.floor(Math.random() * 15);
    prompt = `(${x} × ${y}) − ${z} = ?`;
    correctVal = x * y - z;
  } else if (mode === 2) {
    // ICT Binary to Decimal
    tag = 'ICT Binary';
    const val = 5 + Math.floor(Math.random() * 27); // 5..31
    prompt = `(${val.toString(2)})₂ = (?)₁₀`;
    correctVal = val;
  } else {
    // Logarithm / Exponent
    tag = 'Exponent & Log';
    const base = Math.random() < 0.5 ? 2 : 3;
    const exp = 2 + Math.floor(Math.random() * (base === 2 ? 5 : 3));
    const power = Math.pow(base, exp);
    prompt = `log_${base}(${power}) = ?`;
    correctVal = exp;
  }

  const distractors = new Set<number>([correctVal]);
  while (distractors.size < 4) {
    const delta = (Math.floor(Math.random() * 7) - 3) || 2;
    const candidate = Math.max(0, correctVal + delta);
    distractors.add(candidate);
  }
  const optionsNum = Array.from(distractors);
  for (let i = optionsNum.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [optionsNum[i], optionsNum[j]] = [optionsNum[j], optionsNum[i]];
  }

  return {
    prompt,
    tag,
    options: optionsNum.map((n) => String(n)),
    answerIndex: optionsNum.indexOf(correctVal),
  };
}

interface EquationDuelGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

const ROUND_SECONDS = 60;

export function EquationDuelGame({
  muted,
  personalBest,
  lang = 'en',
  onFinishScore,
}: EquationDuelGameProps) {
  const isBn = lang === 'bn';
  const t = (en: string, bn: string) => tLabel(lang, en, bn);

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [puzzle, setPuzzle] = useState<MathPuzzle>(() => generateEquationPuzzle(1));
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [solved, setSolved] = useState(0);
  const [flash, setFlash] = useState<'ok' | 'bad' | null>(null);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const scoreRef = useRef(0);
  const solvedRef = useRef(0);

  const endRound = useCallback(() => {
    setGameState('GAME_OVER');
    const finalScore = scoreRef.current;
    if (finalScore > 0) {
      gameAudio.win(mutedRef.current);
      onFinishScore(
        finalScore,
        isBn ? `${finalScore} পয়েন্ট · ${solvedRef.current} সমাধান` : `${finalScore} pts · ${solvedRef.current} solved`
      );
    } else {
      gameAudio.gameOver(mutedRef.current);
    }
  }, [isBn, onFinishScore]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          endRound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [gameState, endRound]);

  const startNewGame = () => {
    scoreRef.current = 0;
    solvedRef.current = 0;
    setScore(0);
    setStreak(0);
    setSolved(0);
    setTimeLeft(ROUND_SECONDS);
    setFlash(null);
    setPuzzle(generateEquationPuzzle(1));
    setGameState('PLAYING');
    gameAudio.signal(muted);
  };

  const handleAnswer = useCallback(
    (idx: number) => {
      if (gameState !== 'PLAYING') return;
      if (idx === puzzle.answerIndex) {
        const nextStreak = streak + 1;
        solvedRef.current += 1;
        const gained = 100 + Math.min(150, nextStreak * 20);
        scoreRef.current += gained;
        setScore(scoreRef.current);
        setStreak(nextStreak);
        setSolved(solvedRef.current);
        setFlash('ok');
        gameAudio.match(mutedRef.current);
      } else {
        setStreak(0);
        setFlash('bad');
        gameAudio.gameOver(mutedRef.current);
      }
      setPuzzle(generateEquationPuzzle(Math.floor(solvedRef.current / 4) + 1));
      window.setTimeout(() => setFlash(null), 180);
    },
    [gameState, puzzle.answerIndex, streak]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING') return;
      const num = Number(e.key);
      if (num >= 1 && num <= 4) {
        e.preventDefault();
        handleAnswer(num - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, handleAnswer]);

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-zinc-500">{t('Score', 'স্কোর')}</span>
            <p className="font-mono text-base font-bold tabular-nums">{score}</p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Solved', 'সমাধান')}</span>
            <p className="font-mono text-base font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              {solved}
            </p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Combo', 'কম্বো')}</span>
            <p className="font-mono text-base font-bold tabular-nums text-amber-500 inline-flex items-center gap-1 ml-1">
              <Flame className="h-4 w-4" />
              {streak}x
            </p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Time', 'সময়')}</span>
            <p className="font-mono text-base font-bold tabular-nums text-violet-600 dark:text-violet-400 inline-flex items-center gap-1 ml-1">
              <Timer className="h-4 w-4" />
              {timeLeft}s
            </p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Best', 'সেরা')}</span>
            <p className="font-mono text-base font-bold tabular-nums">{personalBest}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {gameState === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setGameState('PAUSED')}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1"
            >
              <Pause className="h-3.5 w-3.5" />
              <span>{t('Pause', 'বিরতি')}</span>
            </button>
          )}
          {gameState === 'PAUSED' && (
            <button
              type="button"
              onClick={() => setGameState('PLAYING')}
              className="rounded-xl bg-violet-600 text-white px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1"
            >
              <Play className="h-3.5 w-3.5" />
              <span>{t('Resume', 'চালু')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={startNewGame}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t('Restart', 'পুনরায়')}</span>
          </button>
        </div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-display text-base font-bold">
              {t('Quick Equation Logic (60s)', 'দ্রুত সমীকরণ ও লজিক (৬০ সেকেন্ড)')}
            </h4>
            <p className="text-xs text-zinc-500 mt-1 max-w-md mx-auto leading-relaxed">
              {t(
                'Solve rapid Algebra, ICT Binary-to-Decimal, Logarithm, and mental arithmetic without a calculator! Great prep for Admission & HSC MCQ.',
                'ক্যালকুলেটর ছাড়াই দ্রুত বীজগণিত, ICT বাইনারি রূপান্তর, লগারিদম ও মানসাঙ্ক সমাধান করুন!'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
          >
            <Play className="h-4 w-4" />
            <span>{t('Start Calculation Sprint', 'সমাধান স্প্রিন্ট শুরু করুন')}</span>
          </button>
        </div>
      )}

      {gameState === 'PAUSED' && (
        <div className="rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 text-center space-y-3">
          <p className="font-display text-base font-bold">{t('Paused', 'বিরতিতে আছে')}</p>
          <button
            type="button"
            onClick={() => setGameState('PLAYING')}
            className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white"
          >
            {t('Resume', 'চালিয়ে যান')}
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && (
        <div
          className={`rounded-2xl border p-5 sm:p-6 space-y-5 transition-colors ${
            flash === 'ok'
              ? 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20'
              : flash === 'bad'
                ? 'border-rose-400 bg-rose-50/40 dark:bg-rose-950/20'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40'
          }`}
        >
          <div className="text-center space-y-2">
            <span className="inline-block rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest">
              {puzzle.tag}
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold py-3 text-zinc-950 dark:text-zinc-50">
              {puzzle.prompt}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {puzzle.options.map((opt, idx) => (
              <button
                key={`${opt}-${idx}`}
                type="button"
                onClick={() => handleAnswer(idx)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-500 px-4 py-3 text-base font-mono font-bold transition-colors flex items-center justify-between"
              >
                <span>{opt}</span>
                <kbd className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-500">
                  {idx + 1}
                </kbd>
              </button>
            ))}
          </div>
        </div>
      )}

      {gameState === 'GAME_OVER' && (
        <div className="rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/25 p-6 text-center space-y-4">
          <h4 className="font-display text-lg font-bold">
            {t('Time Up!', 'সময় শেষ!')}
          </h4>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {t(
              `Solved ${solved} equations for ${score} total points.`,
              `${solved}টি সমীকরণ সমাধান করে ${score} পয়েন্ট অর্জন করেছেন।`
            )}
          </p>
          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t('Play Again', 'আবার খেলুন')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
