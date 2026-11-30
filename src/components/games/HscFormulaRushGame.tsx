import { CheckCircle2, Flame, Pause, Play, RotateCcw, Sparkles, Timer, XCircle } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HSC_MCQ_BANK, type HscMcqQuestion } from '../../data/hscFormulas';
import { gameAudio } from '../../lib/gameAudio';
import {
  tLabel,
  translateMcqQuestion,
  translateStreamLabel,
  type AppLanguage,
} from '../../lib/i18n';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type CategoryFilter = 'All' | 'Science' | 'Commerce & Humanities' | 'ICT & English';

interface HscFormulaRushGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

const ROUND_SECONDS = 60;

function shuffleQuestions(list: HscMcqQuestion[]): HscMcqQuestion[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function HscFormulaRushGame({
  muted,
  personalBest,
  lang = 'en',
  onFinishScore,
}: HscFormulaRushGameProps) {
  const t = (en: string, bn: string) => tLabel(lang, en, bn);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [deck, setDeck] = useState<HscMcqQuestion[]>(() => shuffleQuestions(HSC_MCQ_BANK));
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const scoreRef = useRef(0);
  const correctRef = useRef(0);
  const answeredRef = useRef(0);
  const maxStreakRef = useRef(0);
  const advanceTimerRef = useRef<number | null>(null);

  const pool = useMemo(() => {
    if (category === 'All') return HSC_MCQ_BANK;
    if (category === 'Science') return HSC_MCQ_BANK.filter((q) => q.stream === 'Science');
    if (category === 'Commerce & Humanities') {
      return HSC_MCQ_BANK.filter((q) => q.stream === 'Commerce' || q.stream === 'Humanities');
    }
    return HSC_MCQ_BANK.filter((q) => q.stream === 'Common (Bangla/Eng/ICT)');
  }, [category]);

  const finishRound = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    gameAudio.gameOver(mutedRef.current);
    setGameState('GAME_OVER');
    onFinishScore(
      scoreRef.current,
      `${scoreRef.current} pts (${correctRef.current}/${answeredRef.current}, ${maxStreakRef.current}x streak)`
    );
  }, [onFinishScore]);

  const startNewGame = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    const nextDeck = shuffleQuestions(pool.length > 0 ? pool : HSC_MCQ_BANK);
    setDeck(nextDeck);
    setIndex(0);
    setTimeLeft(ROUND_SECONDS);
    scoreRef.current = 0;
    correctRef.current = 0;
    answeredRef.current = 0;
    maxStreakRef.current = 0;
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setPickedOption(null);
    setGameState('PLAYING');
  }, [pool]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finishRound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState, finishRound]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const currentQuestion = deck[index % deck.length] || HSC_MCQ_BANK[0];
  const translatedQuestion = translateMcqQuestion(currentQuestion, lang);
  const translatedStream = translateStreamLabel(currentQuestion.stream, lang);
  const multiplier = Math.min(4, 1 + Math.floor(streak / 3));

  const categoryLabel = (cat: CategoryFilter) => {
    if (cat === 'All') return t('All', 'সকল');
    if (cat === 'Science') return t('Science', 'বিজ্ঞান');
    if (cat === 'Commerce & Humanities') return t('Commerce & Humanities', 'ব্যবসায় ও মানবিক');
    return t('ICT & English', 'ICT ও ইংরেজি');
  };

  const handleAnswer = (optIdx: number) => {
    if (gameState !== 'PLAYING' || pickedOption !== null) return;
    setPickedOption(optIdx);
    const isCorrect = optIdx === currentQuestion.correctIndex;
    answeredRef.current += 1;
    setAnsweredCount(answeredRef.current);

    if (isCorrect) {
      const nextStreak = streak + 1;
      const mult = Math.min(4, 1 + Math.floor(streak / 3));
      const gained = 100 * mult;
      scoreRef.current += gained;
      correctRef.current += 1;
      maxStreakRef.current = Math.max(maxStreakRef.current, nextStreak);
      setScore(scoreRef.current);
      setStreak(nextStreak);
      setMaxStreak(maxStreakRef.current);
      setCorrectCount(correctRef.current);
      gameAudio.pop(mutedRef.current);
    } else {
      setStreak(0);
    }

    advanceTimerRef.current = window.setTimeout(() => {
      setPickedOption(null);
      setIndex((prev) => {
        if (prev + 1 >= deck.length) {
          setDeck(shuffleQuestions(pool.length > 0 ? pool : HSC_MCQ_BANK));
          return 0;
        }
        return prev + 1;
      });
    }, 650);
  };

  return (
    <div className="space-y-3">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Score', 'স্কোর')} </span>
            <span className="font-mono font-bold tabular-nums">{score}</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div className="inline-flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            <span className="font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
              {streak} ({multiplier}x)
            </span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div className="inline-flex items-center gap-1">
            <Timer className="h-3.5 w-3.5 text-violet-500" />
            <span
              className={`font-mono font-bold tabular-nums ${
                timeLeft <= 10 && gameState === 'PLAYING' ? 'text-red-500' : ''
              }`}
            >
              {timeLeft}s
            </span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Best', 'সেরা')} </span>
            <span className="font-mono font-bold tabular-nums">{Math.max(personalBest, score)}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {gameState === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setGameState('PAUSED')}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <Pause className="h-3.5 w-3.5" />
              {t('Pause', 'বিরতি')}
            </button>
          )}
          {gameState === 'PAUSED' && (
            <button
              type="button"
              onClick={() => setGameState('PLAYING')}
              className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              <Play className="h-3.5 w-3.5" />
              {t('Resume', 'চালু')}
            </button>
          )}
          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t('Restart', 'পুনরায়')}
          </button>
        </div>
      </div>

      {/* Arena Box */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 min-h-[340px] flex flex-col justify-between">
        {gameState === 'PLAYING' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              <span>
                {translatedQuestion.subject} · {translatedStream}
              </span>
              <span className="font-mono text-zinc-500">
                {correctCount}/{answeredCount} {t('correct', 'সঠিক')}
              </span>
            </div>

            <h4 className="font-display text-base sm:text-lg font-bold leading-snug text-zinc-950 dark:text-zinc-50">
              {translatedQuestion.question}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {translatedQuestion.options.map((opt, optIdx) => {
                const isPicked = pickedOption === optIdx;
                const isRight = currentQuestion.correctIndex === optIdx;
                let btnStyle =
                  'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 hover:border-violet-500';
                if (pickedOption !== null) {
                  if (isRight) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                  } else if (isPicked) {
                    btnStyle =
                      'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                  } else {
                    btnStyle = 'border-zinc-200 dark:border-zinc-800 opacity-50';
                  }
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={pickedOption !== null}
                    onClick={() => handleAnswer(optIdx)}
                    className={`rounded-xl border p-3 text-left text-xs font-medium transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                  >
                    <span>
                      <span className="font-mono font-bold mr-2 opacity-70">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      {opt}
                    </span>
                    {pickedOption !== null && isRight && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    )}
                    {pickedOption !== null && isPicked && !isRight && (
                      <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {pickedOption !== null && (
              <p className="text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-xl px-3.5 py-2">
                {translatedQuestion.explanation}
              </p>
            )}
          </div>
        )}

        {gameState !== 'PLAYING' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-4">
            <div className="h-11 w-11 rounded-2xl bg-violet-600/15 text-violet-600 dark:text-violet-400 flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold tracking-tight">
                {gameState === 'TITLE_MENU'
                  ? t('HSC Formula Rush', 'HSC ফর্মুলা রাশ (র‍্যাপিড ফায়ার)')
                  : gameState === 'PAUSED'
                    ? t('Quiz Paused', 'কুইজ বিরতিতে আছে')
                    : t('Time Up!', 'সময় শেষ!')}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
                {gameState === 'GAME_OVER'
                  ? t(
                      `Final Score: ${score} pts · ${correctCount}/${answeredCount} accurate · Max Streak ${maxStreak}x`,
                      `চূড়ান্ত স্কোর: ${score} পয়েন্ট · ${correctCount}/${answeredCount} সঠিক · সর্বোচ্চ স্ট্রিক ${maxStreak}x`
                    )
                  : t(
                      'Answer as many NCTB HSC formulas and concepts as possible in 60 seconds. Build streaks up to 4x multiplier!',
                      '৬০ সেকেন্ডে যত বেশি সম্ভব NCTB HSC সূত্র ও MCQ প্রশ্নের সঠিক উত্তর দিন। টানা সঠিক উত্তরে ৪x পর্যন্ত স্ট্রিক বোনাস পান!'
                    )}
              </p>
            </div>

            {gameState === 'TITLE_MENU' && (
              <div className="flex flex-wrap justify-center gap-1.5">
                {(['All', 'Science', 'Commerce & Humanities', 'ICT & English'] as CategoryFilter[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                        category === cat
                          ? 'bg-violet-600 text-white'
                          : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {categoryLabel(cat)}
                    </button>
                  )
                )}
              </div>
            )}

            <button
              type="button"
              onClick={gameState === 'PAUSED' ? () => setGameState('PLAYING') : startNewGame}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
            >
              <Play className="h-4 w-4" />
              {gameState === 'PAUSED'
                ? t('Resume Rush', 'আবার শুরু করুন')
                : gameState === 'GAME_OVER'
                  ? t('Play Again', 'আবার খেলুন')
                  : t('Start 60s Rush', '৬০ সেকেন্ডের র‍্যাপিড কুইজ শুরু করুন')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
