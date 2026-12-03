import { Brain, Flame, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type PromptMode = 'INK' | 'WORD';

interface ColorOption {
  id: 'red' | 'blue' | 'emerald' | 'amber';
  labelEn: string;
  labelBn: string;
  textClass: string;
  btnClass: string;
}

const COLORS: ColorOption[] = [
  {
    id: 'red',
    labelEn: 'RED',
    labelBn: 'লাল',
    textClass: 'text-rose-500',
    btnClass: 'border-rose-500/40 bg-rose-500/15 text-rose-600 dark:text-rose-300 hover:bg-rose-500/25',
  },
  {
    id: 'blue',
    labelEn: 'BLUE',
    labelBn: 'নীল',
    textClass: 'text-sky-500',
    btnClass: 'border-sky-500/40 bg-sky-500/15 text-sky-600 dark:text-sky-300 hover:bg-sky-500/25',
  },
  {
    id: 'emerald',
    labelEn: 'GREEN',
    labelBn: 'সবুজ',
    textClass: 'text-emerald-500',
    btnClass: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25',
  },
  {
    id: 'amber',
    labelEn: 'GOLD',
    labelBn: 'সোনালি',
    textClass: 'text-amber-500',
    btnClass: 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25',
  },
];

interface RoundChallenge {
  word: ColorOption;
  ink: ColorOption;
  mode: PromptMode;
}

function makeChallenge(): RoundChallenge {
  const word = COLORS[Math.floor(Math.random() * COLORS.length)];
  const others = COLORS.filter((c) => c.id !== word.id);
  const ink =
    Math.random() < 0.78
      ? others[Math.floor(Math.random() * others.length)]
      : word;
  const mode: PromptMode = Math.random() < 0.65 ? 'INK' : 'WORD';
  return { word, ink, mode };
}

interface StroopFocusGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

const ROUND_SECONDS = 45;

export function StroopFocusGame({
  muted,
  personalBest,
  lang = 'en',
  onFinishScore,
}: StroopFocusGameProps) {
  const isBn = lang === 'bn';
  const t = (en: string, bn: string) => tLabel(lang, en, bn);

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [challenge, setChallenge] = useState<RoundChallenge>(() => makeChallenge());
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState<'ok' | 'bad' | null>(null);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const scoreRef = useRef(0);
  const correctRef = useRef(0);
  const totalRef = useRef(0);
  const maxStreakRef = useRef(0);

  const finishRound = useCallback(() => {
    setGameState('GAME_OVER');
    const finalScore = scoreRef.current;
    const c = correctRef.current;
    const tot = totalRef.current;
    const acc = tot > 0 ? Math.round((c / tot) * 100) : 0;
    if (finalScore > 0) {
      gameAudio.win(mutedRef.current);
      onFinishScore(
        finalScore,
        isBn
          ? `${finalScore} পয়েন্ট · ${acc}% (${maxStreakRef.current} স্ট্রিক)`
          : `${finalScore} pts · ${acc}% (${maxStreakRef.current}x streak)`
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
          finishRound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [gameState, finishRound]);

  const startNewGame = () => {
    scoreRef.current = 0;
    correctRef.current = 0;
    totalRef.current = 0;
    maxStreakRef.current = 0;
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrect(0);
    setTotal(0);
    setTimeLeft(ROUND_SECONDS);
    setFeedback(null);
    setChallenge(makeChallenge());
    setGameState('PLAYING');
    gameAudio.signal(muted);
  };

  const handlePick = useCallback(
    (pickedId: ColorOption['id']) => {
      if (gameState !== 'PLAYING') return;
      const targetId = challenge.mode === 'INK' ? challenge.ink.id : challenge.word.id;
      const isRight = pickedId === targetId;

      totalRef.current += 1;
      setTotal(totalRef.current);

      if (isRight) {
        const nextStreak = streak + 1;
        const nextMax = Math.max(maxStreakRef.current, nextStreak);
        maxStreakRef.current = nextMax;
        correctRef.current += 1;
        const pts = 80 + Math.min(120, nextStreak * 15);
        scoreRef.current += pts;
        setScore(scoreRef.current);
        setStreak(nextStreak);
        setMaxStreak(nextMax);
        setCorrect(correctRef.current);
        setFeedback('ok');
        gameAudio.match(mutedRef.current);
      } else {
        scoreRef.current = Math.max(0, scoreRef.current - 30);
        setScore(scoreRef.current);
        setStreak(0);
        setFeedback('bad');
        gameAudio.gameOver(mutedRef.current);
      }

      setChallenge(makeChallenge());
      window.setTimeout(() => setFeedback(null), 180);
    },
    [challenge, gameState, streak]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING') return;
      const num = Number(e.key);
      if (num >= 1 && num <= 4) {
        e.preventDefault();
        handlePick(COLORS[num - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, handlePick]);

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-zinc-500">{t('Score', 'স্কোর')}</span>
            <p className="font-mono text-base font-bold tabular-nums">{score}</p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Streak', 'স্ট্রিক')}</span>
            <p className="font-mono text-base font-bold tabular-nums text-amber-500 inline-flex items-center gap-1 ml-1">
              <Flame className="h-4 w-4" />
              {streak}x
            </p>
          </div>
          <div>
            <span className="text-zinc-500">{t('Time', 'সময়')}</span>
            <p
              className={`font-mono text-base font-bold tabular-nums inline-flex items-center gap-1 ml-1 ${
                timeLeft <= 10 ? 'text-rose-500' : 'text-violet-600 dark:text-violet-400'
              }`}
            >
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
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-600 dark:text-violet-400">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-display text-base font-bold">
              {t('Stroop Neural Focus (45s)', 'স্ট্রুপ নিউরাল ফোকাস (৪৫ সেকেন্ড)')}
            </h4>
            <p className="text-xs text-zinc-500 mt-1 max-w-md mx-auto leading-relaxed">
              {t(
                'Train executive brain focus before exams! Sometimes tap the INK COLOR, sometimes tap the WORD MEANING. Ignore the conflicting color trap.',
                'পরীক্ষার আগে মস্তিষ্কের মনোযোগ বাড়ান! নির্দেশ অনুযায়ী কখনো লেখার রঙ (INK COLOR) আবার কখনো শব্দের অর্থ (WORD MEANING) বেছে নিন।'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
          >
            <Play className="h-4 w-4" />
            <span>{t('Start Mind Drill', 'ফোকাস খেলা শুরু করুন')}</span>
          </button>
        </div>
      )}

      {gameState === 'PAUSED' && (
        <div className="rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 text-center space-y-3">
          <p className="font-display text-base font-bold">{t('Paused', 'গেম বিরতিতে আছে')}</p>
          <button
            type="button"
            onClick={() => setGameState('PLAYING')}
            className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white"
          >
            {t('Resume Game', 'খেলা চালিয়ে যান')}
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && (
        <div
          className={`rounded-2xl border p-5 sm:p-6 space-y-5 transition-colors ${
            feedback === 'ok'
              ? 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20'
              : feedback === 'bad'
                ? 'border-rose-400 bg-rose-50/40 dark:bg-rose-950/20'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40'
          }`}
        >
          <div className="text-center space-y-2">
            <span
              className={`inline-block rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${
                challenge.mode === 'INK'
                  ? 'bg-violet-600 text-white'
                  : 'bg-sky-600 text-white'
              }`}
            >
              {challenge.mode === 'INK'
                ? t('Tap the INK COLOR', 'লেখার রঙ (INK COLOR) বাছুন')
                : t('Tap the WORD MEANING', 'শব্দের অর্থ (WORD MEANING) বাছুন')}
            </span>

            <p className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight py-3 ${challenge.ink.textClass}`}>
              {isBn ? challenge.word.labelBn : challenge.word.labelEn}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {COLORS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handlePick(c.id)}
                className={`rounded-xl border px-4 py-3 text-sm font-bold transition-transform active:scale-[0.98] flex items-center justify-between ${c.btnClass}`}
              >
                <span>{isBn ? c.labelBn : c.labelEn}</span>
                <kbd className="rounded bg-black/10 dark:bg-white/10 px-1.5 py-0.5 font-mono text-[10px]">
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
            {t('Focus Sprint Complete!', 'ফোকাস স্প্রিন্ট সম্পন্ন!')}
          </h4>
          <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto text-xs">
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-zinc-200 dark:border-zinc-800">
              <p className="text-zinc-500">{t('Score', 'স্কোর')}</p>
              <p className="font-mono text-base font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                {score}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-zinc-200 dark:border-zinc-800">
              <p className="text-zinc-500">{t('Accuracy', 'সঠিকতা')}</p>
              <p className="font-mono text-base font-bold tabular-nums">
                {total > 0 ? Math.round((correct / total) * 100) : 0}%
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-zinc-200 dark:border-zinc-800">
              <p className="text-zinc-500">{t('Max Streak', 'সর্বোচ্চ স্ট্রিক')}</p>
              <p className="font-mono text-base font-bold text-amber-500 tabular-nums">{maxStreak}x</p>
            </div>
          </div>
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
