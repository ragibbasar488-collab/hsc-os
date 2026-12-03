import {
  Award,
  CheckCircle2,
  Clock3,
  Crown,
  Medal,
  Play,
  RotateCcw,
  ShieldCheck,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getQuestionsForSubject,
  MOCK_TEST_SUBJECTS,
  type MockTestQuestion,
} from '../data/hscMockTestBank';
import type { AppLanguage } from '../lib/i18n';
import { buildMilestoneMap } from '../lib/milestoneBadges';
import {
  submitMockTestScore,
  subscribeToMockTestScores,
  subscribeToStudyStreaks,
} from '../lib/store';
import type { MockTestScore, MockTestSubjectId, StudyStreak, User } from '../types';
import { MilestoneBadgePills } from './MilestoneBadgePills';

interface HscProMockTestProps {
  currentUser: User;
  isPro: boolean;
  appLang?: AppLanguage;
  onOpenMonetize: () => void;
  streaks?: StudyStreak[];
  mockScores?: MockTestScore[];
}

type QuizPhase = 'setup' | 'running' | 'results';
type LeaderboardScope = 'subject' | 'overall';

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60)
    .toString()
    .padStart(2, '0');
  const secs = (safe % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function HscProMockTest({
  currentUser,
  isPro,
  appLang = 'en',
  onOpenMonetize,
  streaks: externalStreaks,
  mockScores: externalMockScores,
}: HscProMockTestProps) {
  const isBn = appLang === 'bn';
  const [selectedSubjectId, setSelectedSubjectId] = useState<MockTestSubjectId>('physics');
  const [proBlitzMode, setProBlitzMode] = useState(false);
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [questions, setQuestions] = useState<MockTestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalBudgetSec, setTotalBudgetSec] = useState(0);
  const [timeTakenSec, setTimeTakenSec] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [lastEarnedRating, setLastEarnedRating] = useState(0);
  const [leaderboardScope, setLeaderboardScope] = useState<LeaderboardScope>('subject');
  const [internalScores, setInternalScores] = useState<MockTestScore[]>([]);
  const [internalStreaks, setInternalStreaks] = useState<StudyStreak[]>([]);
  const [loadingBoard, setLoadingBoard] = useState(externalMockScores === undefined);

  const submittedQuizRef = useRef(false);

  useEffect(() => {
    if (externalMockScores !== undefined) {
      setLoadingBoard(false);
      return;
    }
    setLoadingBoard(true);
    const unsub = subscribeToMockTestScores(
      (list) => {
        setInternalScores(list);
        setLoadingBoard(false);
      },
      () => {
        setLoadingBoard(false);
      }
    );
    return () => unsub();
  }, [externalMockScores]);

  useEffect(() => {
    if (externalStreaks !== undefined) return;
    const unsub = subscribeToStudyStreaks(setInternalStreaks, () => {});
    return () => unsub();
  }, [externalStreaks]);

  const scores = externalMockScores ?? internalScores;
  const streaks = externalStreaks ?? internalStreaks;

  const milestoneMap = useMemo(
    () => buildMilestoneMap(streaks, scores),
    [streaks, scores]
  );

  const subjectConfig = useMemo(
    () => MOCK_TEST_SUBJECTS.find((s) => s.id === selectedSubjectId) || MOCK_TEST_SUBJECTS[0],
    [selectedSubjectId]
  );

  const availablePool = useMemo(
    () => getQuestionsForSubject(selectedSubjectId),
    [selectedSubjectId]
  );

  const finishQuiz = useCallback(
    async (
      quizQuestions: MockTestQuestion[],
      quizAnswers: Record<string, number>,
      budgetSec: number,
      remainingSec: number,
      blitzActive: boolean
    ) => {
      if (submittedQuizRef.current || quizQuestions.length === 0) return;
      submittedQuizRef.current = true;

      const spent = Math.max(1, budgetSec - Math.max(0, remainingSec));
      const correctCount = quizQuestions.reduce(
        (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      );
      const accuracyPct = Math.round((correctCount / quizQuestions.length) * 100);
      const speedRatio = budgetSec > 0 ? Math.max(0, remainingSec) / budgetSec : 0;
      const speedBonus = Math.round(speedRatio * 120);
      const rawRating = accuracyPct * 10 + (correctCount > 0 ? speedBonus : 0);
      const finalRating = blitzActive && isPro ? Math.round(rawRating * 1.15) : rawRating;

      setTimeTakenSec(spent);
      setLastEarnedRating(finalRating);
      setPhase('results');
      setSubmitting(true);
      setSubmitError('');
      setSubmitMessage('');

      try {
        const res = await submitMockTestScore(currentUser, {
          subject_id: selectedSubjectId,
          subject_name: subjectConfig.name,
          score: correctCount,
          total_questions: quizQuestions.length,
          accuracy_pct: accuracyPct,
          time_taken_sec: spent,
          rating_points: finalRating,
        });
        setSubmitMessage(
          res.isNewPersonalBest
            ? `New personal best synced to ${subjectConfig.name} leaderboard!`
            : `Attempt recorded! Your previous higher score stays on top.`
        );
      } catch (err) {
        setSubmitError(err instanceof Error ? err.message : 'Could not save score to leaderboard.');
      } finally {
        setSubmitting(false);
      }
    },
    [currentUser, isPro, selectedSubjectId, subjectConfig.name]
  );

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          void finishQuiz(questions, answers, totalBudgetSec, 0, proBlitzMode);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, questions, answers, totalBudgetSec, proBlitzMode, finishQuiz]);

  const startMockTest = () => {
    const pool = [...availablePool];
    // Fisher-Yates shuffle for fresh quiz ordering each attempt
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = selectedSubjectId === 'all_science' ? pool.slice(0, 10) : pool;
    const baseSec = subjectConfig.defaultMinutes * 60;
    const budget = proBlitzMode && isPro ? Math.max(90, Math.round(baseSec * 0.6)) : baseSec;

    submittedQuizRef.current = false;
    setQuestions(chosen);
    setAnswers({});
    setCurrentIndex(0);
    setTotalBudgetSec(budget);
    setSecondsLeft(budget);
    setTimeTakenSec(0);
    setSubmitMessage('');
    setSubmitError('');
    setPhase('running');
  };

  const subjectLeaderboard = useMemo(() => {
    return scores
      .filter((s) => s.subject_id === selectedSubjectId)
      .sort(
        (a, b) =>
          b.rating_points - a.rating_points ||
          b.accuracy_pct - a.accuracy_pct ||
          a.time_taken_sec - b.time_taken_sec
      );
  }, [scores, selectedSubjectId]);

  const overallLeaderboard = useMemo(() => {
    const map = new Map<
      string,
      {
        user_id: string;
        student_name: string;
        student_section: string;
        student_avatar: string;
        total_rating: number;
        subjects_completed: number;
        avg_accuracy: number;
        total_attempts: number;
      }
    >();

    for (const s of scores) {
      const existing = map.get(s.user_id);
      if (!existing) {
        map.set(s.user_id, {
          user_id: s.user_id,
          student_name: s.student_name,
          student_section: s.student_section,
          student_avatar: s.student_avatar,
          total_rating: s.rating_points,
          subjects_completed: 1,
          avg_accuracy: s.accuracy_pct,
          total_attempts: s.attempts,
        });
      } else {
        const nextCount = existing.subjects_completed + 1;
        existing.total_rating += s.rating_points;
        existing.avg_accuracy = Math.round(
          (existing.avg_accuracy * existing.subjects_completed + s.accuracy_pct) / nextCount
        );
        existing.subjects_completed = nextCount;
        existing.total_attempts += s.attempts;
      }
    }

    return Array.from(map.values()).sort(
      (a, b) => b.total_rating - a.total_rating || b.avg_accuracy - a.avg_accuracy
    );
  }, [scores]);

  const mySubjectRank = useMemo(() => {
    const idx = subjectLeaderboard.findIndex((row) => row.user_id === currentUser.id);
    return idx >= 0 ? idx + 1 : null;
  }, [subjectLeaderboard, currentUser.id]);

  const myOverallRank = useMemo(() => {
    const idx = overallLeaderboard.findIndex((row) => row.user_id === currentUser.id);
    return idx >= 0 ? idx + 1 : null;
  }, [overallLeaderboard, currentUser.id]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const correctTotal = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const finalAccuracy = questions.length ? Math.round((correctTotal / questions.length) * 100) : 0;

  return (
    <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            <Trophy className="h-3.5 w-3.5" />
            <span>{isBn ? 'এইচএসসি প্রো মক টেস্ট ও র‍্যাংকিং' : 'HSC Pro Mock Test & Leaderboard'}</span>
          </div>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
            {isBn
              ? 'বিষয়ভিত্তিক টাইমড কুইজ দিন ও লাইভ র‍্যাংক দেখুন'
              : 'Subject-Specific Timed Quizzes & Live Rank'}
          </h2>
          <p className="mt-1 text-xs text-zinc-500 max-w-2xl">
            {isBn
              ? 'টাইমার শেষ হওয়ার আগেই সঠিক উত্তর দিন, বিস্তারিত ব্যাখ্যা দেখুন এবং ব্যাচের লাইভ লিডারবোর্ডে শীর্ষ স্থান দখল করুন।'
              : 'Test your speed and accuracy under exam countdown pressure, inspect answer explanations, and climb the live batch leaderboard.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-right">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              {leaderboardScope === 'subject'
                ? isBn
                  ? 'বিষয়ভিত্তিক র‍্যাংক'
                  : 'Subject Rank'
                : isBn
                  ? 'সামগ্রিক র‍্যাংক'
                  : 'Overall Rank'}
            </p>
            <p className="font-mono text-lg font-bold text-violet-600 dark:text-violet-400 tabular-nums">
              {leaderboardScope === 'subject'
                ? mySubjectRank
                  ? `#${mySubjectRank}`
                  : isBn
                    ? 'তালিকাহীন'
                    : 'Unranked'
                : myOverallRank
                  ? `#${myOverallRank}`
                  : isBn
                    ? 'তালিকাহীন'
                    : 'Unranked'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        {/* LEFT COLUMN: QUIZ ARENA */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 sm:p-5 space-y-4">
          {phase === 'setup' && (
            <>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {isBn ? '১. HSC বিষয় নির্বাচন করুন' : '1. Choose HSC Subject'}
                </label>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {MOCK_TEST_SUBJECTS.map((subj) => {
                    const active = subj.id === selectedSubjectId;
                    const count =
                      subj.id === 'all_science'
                        ? Math.min(10, getQuestionsForSubject(subj.id).length)
                        : getQuestionsForSubject(subj.id).length;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => setSelectedSubjectId(subj.id)}
                        className={`rounded-xl border p-3 text-left transition-all ${
                          active
                            ? 'border-violet-500 bg-violet-600/10 dark:bg-violet-500/15 ring-1 ring-violet-500/40'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            {subj.stream}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-violet-600 dark:text-violet-400">
                            {count} Qs · {subj.defaultMinutes}m
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-bold text-zinc-950 dark:text-zinc-50">
                          {isBn ? subj.nameBn : subj.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    <Zap className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
                      <span>HSC Pro Speed Blitz Mode (+15% Rating Bonus)</span>
                      {!isPro && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-700 dark:text-amber-300">
                          PRO
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      40% tighter exam timer for higher speed-bonus points on the leaderboard.
                    </p>
                  </div>
                </div>

                {isPro ? (
                  <button
                    type="button"
                    onClick={() => setProBlitzMode((v) => !v)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors shrink-0 ${
                      proBlitzMode
                        ? 'bg-amber-500 text-white'
                        : 'border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    {proBlitzMode ? 'Blitz Active (1.15x)' : 'Enable Pro Blitz'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenMonetize}
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 shrink-0"
                  >
                    <Crown className="h-3.5 w-3.5" />
                    <span>Unlock Pro Blitz</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="text-xs text-zinc-500 space-y-0.5">
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {isBn ? 'নির্বাচিত বিষয়:' : 'Selected:'}{' '}
                    {isBn ? subjectConfig.nameBn : subjectConfig.name}
                  </p>
                  <p>
                    {selectedSubjectId === 'all_science'
                      ? isBn
                        ? '১০টি বাছাইকৃত প্রশ্ন'
                        : '10 randomized questions'
                      : isBn
                        ? `${availablePool.length}টি বোর্ড-স্ট্যান্ডার্ড প্রশ্ন`
                        : `${availablePool.length} curated board-style questions`}{' '}
                    ·{' '}
                    {proBlitzMode && isPro
                      ? `${formatClock(Math.max(90, Math.round(subjectConfig.defaultMinutes * 60 * 0.6)))} ${
                          isBn ? 'ব্লিটজ টাইমার' : 'Blitz Timer'
                        }`
                      : `${subjectConfig.defaultMinutes}:00 ${isBn ? 'স্ট্যান্ডার্ড টাইমার' : 'Standard Timer'}`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={startMockTest}
                  className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-violet-500 transition-colors"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{isBn ? 'মক টেস্ট শুরু করুন' : 'Start Timed Mock Test'}</span>
                </button>
              </div>
            </>
          )}

          {phase === 'running' && currentQuestion && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {isBn ? subjectConfig.nameBn : subjectConfig.name} ·{' '}
                    {isBn ? `প্রশ্ন ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} / ${questions.length}`}
                  </p>
                  <span className="text-[10px] font-medium text-zinc-500">
                    {currentQuestion.difficulty} · {answeredCount}/{questions.length}{' '}
                    {isBn ? 'টি উত্তর দেওয়া হয়েছে' : 'answered'}
                  </span>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold tabular-nums ${
                    secondsLeft <= 30
                      ? 'bg-red-500/15 text-red-600 dark:text-red-400 animate-pulse'
                      : 'bg-slate-900 text-cyan-300'
                  }`}
                >
                  <Timer className="h-4 w-4" />
                  <span>{formatClock(secondsLeft)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isCurrent = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-7 w-7 rounded-lg font-mono text-[11px] font-bold transition-colors ${
                        isCurrent
                          ? 'bg-violet-600 text-white'
                          : isAnswered
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                            : 'bg-white dark:bg-zinc-950 text-zinc-500 border border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4">
                <h3 className="text-sm sm:text-base font-semibold leading-6 text-zinc-950 dark:text-zinc-50">
                  {isBn ? currentQuestion.questionBn : currentQuestion.question}
                </h3>

                <div className="grid gap-2">
                  {(isBn ? currentQuestion.optionsBn : currentQuestion.options).map((opt, optIdx) => {
                    const chosen = answers[currentQuestion.id] === optIdx;
                    const letter = ['A', 'B', 'C', 'D'][optIdx];
                    return (
                      <button
                        key={`${currentQuestion.id}_${optIdx}`}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: optIdx,
                          }))
                        }
                        className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors ${
                          chosen
                            ? 'border-violet-500 bg-violet-600/10 text-violet-950 dark:text-violet-100 font-semibold'
                            : 'border-zinc-200 dark:border-zinc-800 hover:border-violet-400 text-zinc-700 dark:text-zinc-200'
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                            chosen
                              ? 'bg-violet-600 text-white'
                              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-medium disabled:opacity-40"
                >
                  {isBn ? 'পূর্ববর্তী' : 'Previous'}
                </button>

                <div className="flex items-center gap-2">
                  {currentIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                      className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900"
                    >
                      {isBn ? 'পরবর্তী প্রশ্ন' : 'Next Question'}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() =>
                      void finishQuiz(questions, answers, totalBudgetSec, secondsLeft, proBlitzMode)
                    }
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    {isBn
                      ? `জমা দিন (${answeredCount}/${questions.length})`
                      : `Submit Quiz (${answeredCount}/${questions.length})`}
                  </button>
                </div>
              </div>
            </div>
          )}

          {phase === 'results' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                      {isBn ? `${subjectConfig.nameBn} · ফলাফল সারাংশ` : `${subjectConfig.name} · Result Summary`}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold">
                      {isBn
                        ? `${correctTotal} / ${questions.length} সঠিক (${finalAccuracy}%)`
                        : `${correctTotal} / ${questions.length} Correct (${finalAccuracy}%)`}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300">
                      {isBn ? 'ব্যয়িত সময়:' : 'Time taken:'} {formatClock(timeTakenSec)} ·{' '}
                      {isBn ? 'অর্জিত রেটিং:' : 'Rating Earned:'}{' '}
                      <span className="font-mono font-bold text-amber-300">{lastEarnedRating} pts</span>
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={startMockTest}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{isBn ? 'আবার দিন' : 'Retake'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhase('setup')}
                      className="rounded-xl border border-white/20 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
                    >
                      {isBn ? 'বিষয় বদলান' : 'Change Subject'}
                    </button>
                  </div>
                </div>

                {submitting && (
                  <p className="mt-3 text-xs text-cyan-200">
                    {isBn ? 'লাইভ লিডারবোর্ডে স্কোর সংরক্ষণ করা হচ্ছে...' : 'Saving score to live leaderboard...'}
                  </p>
                )}
                {submitMessage && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-emerald-300">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>{submitMessage}</span>
                  </p>
                )}
                {submitError && (
                  <p className="mt-3 text-xs text-red-300">{submitError}</p>
                )}
              </div>

              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  const opts = isBn ? q.optionsBn : q.options;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                        )}
                        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {idx + 1}. {isBn ? q.questionBn : q.question}
                        </p>
                      </div>
                      <p className="text-[11px] pl-6 text-zinc-500">
                        {isBn ? 'আপনার উত্তর:' : 'Your answer:'}{' '}
                        <span className={isCorrect ? 'text-emerald-600 font-semibold' : 'text-red-500 font-semibold'}>
                          {chosen !== undefined ? opts[chosen] : isBn ? 'উত্তর দেওয়া হয়নি' : 'Not answered'}
                        </span>
                        {!isCorrect && (
                          <>
                            {' '}
                            · {isBn ? 'সঠিক উত্তর:' : 'Correct:'}{' '}
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                              {opts[q.correctIndex]}
                            </span>
                          </>
                        )}
                      </p>
                      <p className="text-[11px] pl-6 text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900 rounded-lg p-2">
                        <strong>{isBn ? 'ব্যাখ্যা:' : 'Explanation:'}</strong>{' '}
                        {isBn ? q.explanationBn : q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: LIVE LEADERBOARD */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Medal className="h-3.5 w-3.5" />
                <span>Live Batch Rankings</span>
              </p>
              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                {leaderboardScope === 'subject' ? `${subjectConfig.name} Top Ranks` : 'Overall Mock Champions'}
              </h3>
            </div>

            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-[11px]">
              <button
                type="button"
                onClick={() => setLeaderboardScope('subject')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  leaderboardScope === 'subject'
                    ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-500'
                }`}
              >
                By Subject
              </button>
              <button
                type="button"
                onClick={() => setLeaderboardScope('overall')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  leaderboardScope === 'overall'
                    ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-500'
                }`}
              >
                Overall
              </button>
            </div>
          </div>

          {loadingBoard ? (
            <p className="py-8 text-center text-xs text-zinc-500">Loading live leaderboard...</p>
          ) : leaderboardScope === 'subject' ? (
            subjectLeaderboard.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2">
                <Award className="h-6 w-6 text-violet-500 mx-auto" />
                <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  No scores yet for {subjectConfig.name}
                </p>
                <p className="text-[11px] text-zinc-500">
                  Be the first student in your batch to set the #1 benchmark!
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {subjectLeaderboard.slice(0, 20).map((row, index) => {
                  const isMe = row.user_id === currentUser.id;
                  return (
                    <div
                      key={row.id}
                      className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${
                        isMe
                          ? 'border-violet-500 bg-violet-500/10'
                          : 'border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                            index === 0
                              ? 'bg-amber-400 text-amber-950'
                              : index === 1
                                ? 'bg-slate-300 text-slate-900'
                                : index === 2
                                  ? 'bg-orange-300 text-orange-950'
                                  : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                          }`}
                        >
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                              {row.student_name} {isMe ? '(You)' : ''}
                            </p>
                            <MilestoneBadgePills
                              badges={milestoneMap.get(row.user_id) || []}
                              appLang={appLang}
                              maxVisible={2}
                            />
                          </div>
                          <p className="text-[10px] text-zinc-500 truncate flex items-center gap-1.5 mt-0.5">
                            <span>{row.student_section}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-0.5">
                              <Clock3 className="h-2.5 w-2.5" />
                              {formatClock(row.time_taken_sec)}
                            </span>
                            <span>·</span>
                            <span>{row.attempts}x</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                          {row.rating_points} pts
                        </p>
                        <p className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {row.best_score}/{row.total_questions} ({row.accuracy_pct}%)
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : overallLeaderboard.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2">
              <Trophy className="h-6 w-6 text-amber-500 mx-auto" />
              <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                Overall Leaderboard Waiting for Challengers
              </p>
              <p className="text-[11px] text-zinc-500">
                Complete any subject mock test to earn rating points across the batch.
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {overallLeaderboard.slice(0, 20).map((row, index) => {
                const isMe = row.user_id === currentUser.id;
                return (
                  <div
                    key={row.user_id}
                    className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${
                      isMe
                        ? 'border-violet-500 bg-violet-500/10'
                        : 'border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          index === 0
                            ? 'bg-amber-400 text-amber-950'
                            : index === 1
                              ? 'bg-slate-300 text-slate-900'
                              : index === 2
                                ? 'bg-orange-300 text-orange-950'
                                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                            {row.student_name} {isMe ? '(You)' : ''}
                          </p>
                          <MilestoneBadgePills
                            badges={milestoneMap.get(row.user_id) || []}
                            appLang={appLang}
                            maxVisible={2}
                          />
                        </div>
                        <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                          {row.student_section} · {row.subjects_completed}{' '}
                          {row.subjects_completed === 1 ? 'subject' : 'subjects'} · Avg {row.avg_accuracy}%
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                        {row.total_rating} pts
                      </p>
                      <p className="text-[10px] text-zinc-400">{row.total_attempts} tests</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
