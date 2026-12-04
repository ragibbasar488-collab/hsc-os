import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Gamepad2,
  Heart,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { applySm2Review } from '../lib/flashcards';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { checkinStudyStreak, updateFlashcardDeck } from '../lib/store';
import type { FlashcardDeck, FlashcardItem, FlashcardRating, User } from '../types';

type ArenaMode = 'quiz' | 'recall';

interface InteractiveFlashcardArenaProps {
  currentUser: User;
  deck: FlashcardDeck;
  appLang?: AppLanguage;
  onBack: () => void;
  onOpenSm2Study: () => void;
}

interface QuizQuestion {
  card: FlashcardItem;
  options: string[];
  correctAnswer: string;
}

const QUESTION_DURATION_MS = 20_000;
const MAX_HEARTS = 3;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getMultiplier(streak: number): number {
  if (streak >= 7) return 4;
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

function playTone(
  type: 'correct' | 'wrong' | 'flip' | 'victory',
  muted: boolean
): void {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playNote = (freq: number, start: number, duration: number, oscType: OscillatorType, gainVal: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (type === 'correct') {
      playNote(587.33, now, 0.12, 'triangle', 0.14);
      playNote(880, now + 0.09, 0.18, 'triangle', 0.16);
    } else if (type === 'wrong') {
      playNote(220, now, 0.16, 'sawtooth', 0.08);
      playNote(174.61, now + 0.12, 0.2, 'sawtooth', 0.07);
    } else if (type === 'flip') {
      playNote(440, now, 0.07, 'sine', 0.06);
    } else {
      playNote(523.25, now, 0.12, 'triangle', 0.14);
      playNote(659.25, now + 0.1, 0.12, 'triangle', 0.14);
      playNote(783.99, now + 0.2, 0.14, 'triangle', 0.15);
      playNote(1046.5, now + 0.32, 0.28, 'triangle', 0.16);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Audio playback optional
  }
}

function buildQuizOptions(card: FlashcardItem, allCards: FlashcardItem[]): string[] {
  const correct = card.back.trim();
  const distractors: string[] = [];
  const seen = new Set<string>([correct.toLowerCase()]);

  const shuffledPool = shuffleArray(allCards);
  for (const candidate of shuffledPool) {
    if (candidate.id === card.id) continue;
    const text = candidate.back.trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    distractors.push(text);
    if (distractors.length >= 3) break;
  }

  return shuffleArray([correct, ...distractors]);
}

export function InteractiveFlashcardArena({
  currentUser,
  deck,
  appLang = 'en',
  onBack,
  onOpenSm2Study,
}: InteractiveFlashcardArenaProps) {
  const uniqueBackCount = useMemo(() => {
    const s = new Set(deck.cards.map((c) => c.back.trim().toLowerCase()).filter(Boolean));
    return s.size;
  }, [deck.cards]);

  const canQuiz = deck.cards.length >= 2 && uniqueBackCount >= 2;

  const [arenaMode, setArenaMode] = useState<ArenaMode>(() => (canQuiz ? 'quiz' : 'recall'));
  const [roundCards, setRoundCards] = useState<FlashcardItem[]>(() => shuffleArray(deck.cards));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [arenaXp, setArenaXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [missedCards, setMissedCards] = useState<FlashcardItem[]>([]);
  const [soundMuted, setSoundMuted] = useState(false);

  // Per-question interaction state
  const [timeLeftMs, setTimeLeftMs] = useState(QUESTION_DURATION_MS);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [recallFlipped, setRecallFlipped] = useState(false);
  const [recallResolved, setRecallResolved] = useState<'correct' | 'wrong' | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [lastGainXp, setLastGainXp] = useState<number | null>(null);

  // Completion & persistence state
  const [finished, setFinished] = useState(false);
  const [syncingProgress, setSyncingProgress] = useState(false);
  const [streakBonusSynced, setStreakBonusSynced] = useState<number | null>(null);
  const [syncError, setSyncError] = useState('');

  const cardUpdatesRef = useRef<Map<string, FlashcardItem>>(new Map());
  const roundStartRef = useRef<number>(Date.now());
  const hasPersistedRoundRef = useRef(false);

  const currentCard = roundCards[currentIndex] || null;

  const quizQuestion: QuizQuestion | null = useMemo(() => {
    if (!currentCard || arenaMode !== 'quiz') return null;
    return {
      card: currentCard,
      options: buildQuizOptions(currentCard, deck.cards),
      correctAnswer: currentCard.back.trim(),
    };
  }, [currentCard, arenaMode, deck.cards]);

  const isQuestionResolved =
    finished ||
    !currentCard ||
    (arenaMode === 'quiz' ? selectedOption !== null || timedOut : recallResolved !== null || timedOut);

  const persistDeckUpdates = useCallback(async () => {
    if (cardUpdatesRef.current.size === 0) return;
    const mergedCards = deck.cards.map((c) => cardUpdatesRef.current.get(c.id) || c);
    await updateFlashcardDeck(currentUser.id, deck.id, {
      title: deck.title,
      subject: deck.subject,
      description: deck.description,
      cards: mergedCards,
    });
    cardUpdatesRef.current.clear();
  }, [currentUser.id, deck.id, deck.title, deck.subject, deck.description, deck.cards]);

  const finalizeRound = useCallback(
    async (finalCorrectCount: number) => {
      if (hasPersistedRoundRef.current) return;
      hasPersistedRoundRef.current = true;
      setFinished(true);
      setSyncingProgress(true);
      setSyncError('');
      try {
        await persistDeckUpdates();
        if (finalCorrectCount > 0) {
          const bonus = Math.min(50, Math.max(5, finalCorrectCount * 5));
          try {
            await checkinStudyStreak(currentUser, { pointsBonus: bonus });
            setStreakBonusSynced(bonus);
          } catch {
            // Non-fatal if streak write fails
          }
        }
        playTone('victory', soundMuted);
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Failed to save flashcard progress.');
      } finally {
        setSyncingProgress(false);
      }
    },
    [persistDeckUpdates, currentUser, soundMuted]
  );

  const recordOutcome = useCallback(
    (card: FlashcardItem, isCorrect: boolean, elapsedMs: number) => {
      const rating: FlashcardRating = !isCorrect
        ? 'again'
        : elapsedMs <= 7_000
          ? 'easy'
          : 'good';
      cardUpdatesRef.current.set(card.id, applySm2Review(card, rating));

      setAnsweredCount((n) => n + 1);
      if (isCorrect) {
        const nextCombo = combo + 1;
        const mult = getMultiplier(nextCombo);
        const speedBonus = elapsedMs <= 7_000 ? 10 : elapsedMs <= 12_000 ? 5 : 0;
        const gained = 15 * mult + speedBonus;
        setCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        setArenaXp((xp) => xp + gained);
        setCorrectCount((n) => n + 1);
        setLastGainXp(gained);
        playTone('correct', soundMuted);
      } else {
        setCombo(0);
        setLastGainXp(0);
        setMissedCards((prev) => (prev.some((c) => c.id === card.id) ? prev : [...prev, card]));
        setHearts((h) => Math.max(0, h - 1));
        playTone('wrong', soundMuted);
      }
    },
    [combo, soundMuted]
  );

  const handleSelectQuizOption = useCallback(
    (option: string) => {
      if (!quizQuestion || isQuestionResolved) return;
      const elapsed = Date.now() - roundStartRef.current;
      const isCorrect = option === quizQuestion.correctAnswer;
      setSelectedOption(option);
      recordOutcome(quizQuestion.card, isCorrect, elapsed);
    },
    [quizQuestion, isQuestionResolved, recordOutcome]
  );

  const handleRecallJudge = useCallback(
    (isCorrect: boolean) => {
      if (!currentCard || isQuestionResolved) return;
      const elapsed = Date.now() - roundStartRef.current;
      setRecallResolved(isCorrect ? 'correct' : 'wrong');
      recordOutcome(currentCard, isCorrect, elapsed);
    },
    [currentCard, isQuestionResolved, recordOutcome]
  );

  const handleNextQuestion = useCallback(() => {
    if (!currentCard) return;
    const outOfHearts = hearts <= 0;
    const isLastCard = currentIndex + 1 >= roundCards.length;
    if (outOfHearts || isLastCard) {
      void finalizeRound(correctCount);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setTimedOut(false);
    setRecallFlipped(false);
    setRecallResolved(null);
    setHintVisible(false);
    setLastGainXp(null);
    setTimeLeftMs(QUESTION_DURATION_MS);
    roundStartRef.current = Date.now();
  }, [currentCard, hearts, currentIndex, roundCards.length, finalizeRound, correctCount]);

  // Countdown timer per active question
  useEffect(() => {
    if (isQuestionResolved || !currentCard) return;
    roundStartRef.current = Date.now();
    setTimeLeftMs(QUESTION_DURATION_MS);

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - roundStartRef.current;
      const remaining = Math.max(0, QUESTION_DURATION_MS - elapsed);
      setTimeLeftMs(remaining);
      if (remaining <= 0) {
        window.clearInterval(interval);
        setTimedOut(true);
        recordOutcome(currentCard, false, QUESTION_DURATION_MS);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [currentIndex, arenaMode, roundCards, isQuestionResolved, currentCard, recordOutcome]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if ((e.key === 'h' || e.key === 'H') && currentCard?.hint && !isQuestionResolved) {
        e.preventDefault();
        setHintVisible((v) => !v);
        return;
      }

      if (isQuestionResolved && !finished && e.key === 'Enter') {
        e.preventDefault();
        handleNextQuestion();
        return;
      }

      if (arenaMode === 'quiz' && quizQuestion && !isQuestionResolved) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < quizQuestion.options.length) {
          e.preventDefault();
          handleSelectQuizOption(quizQuestion.options[idx]);
        }
      } else if (arenaMode === 'recall' && !isQuestionResolved) {
        if (e.key === ' ' || e.code === 'Space') {
          e.preventDefault();
          playTone('flip', soundMuted);
          setRecallFlipped((v) => !v);
        } else if (recallFlipped && e.key === '1') {
          e.preventDefault();
          handleRecallJudge(false);
        } else if (recallFlipped && e.key === '2') {
          e.preventDefault();
          handleRecallJudge(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    arenaMode,
    quizQuestion,
    isQuestionResolved,
    finished,
    recallFlipped,
    currentCard?.hint,
    soundMuted,
    handleNextQuestion,
    handleSelectQuizOption,
    handleRecallJudge,
  ]);

  const startNewRound = (cardsToPlay: FlashcardItem[], nextMode: ArenaMode = arenaMode) => {
    hasPersistedRoundRef.current = false;
    setArenaMode(nextMode);
    setRoundCards(shuffleArray(cardsToPlay));
    setCurrentIndex(0);
    setHearts(MAX_HEARTS);
    setCombo(0);
    setMaxCombo(0);
    setArenaXp(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setMissedCards([]);
    setSelectedOption(null);
    setTimedOut(false);
    setRecallFlipped(false);
    setRecallResolved(null);
    setHintVisible(false);
    setLastGainXp(null);
    setTimeLeftMs(QUESTION_DURATION_MS);
    setFinished(false);
    setStreakBonusSynced(null);
    setSyncError('');
    roundStartRef.current = Date.now();
  };

  const handleExit = async () => {
    if (!hasPersistedRoundRef.current && cardUpdatesRef.current.size > 0) {
      setSyncingProgress(true);
      try {
        await persistDeckUpdates();
      } catch {
        // Ignore on exit
      } finally {
        setSyncingProgress(false);
      }
    }
    onBack();
  };

  const multiplier = getMultiplier(combo);
  const timerPercent = Math.max(0, Math.min(100, Math.round((timeLeftMs / QUESTION_DURATION_MS) * 100)));
  const timerSec = Math.ceil(timeLeftMs / 1000);
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const rankGrade = accuracy >= 90 ? 'S' : accuracy >= 75 ? 'A' : accuracy >= 55 ? 'B' : 'C';

  return (
    <section className="space-y-5">
      {/* Top Arena HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 dark:border-violet-800/70 bg-gradient-to-r from-violet-50/80 via-white to-sky-50/60 dark:from-violet-950/30 dark:via-zinc-950 dark:to-slate-950 p-3.5 sm:p-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            disabled={syncingProgress}
            onClick={() => void handleExit()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium hover:border-violet-400 disabled:opacity-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{tLabel(appLang, 'Decks', 'ডেক')}</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Gamepad2 className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" />
              <h2 className="font-display text-sm sm:text-base font-bold truncate text-zinc-950 dark:text-zinc-50">
                {deck.title}
              </h2>
            </div>
            <p className="text-[11px] text-zinc-500 truncate">
              {tLabel(appLang, 'Interactive Challenge Arena', 'ইন্টারেক্টিভ চ্যালেঞ্জ অ্যারেনা')} · {deck.subject}
            </p>
          </div>
        </div>

        {/* Live Stats + Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Hearts */}
          <div
            className="inline-flex items-center gap-1 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/30 px-2.5 py-1.5"
            aria-label={`${hearts} of ${MAX_HEARTS} hearts remaining`}
          >
            {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
              <Heart
                key={idx}
                className={`h-3.5 w-3.5 transition-transform ${
                  idx < hearts
                    ? 'fill-rose-500 text-rose-500 scale-100'
                    : 'text-zinc-300 dark:text-zinc-700 scale-90'
                }`}
              />
            ))}
          </div>

          {/* Combo Multiplier */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-1.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-300 tabular-nums">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            <span>{combo}</span>
            <span className="text-[10px] opacity-80">({multiplier}x)</span>
          </div>

          {/* Live XP */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-500/10 px-2.5 py-1.5 font-mono text-xs font-bold text-violet-700 dark:text-violet-300 tabular-nums">
            <Zap className="h-3.5 w-3.5 text-violet-500" />
            <span>{arenaXp} XP</span>
          </div>

          {/* Mode Toggle */}
          {canQuiz && !finished && (
            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => startNewRound(deck.cards, 'quiz')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  arenaMode === 'quiz'
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {tLabel(appLang, 'Quiz', 'কুইজ')}
              </button>
              <button
                type="button"
                onClick={() => startNewRound(deck.cards, 'recall')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  arenaMode === 'recall'
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {tLabel(appLang, 'Recall', 'রিকল')}
              </button>
            </div>
          )}

          {/* Mute Toggle */}
          <button
            type="button"
            onClick={() => setSoundMuted((m) => !m)}
            aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500 hover:text-violet-600"
          >
            {soundMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Round Finished Summary */}
      {finished || !currentCard ? (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              {hearts === 0 ? <Award className="h-8 w-8" /> : <Trophy className="h-8 w-8" />}
            </div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              {hearts === 0
                ? tLabel(appLang, 'Out of Hearts — Round Ended', 'হার্ট শেষ — রাউন্ড সমাপ্ত')
                : tLabel(appLang, 'Challenge Complete!', 'চ্যালেঞ্জ সম্পন্ন!')}
            </p>
            <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {tLabel(appLang, `Rank ${rankGrade} Performance`, `র‍্যাঙ্ক ${rankGrade} পারফরম্যান্স`)}
            </h3>
            <p className="text-xs text-zinc-500">
              {tLabel(
                appLang,
                `Answered ${correctCount} of ${answeredCount} cards correctly and synced SM-2 memory intervals.`,
                `${answeredCount}টি কার্ডের মধ্যে ${correctCount}টি সঠিক হয়েছে এবং SM-2 স্মৃতি সিডিউল আপডেট হয়েছে।`
              )}
            </p>
          </div>

          {/* Stat Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center">
              <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Accuracy', 'সঠিকতা')}</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {accuracy}%
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center">
              <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Max Combo', 'সর্বোচ্চ কম্বো')}</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
                {maxCombo}x
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center">
              <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Arena XP', 'অ্যারেনা XP')}</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
                +{arenaXp}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center">
              <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Grade', 'গ্রেড')}</p>
              <p className="mt-1 font-display text-xl font-bold text-sky-600 dark:text-sky-400">
                {rankGrade}
              </p>
            </div>
          </div>

          {streakBonusSynced !== null && (
            <div className="mx-auto max-w-md rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-500/10 px-4 py-2.5 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="inline h-3.5 w-3.5 mr-1.5 -mt-0.5" />
              {tLabel(
                appLang,
                `+${streakBonusSynced} Leaderboard XP added to your HSC Study Streak!`,
                `আপনার HSC স্টাডি স্ট্রিকে +${streakBonusSynced} লিডারবোর্ড XP যুক্ত হয়েছে!`
              )}
            </div>
          )}

          {syncError && (
            <div className="mx-auto max-w-md rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2 text-xs text-red-700 dark:text-red-300 text-center">
              {syncError}
            </div>
          )}

          {/* Missed Cards Review Drawer */}
          {missedCards.length > 0 && (
            <div className="max-w-2xl mx-auto space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                {tLabel(
                  appLang,
                  `Cards to Review (${missedCards.length})`,
                  `পুনরায় অনুশীলনের কার্ড (${missedCards.length})`
                )}
              </p>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {missedCards.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-rose-200/80 dark:border-rose-900/40 bg-rose-50/40 dark:bg-rose-950/20 p-3 text-xs space-y-1"
                  >
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{c.front}</p>
                    <p className="text-emerald-700 dark:text-emerald-300 font-medium">{c.back}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {missedCards.length > 0 && (
              <button
                type="button"
                disabled={syncingProgress}
                onClick={() => startNewRound(missedCards, missedCards.length >= 2 && canQuiz ? arenaMode : 'recall')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>
                  {tLabel(appLang, `Retry Missed (${missedCards.length})`, `ভুল কার্ড অনুশীলন (${missedCards.length})`)}
                </span>
              </button>
            )}
            <button
              type="button"
              disabled={syncingProgress}
              onClick={() => startNewRound(deck.cards)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Play Full Deck Again', 'সম্পূর্ণ ডেক আবার খেলুন')}</span>
            </button>
            <button
              type="button"
              onClick={onOpenSm2Study}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs font-semibold hover:border-violet-400"
            >
              <span>{tLabel(appLang, 'Classic 3D Flip Study', 'ক্লাসিক 3D ফ্লিপ স্টাডি')}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleExit()}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {tLabel(appLang, 'Back to Decks', 'ডেক তালিকায় ফিরুন')}
            </button>
          </div>
        </div>
      ) : (
        /* Active Question Stage */
        <div className="space-y-4">
          {/* Progress + Timer Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-semibold text-zinc-600 dark:text-zinc-300 tabular-nums">
                {tLabel(appLang, 'Card', 'কার্ড')} {currentIndex + 1} / {roundCards.length}
              </span>
              <span
                className={`inline-flex items-center gap-1 font-mono font-bold tabular-nums ${
                  timerSec <= 5
                    ? 'text-rose-600 dark:text-rose-400'
                    : timerSec <= 10
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                <span>{timerSec}s</span>
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-100 ${
                  timerSec <= 5
                    ? 'bg-rose-500'
                    : timerSec <= 10
                      ? 'bg-amber-500'
                      : 'bg-violet-500'
                }`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
          </div>

          {/* Prompt Card */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {arenaMode === 'quiz'
                  ? tLabel(appLang, 'Quiz Challenge', 'কুইজ চ্যালেঞ্জ')
                  : tLabel(appLang, 'Speed Recall', 'স্পিড রিকল')}
              </span>
              {currentCard.hint && !isQuestionResolved && (
                <button
                  type="button"
                  onClick={() => setHintVisible((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-[11px] font-medium text-zinc-500 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-300"
                >
                  <Lightbulb className="h-3 w-3" />
                  <span>{hintVisible ? tLabel(appLang, 'Hide Hint', 'হিন্ট লুকান') : tLabel(appLang, 'Hint (H)', 'হিন্ট (H)')}</span>
                </button>
              )}
            </div>

            <div className="py-3 text-center">
              <p className="font-display text-lg sm:text-2xl font-bold leading-relaxed text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words">
                {currentCard.front}
              </p>
              {hintVisible && currentCard.hint && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-300">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                  <span>{currentCard.hint}</span>
                </p>
              )}
            </div>

            {/* Quiz Options OR Speed Recall Flip */}
            {arenaMode === 'quiz' && quizQuestion ? (
              <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
                {quizQuestion.options.map((option, idx) => {
                  const isCorrectOpt = option === quizQuestion.correctAnswer;
                  const isSelected = selectedOption === option;
                  let btnCls =
                    'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/60 hover:border-violet-400 text-zinc-900 dark:text-zinc-100';

                  if (isQuestionResolved) {
                    if (isCorrectOpt) {
                      btnCls =
                        'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-semibold';
                    } else if (isSelected && !isCorrectOpt) {
                      btnCls =
                        'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
                    } else {
                      btnCls =
                        'border-zinc-200 dark:border-zinc-800 opacity-55 text-zinc-500';
                    }
                  }

                  return (
                    <button
                      key={`${currentCard.id}_opt_${idx}`}
                      type="button"
                      disabled={isQuestionResolved}
                      onClick={() => handleSelectQuizOption(option)}
                      className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-xs sm:text-sm transition-all ${btnCls}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-current/20 font-mono text-[11px] font-bold">
                        {idx + 1}
                      </span>
                      <span className="flex-1 leading-snug whitespace-pre-wrap break-words">
                        {option}
                      </span>
                      {isQuestionResolved && isCorrectOpt && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      )}
                      {isQuestionResolved && isSelected && !isCorrectOpt && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4 pt-2">
                {!recallFlipped && !timedOut ? (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        playTone('flip', soundMuted);
                        setRecallFlipped(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500"
                    >
                      <span>{tLabel(appLang, 'Reveal Answer (Space)', 'উত্তর দেখুন (Space)')}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 text-center">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
                        {tLabel(appLang, 'Answer', 'উত্তর')}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words">
                        {currentCard.back}
                      </p>
                    </div>

                    {!isQuestionResolved && (
                      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                        <button
                          type="button"
                          onClick={() => handleRecallJudge(false)}
                          className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-500/10 px-4 py-3 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20"
                        >
                          1 · {tLabel(appLang, 'Missed It (-1 Heart)', 'পারিনি (-১ হার্ট)')}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRecallJudge(true)}
                          className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                        >
                          2 · {tLabel(appLang, 'Got It! (+XP)', 'পেরেছি! (+XP)')}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Resolution Banner + Next Button */}
            {isQuestionResolved && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-900">
                <div className="text-xs font-semibold">
                  {timedOut ? (
                    <span className="text-rose-600 dark:text-rose-400">
                      {tLabel(appLang, 'Time is up! -1 Heart · Combo reset', 'সময় শেষ! -১ হার্ট · কম্বো রিসেট')}
                    </span>
                  ) : lastGainXp && lastGainXp > 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {tLabel(appLang, `Correct! +${lastGainXp} XP`, `সঠিক! +${lastGainXp} XP`)}
                      {combo >= 2 ? ` · ${combo} ${tLabel(appLang, 'streak!', 'স্ট্রিক!')}` : ''}
                    </span>
                  ) : (
                    <span className="text-rose-600 dark:text-rose-400">
                      {tLabel(appLang, 'Missed! -1 Heart · Review the highlighted answer', 'ভুল হয়েছে! -১ হার্ট · সঠিক উত্তর দেখে নিন')}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  <span>
                    {hearts <= 0 || currentIndex + 1 >= roundCards.length
                      ? tLabel(appLang, 'Finish & See Score', 'ফলাফল দেখুন')
                      : tLabel(appLang, 'Next Card (Enter)', 'পরবর্তী কার্ড (Enter)')}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
