import {
  Atom,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Clock3,
  CloudOff,
  CloudUpload,
  Database,
  Play,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Wifi,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getAllMockTestQuestions,
  MOCK_TEST_SUBJECTS,
  type MockTestQuestion,
} from '../data/hscMockTestBank';
import { PUBLIC_MCQ_SETS } from '../data/publicSeoCatalog';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  getOfflineDbEngineLabel,
  loadOfflineAttemptsForUser,
  loadOrSeedOfflinePack,
  saveOfflineAttempt,
  saveOfflinePackToIndexedDb,
  summarizeOfflineQuizStats,
  updateOfflineAttemptSyncStatus,
  type OfflinePackStore,
  type OfflineQuizAttempt,
} from '../lib/offlineQuizDb';
import {
  findRelatedFormulas,
  findRelatedResources,
  navigateToFormula,
  navigateToResourceSection,
} from '../lib/mistakeLinks';
import { cacheAcademicHubOffline } from '../lib/pushClient';
import { submitMockTestScore } from '../lib/store';
import type { MockTestSubjectId, User } from '../types';

type OfflineSubjectFilter = MockTestSubjectId | 'all_subjects';
type OfflineQuizMode = 'practice' | 'exam';
type OfflineQuizPhase = 'setup' | 'running' | 'results';

function mapPublicSlugToSubjectId(slug: string): MockTestSubjectId {
  switch (slug) {
    case 'physics':
      return 'physics';
    case 'chemistry':
      return 'chemistry';
    case 'higher-math':
      return 'higher_math';
    case 'biology':
      return 'biology';
    case 'ict':
      return 'ict';
    default:
      return 'physics';
  }
}

function buildBundledOfflineQuestions(): MockTestQuestion[] {
  const base = getAllMockTestQuestions();
  const seenIds = new Set(base.map((q) => q.id));
  const seenPrompts = new Set(base.map((q) => q.question.trim().toLowerCase()));

  const extra: MockTestQuestion[] = [];
  for (const set of PUBLIC_MCQ_SETS) {
    const mappedSubject = mapPublicSlugToSubjectId(set.slug);
    for (const q of set.questions) {
      const normalizedPrompt = q.question.trim().toLowerCase();
      if (seenIds.has(q.id) || seenPrompts.has(normalizedPrompt)) continue;
      seenIds.add(q.id);
      seenPrompts.add(normalizedPrompt);
      extra.push({
        id: q.id,
        subjectId: mappedSubject,
        difficulty: 'Board Standard',
        question: q.question,
        questionBn: q.questionBn || q.question,
        options: q.options as [string, string, string, string],
        optionsBn: (q.optionsBn && q.optionsBn.length === 4
          ? q.optionsBn
          : q.options) as [string, string, string, string],
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        explanationBn: q.explanationBn || q.explanation,
      });
    }
  }

  return [...base, ...extra];
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60)
    .toString()
    .padStart(2, '0');
  const secs = (safe % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function shuffleQuestions(list: MockTestQuestion[]): MockTestQuestion[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface OfflineQuizPanelProps {
  currentUser: User;
  appLang?: AppLanguage;
}

export function OfflineQuizPanel({ currentUser, appLang = 'en' }: OfflineQuizPanelProps) {
  const isBn = appLang === 'bn';
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);

  const bundledSeed = useMemo(() => buildBundledOfflineQuestions(), []);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [storageEngine, setStorageEngine] = useState<'IndexedDB' | 'LocalStorage'>(() =>
    getOfflineDbEngineLabel()
  );
  const [pack, setPack] = useState<OfflinePackStore>(() => ({
    id: 'default_hsc_pack_v1',
    version: 1,
    cachedAt: new Date().toISOString(),
    questions: bundledSeed,
  }));
  const [cacheRefreshing, setCacheRefreshing] = useState(false);
  const [cacheNotice, setCacheNotice] = useState('');

  const [subjectFilter, setSubjectFilter] = useState<OfflineSubjectFilter>('all_subjects');
  const [mode, setMode] = useState<OfflineQuizMode>('practice');
  const [questionLimit, setQuestionLimit] = useState<'5' | '10' | 'all'>('10');
  const [shuffleOrder, setShuffleOrder] = useState(true);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const [phase, setPhase] = useState<OfflineQuizPhase>('setup');
  const [activeQuestions, setActiveQuestions] = useState<MockTestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [budgetSeconds, setBudgetSeconds] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [history, setHistory] = useState<OfflineQuizAttempt[]>([]);
  const [syncingQueue, setSyncingQueue] = useState(false);
  const [syncNotice, setSyncNotice] = useState('');

  const submittedRunRef = useRef(false);
  const startedAtMsRef = useRef(0);
  const syncingRef = useRef(false);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Hydrate question pack & attempt history from IndexedDB
  useEffect(() => {
    let active = true;
    void loadOrSeedOfflinePack(bundledSeed).then(({ pack: loadedPack, engine }) => {
      if (!active) return;
      setPack(loadedPack);
      setStorageEngine(engine);
    });
    return () => {
      active = false;
    };
  }, [bundledSeed]);

  useEffect(() => {
    let active = true;
    void loadOfflineAttemptsForUser(currentUser.id).then((attempts) => {
      if (active) {
        setHistory(attempts);
      }
    });
    return () => {
      active = false;
    };
  }, [currentUser.id]);

  const handleRefreshOfflineCache = useCallback(async () => {
    setCacheRefreshing(true);
    setCacheNotice('');
    const freshQuestions = buildBundledOfflineQuestions();
    const { pack: updated, engine } = await saveOfflinePackToIndexedDb(freshQuestions);
    setPack(updated);
    setStorageEngine(engine);
    const swOk = await cacheAcademicHubOffline();
    setCacheRefreshing(false);
    setCacheNotice(
      swOk
        ? t(
            `Offline quiz pack updated in ${engine} (${freshQuestions.length} MCQs + app assets cached).`,
            `${engine}-এ অফলাইন কুইজ প্যাক আপডেট হয়েছে (${freshQuestions.length}টি MCQ ও অ্যাসেট সংরক্ষিত)।`
          )
        : t(
            `Saved ${freshQuestions.length} MCQs in ${engine}.`,
            `${freshQuestions.length}টি MCQ ${engine}-এ সংরক্ষিত হয়েছে।`
          )
    );
  }, [appLang]);

  const subjectOptions = useMemo(() => {
    const counts: Record<string, number> = {
      all_subjects: pack.questions.length,
    };
    for (const s of MOCK_TEST_SUBJECTS) {
      if (s.id === 'all_science') {
        counts[s.id] = pack.questions.filter(
          (q) =>
            q.subjectId === 'physics' ||
            q.subjectId === 'chemistry' ||
            q.subjectId === 'higher_math' ||
            q.subjectId === 'biology' ||
            q.subjectId === 'ict'
        ).length;
      } else {
        counts[s.id] = pack.questions.filter((q) => q.subjectId === s.id).length;
      }
    }
    return [
      {
        id: 'all_subjects' as OfflineSubjectFilter,
        name: 'All HSC Subjects Mixed',
        nameBn: 'সকল HSC বিষয় মিশ্রিত',
        count: counts.all_subjects,
      },
      ...MOCK_TEST_SUBJECTS.map((s) => ({
        id: s.id as OfflineSubjectFilter,
        name: s.name,
        nameBn: s.nameBn,
        count: counts[s.id] || 0,
      })),
    ];
  }, [pack.questions]);

  const filteredPool = useMemo(() => {
    if (subjectFilter === 'all_subjects') return pack.questions;
    if (subjectFilter === 'all_science') {
      return pack.questions.filter(
        (q) =>
          q.subjectId === 'physics' ||
          q.subjectId === 'chemistry' ||
          q.subjectId === 'higher_math' ||
          q.subjectId === 'biology' ||
          q.subjectId === 'ict'
      );
    }
    return pack.questions.filter((q) => q.subjectId === subjectFilter);
  }, [pack.questions, subjectFilter]);

  const selectedSubjectMeta = useMemo(
    () => subjectOptions.find((s) => s.id === subjectFilter) || subjectOptions[0],
    [subjectFilter, subjectOptions]
  );

  const offlineStats = useMemo(() => summarizeOfflineQuizStats(history), [history]);
  const selectedSubjectBest = offlineStats.bestBySubject[subjectFilter];

  const finalizeQuiz = useCallback(
    async (
      quizQuestions: MockTestQuestion[],
      quizAnswers: Record<string, number>,
      quizMode: OfflineQuizMode,
      subj: OfflineSubjectFilter,
      subjName: string
    ) => {
      if (submittedRunRef.current || quizQuestions.length === 0) return;
      submittedRunRef.current = true;

      const spent = Math.max(1, Math.round((Date.now() - startedAtMsRef.current) / 1000));
      const correctCount = quizQuestions.reduce(
        (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      );
      const accuracyPct = Math.round((correctCount / quizQuestions.length) * 100);
      const syncEligible = subj !== 'all_subjects';

      const newAttempt: OfflineQuizAttempt = {
        id: `oq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        userId: currentUser.id,
        subjectId: subj,
        subjectName: subjName,
        mode: quizMode,
        score: correctCount,
        totalQuestions: quizQuestions.length,
        accuracyPct,
        timeTakenSec: spent,
        completedAt: new Date().toISOString(),
        wasOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
        syncStatus: syncEligible ? 'pending_sync' : 'local_only',
      };

      setElapsedSeconds(spent);
      setReviewFilter('all');
      setPhase('results');

      await saveOfflineAttempt(newAttempt);
      setHistory((prev) => [newAttempt, ...prev]);

      // If currently online and subject maps cleanly to leaderboard schema, auto-sync score
      if (typeof navigator !== 'undefined' && navigator.onLine && syncEligible) {
        try {
          const speedBonus =
            quizMode === 'exam' && budgetSeconds > 0
              ? Math.round((Math.max(0, secondsLeft) / budgetSeconds) * 120)
              : 0;
          const rating = accuracyPct * 10 + (correctCount > 0 ? speedBonus : 0);
          await submitMockTestScore(currentUser, {
            subject_id: subj as MockTestSubjectId,
            subject_name: subjName,
            score: correctCount,
            total_questions: quizQuestions.length,
            accuracy_pct: accuracyPct,
            time_taken_sec: spent,
            rating_points: rating,
          });
          await updateOfflineAttemptSyncStatus(currentUser.id, [newAttempt.id], 'synced');
          setHistory((prev) =>
            prev.map((item) =>
              item.id === newAttempt.id ? { ...item, syncStatus: 'synced' } : item
            )
          );
        } catch {
          // Keep as pending_sync silently so offline/flaky network never throws in UI
        }
      }
    },
    [budgetSeconds, currentUser, secondsLeft]
  );

  // Exam timer countdown
  useEffect(() => {
    if (phase !== 'running' || mode !== 'exam') return;
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          void finalizeQuiz(
            activeQuestions,
            answers,
            mode,
            subjectFilter,
            selectedSubjectMeta.name
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [
    activeQuestions,
    answers,
    finalizeQuiz,
    mode,
    phase,
    selectedSubjectMeta.name,
    subjectFilter,
  ]);

  const startOfflineQuiz = () => {
    if (filteredPool.length === 0) return;
    const ordered = shuffleOrder ? shuffleQuestions(filteredPool) : [...filteredPool];
    const cap =
      questionLimit === '5' ? 5 : questionLimit === '10' ? 10 : ordered.length;
    const chosen = ordered.slice(0, Math.min(cap, ordered.length));

    submittedRunRef.current = false;
    startedAtMsRef.current = Date.now();
    const totalSec = chosen.length * 45;
    setActiveQuestions(chosen);
    setCurrentIndex(0);
    setAnswers({});
    setRevealedIds({});
    setBudgetSeconds(totalSec);
    setSecondsLeft(totalSec);
    setElapsedSeconds(0);
    setSyncNotice('');
    setReviewFilter('all');
    setPhase('running');
  };

  const startWrongOnlyQuiz = () => {
    const wrong = activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
    if (wrong.length === 0) return;
    submittedRunRef.current = false;
    startedAtMsRef.current = Date.now();
    const totalSec = wrong.length * 45;
    setActiveQuestions(wrong);
    setCurrentIndex(0);
    setAnswers({});
    setRevealedIds({});
    setBudgetSeconds(totalSec);
    setSecondsLeft(totalSec);
    setElapsedSeconds(0);
    setSyncNotice('');
    setReviewFilter('all');
    setPhase('running');
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    if (mode === 'practice') {
      setRevealedIds((prev) => ({ ...prev, [questionId]: true }));
    }
  };

  const pendingSyncCount = useMemo(
    () => history.filter((item) => item.syncStatus === 'pending_sync').length,
    [history]
  );

  const syncPendingAttempts = useCallback(
    async (silent = false) => {
      if (!isOnline || syncingRef.current || pendingSyncCount === 0) return;
      syncingRef.current = true;
      setSyncingQueue(true);
      if (!silent) setSyncNotice('');

      const syncedIds: string[] = [];
      for (const attempt of history) {
        if (attempt.syncStatus !== 'pending_sync' || attempt.subjectId === 'all_subjects') {
          continue;
        }
        try {
          const rating = attempt.accuracyPct * 10 + (attempt.score > 0 ? 40 : 0);
          await submitMockTestScore(currentUser, {
            subject_id: attempt.subjectId as MockTestSubjectId,
            subject_name: attempt.subjectName,
            score: attempt.score,
            total_questions: attempt.totalQuestions,
            accuracy_pct: attempt.accuracyPct,
            time_taken_sec: attempt.timeTakenSec,
            rating_points: rating,
          });
          syncedIds.push(attempt.id);
        } catch {
          // Leave remaining items queued in IndexedDB
        }
      }

      if (syncedIds.length > 0) {
        await updateOfflineAttemptSyncStatus(currentUser.id, syncedIds, 'synced');
        const idSet = new Set(syncedIds);
        setHistory((prev) =>
          prev.map((item) => (idSet.has(item.id) ? { ...item, syncStatus: 'synced' } : item))
        );
      }

      setSyncingQueue(false);
      syncingRef.current = false;

      if (syncedIds.length > 0) {
        setSyncNotice(
          t(
            `Auto-synced ${syncedIds.length} cached score(s) from ${storageEngine}.`,
            `${storageEngine} থেকে ${syncedIds.length}টি অফলাইন স্কোর স্বয়ংক্রিয়ভাবে সিঙ্ক হয়েছে।`
          )
        );
      } else if (!silent) {
        setSyncNotice(
          t(
            `Could not sync right now. Attempts remain safely cached in ${storageEngine}.`,
            `এখন সিঙ্ক করা যায়নি। আপনার ফলাফল ${storageEngine}-এ সুরক্ষিত আছে।`
          )
        );
      }
    },
    [appLang, currentUser, history, isOnline, pendingSyncCount, storageEngine]
  );

  // Automatic background sync of queued IndexedDB scores when connectivity returns
  useEffect(() => {
    if (isOnline && pendingSyncCount > 0 && phase === 'setup') {
      void syncPendingAttempts(true);
    }
  }, [isOnline, pendingSyncCount, phase, syncPendingAttempts]);

  const activeQuestion = activeQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const correctTotal = useMemo(
    () =>
      activeQuestions.reduce(
        (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      ),
    [activeQuestions, answers]
  );

  const reviewQuestions = useMemo(() => {
    if (reviewFilter === 'wrong') {
      return activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
    }
    return activeQuestions;
  }, [activeQuestions, answers, reviewFilter]);

  const wrongConceptMap = useMemo(() => {
    if (phase !== 'results') return [];
    const seen = new Set<string>();
    const out: Array<{ id: string; title: string; banglaTitle?: string; subject: string }> = [];
    for (const q of activeQuestions) {
      if (answers[q.id] === q.correctIndex) continue;
      const related = findRelatedFormulas({
        subject: q.subjectId,
        question: `${q.question} ${q.questionBn}`,
        explanation: `${q.explanation} ${q.explanationBn}`,
        limit: 2,
      });
      for (const f of related) {
        if (seen.has(f.id)) continue;
        seen.add(f.id);
        out.push({ id: f.id, title: f.title, banglaTitle: f.banglaTitle, subject: f.subject });
      }
    }
    return out.slice(0, 6);
  }, [activeQuestions, answers, phase]);

  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5">
      {/* Header & Offline Readiness Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <BookOpenCheck className="h-4 w-4 text-emerald-500" />
            <p className="font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {t('Offline Quiz Vault', 'অফলাইন কুইজ ভল্ট')}
            </p>
            <span className="text-zinc-400">·</span>
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                isOnline
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              {isOnline
                ? t(`Online · ${storageEngine} Ready`, `অনলাইন · ${storageEngine} প্রস্তুত`)
                : t(`Offline Mode · ${storageEngine}`, `অফলাইন মোড · ${storageEngine}`)}
            </span>
          </div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            {t('Pre-Cached HSC MCQs & Practice Tests', 'অফলাইন MCQ ও প্র্যাকটিস টেস্ট')}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {t(
              `Practice board MCQs anytime without steady internet. Questions and scores cache locally in ${storageEngine} and auto-sync when online.`,
              `দুর্বল বা ইন্টারনেটহীন অবস্থায়ও বোর্ড-মানের MCQ অনুশীলন করুন। প্রশ্ন ও স্কোর ${storageEngine}-এ সংরক্ষিত থাকে ও অনলাইন হলে সিঙ্ক হয়।`
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-right">
            <div className="flex items-center justify-end gap-1.5 text-[11px] font-medium text-zinc-500">
              <Database className="h-3.5 w-3.5 text-emerald-500" />
              <span>{storageEngine}</span>
            </div>
            <p className="font-mono text-xs font-bold tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5">
              {pack.questions.length} {t('MCQs Cached', 'টি MCQ সংরক্ষিত')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleRefreshOfflineCache()}
            disabled={cacheRefreshing}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${cacheRefreshing ? 'animate-spin' : ''}`} />
            {cacheRefreshing
              ? t('Caching...', 'সংরক্ষণ হচ্ছে...')
              : t('Refresh Offline Pack', 'অফলাইন প্যাক রিফ্রেশ')}
          </button>
        </div>
      </div>

      {cacheNotice && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-700 dark:text-emerald-300">
          {cacheNotice}
        </div>
      )}

      {/* PHASE 1: SETUP */}
      {phase === 'setup' && (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1.5 text-xs">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                  {t('Subject Pack', 'বিষয় নির্বাচন')}
                </span>
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value as OfflineSubjectFilter)}
                  className="min-h-[44px] w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none"
                >
                  {subjectOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {(isBn ? opt.nameBn : opt.name)} ({opt.count} Qs)
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-xs">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                  {t('Question Count', 'প্রশ্নের সংখ্যা')}
                </span>
                <select
                  value={questionLimit}
                  onChange={(e) => setQuestionLimit(e.target.value as '5' | '10' | 'all')}
                  className="min-h-[44px] w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none"
                >
                  <option value="5">{t('5 Questions (Quick Drill)', '৫টি প্রশ্ন (দ্রুত অনুশীলন)')}</option>
                  <option value="10">{t('10 Questions (Practice Set)', '১০টি প্রশ্ন (প্র্যাকটিস সেট)')}</option>
                  <option value="all">
                    {t(`All Available (${filteredPool.length} Qs)`, `সব প্রশ্ন (${filteredPool.length}টি)`)}
                  </option>
                </select>
              </label>
            </div>

            {selectedSubjectBest && (
              <p className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                {t('Cached Best for Selection:', 'নির্বাচিত বিষয়ে সর্বোচ্চ স্কোর:')}{' '}
                <strong className="text-emerald-600 dark:text-emerald-400">
                  {selectedSubjectBest.score}/{selectedSubjectBest.totalQuestions} ({selectedSubjectBest.accuracyPct}%)
                </strong>
              </p>
            )}

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {t('Quiz Mode', 'কুইজ মোড')}
              </span>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`min-h-[44px] rounded-xl border p-3 text-left transition-colors ${
                    mode === 'practice'
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }`}
                >
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {t('Study Practice (Untimed)', 'স্টাডি প্র্যাকটিস (সময়সীমাহীন)')}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {t(
                      'See right/wrong answer and full board explanation right after tapping an option.',
                      'উত্তর দেওয়ার সাথে সাথেই সঠিক উত্তর ও বোর্ড ব্যাখ্যা দেখুন।'
                    )}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('exam')}
                  className={`min-h-[44px] rounded-xl border p-3 text-left transition-colors ${
                    mode === 'exam'
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }`}
                >
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {t('Timed Exam Drill', 'টাইমড এক্সাম ডিল')}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {t(
                      '45 sec per MCQ with live countdown clock and complete answer review at submission.',
                      'প্রতি প্রশ্নে ৪৫ সেকেন্ড সময়সীমা এবং শেষে পূর্ণাঙ্গ ফলাফল পর্যালোচনা।'
                    )}
                  </p>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="min-h-[44px] inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shuffleOrder}
                  onChange={(e) => setShuffleOrder(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
                />
                <Shuffle className="h-3.5 w-3.5 text-zinc-400" />
                <span>{t('Shuffle question order', 'প্রশ্নের ক্রম পরিবর্তন করুন')}</span>
              </label>

              <button
                type="button"
                disabled={filteredPool.length === 0}
                onClick={startOfflineQuiz}
                className="min-h-[44px] btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white transition-colors disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" />
                {t('Start Offline Quiz', 'অফলাইন কুইজ শুরু করুন')}
              </button>
            </div>
          </div>

          {/* Local IndexedDB Attempts & Sync Panel */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                  {t('Cached Quiz Scores', 'সংরক্ষিত কুইজ স্কোর')}
                </p>
                {offlineStats.totalAttempts > 0 && (
                  <p className="font-mono text-[11px] tabular-nums text-zinc-500 mt-0.5">
                    {offlineStats.totalAttempts} {t('runs', 'বার')} · {offlineStats.averageAccuracyPct}% {t('avg', 'গড়')} · {offlineStats.bestAccuracyPct}% {t('best', 'সেরা')}
                  </p>
                )}
              </div>
              {pendingSyncCount > 0 && (
                <button
                  type="button"
                  disabled={!isOnline || syncingQueue}
                  onClick={() => void syncPendingAttempts(false)}
                  className="min-h-[36px] inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-400 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors"
                >
                  <CloudUpload className="h-3 w-3" />
                  {syncingQueue
                    ? t('Syncing...', 'সিঙ্ক হচ্ছে...')
                    : t(`Sync (${pendingSyncCount})`, `সিঙ্ক (${pendingSyncCount})`)}
                </button>
              )}
            </div>

            {syncNotice && (
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400">{syncNotice}</p>
            )}

            {history.length === 0 ? (
              <p className="text-xs text-zinc-500 py-6 text-center">
                {t(
                  `No quiz scores cached in ${storageEngine} yet. Start a drill to track accuracy offline.`,
                  `${storageEngine}-এ এখনো কোনো কুইজ স্কোর সংরক্ষিত নেই। অনুশীলন শুরু করুন।`
                )}
              </p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {history.slice(0, 12).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                        {item.subjectName}
                      </p>
                      <p className="text-[10px] text-zinc-500 flex items-center gap-1.5 mt-0.5">
                        <span>{item.mode === 'exam' ? t('Timed', 'টাইমড') : t('Practice', 'প্র্যাকটিস')}</span>
                        <span>·</span>
                        <span>
                          {item.syncStatus === 'synced'
                            ? t('Synced', 'সিঙ্কড')
                            : item.syncStatus === 'pending_sync'
                            ? t('Queued', 'অপেক্ষমাণ')
                            : t('Local', 'লোকাল')}
                        </span>
                        {item.wasOffline && (
                          <>
                            <span>·</span>
                            <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400">
                              <CloudOff className="h-2.5 w-2.5" />
                              {t('Offline', 'অফলাইন')}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                    <div className="text-right shrink-0 font-mono tabular-nums">
                      <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {item.score}/{item.totalQuestions}
                      </p>
                      <p className="text-[10px] text-zinc-500">{item.accuracyPct}%</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 2: RUNNING QUIZ */}
      {phase === 'running' && activeQuestion && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 px-4 py-3 border border-zinc-200 dark:border-zinc-800">
            <div className="space-y-0.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {isBn ? selectedSubjectMeta.nameBn : selectedSubjectMeta.name}
              </p>
              <p className="text-xs font-mono font-semibold tabular-nums text-zinc-600 dark:text-zinc-300">
                {t('Question', 'প্রশ্ন')} {currentIndex + 1} / {activeQuestions.length} ·{' '}
                {t('Answered', 'উত্তরিত')} {answeredCount}/{activeQuestions.length}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {mode === 'exam' && (
                <div
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold tabular-nums ${
                    secondsLeft <= 30
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                      : 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  <Clock3 className="h-3.5 w-3.5" />
                  {formatClock(secondsLeft)}
                </div>
              )}
              <button
                type="button"
                onClick={() =>
                  void finalizeQuiz(
                    activeQuestions,
                    answers,
                    mode,
                    subjectFilter,
                    selectedSubjectMeta.name
                  )
                }
                className="min-h-[40px] rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-1.5 text-xs font-bold hover:opacity-90"
              >
                {t('Finish Quiz', 'কুইজ শেষ করুন')}
              </button>
            </div>
          </div>

          {/* Progress strip */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full bg-emerald-500 transition-all"
              style={{
                width: `${Math.round(((currentIndex + 1) / activeQuestions.length) * 100)}%`,
              }}
            />
          </div>

          {/* Active Question Card */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                {activeQuestion.difficulty}
              </span>
              <span className="text-[11px] font-mono text-zinc-400">#{activeQuestion.id}</span>
            </div>

            <h3 className="text-sm sm:text-base font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100">
              {isBn ? activeQuestion.questionBn : activeQuestion.question}
            </h3>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {(isBn ? activeQuestion.optionsBn : activeQuestion.options).map((optText, idx) => {
                const selected = answers[activeQuestion.id] === idx;
                const isRevealed = Boolean(revealedIds[activeQuestion.id]);
                const isCorrect = idx === activeQuestion.correctIndex;

                let btnClass =
                  'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-500/60';
                if (isRevealed) {
                  if (isCorrect) {
                    btnClass =
                      'border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200';
                  } else if (selected) {
                    btnClass =
                      'border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200';
                  }
                } else if (selected) {
                  btnClass =
                    'border-violet-500 bg-violet-500/10 text-violet-900 dark:text-violet-100';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(activeQuestion.id, idx)}
                    className={`min-h-[44px] flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs transition-colors ${btnClass}`}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-[11px] font-bold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed">{optText}</span>
                  </button>
                );
              })}
            </div>

            {mode === 'practice' && revealedIds[activeQuestion.id] && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 text-xs space-y-1">
                <p className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  {answers[activeQuestion.id] === activeQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {t('Correct!', 'সঠিক উত্তর!')}
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-rose-500" />
                      <span className="text-rose-600 dark:text-rose-300">
                        {t(
                          `Correct answer: Option ${String.fromCharCode(65 + activeQuestion.correctIndex)}`,
                          `সঠিক উত্তর: অপশন ${String.fromCharCode(65 + activeQuestion.correctIndex)}`
                        )}
                      </span>
                    </>
                  )}
                </p>
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {isBn ? activeQuestion.explanationBn : activeQuestion.explanation}
                </p>
                {answers[activeQuestion.id] !== activeQuestion.correctIndex && (() => {
                  const fLinks = findRelatedFormulas({
                    subject: activeQuestion.subjectId,
                    question: `${activeQuestion.question} ${activeQuestion.questionBn}`,
                    explanation: `${activeQuestion.explanation} ${activeQuestion.explanationBn}`,
                    limit: 2,
                  });
                  const rLinks = findRelatedResources({
                    subject: activeQuestion.subjectId,
                    question: `${activeQuestion.question} ${activeQuestion.explanation}`,
                    limit: 1,
                  });
                  if (fLinks.length === 0 && rLinks.length === 0) return null;
                  return (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-emerald-500/20">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                        {t('Revise Next:', 'সংশ্লিষ্ট সূত্র ও নোট:')}
                      </span>
                      {fLinks.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => navigateToFormula(f.title)}
                          className="inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 cursor-pointer"
                        >
                          <Atom className="h-3 w-3 shrink-0" />
                          <span className="truncate max-w-[180px]">
                            {isBn && f.banglaTitle ? f.banglaTitle : f.title}
                          </span>
                        </button>
                      ))}
                      {rLinks.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => navigateToResourceSection(r.kind)}
                          className="inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer"
                        >
                          <BookOpen className="h-3 w-3 shrink-0" />
                          <span className="truncate max-w-[180px]">{r.title}</span>
                        </button>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Question Palette & Prev/Next */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {activeQuestions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-8 w-8 rounded-lg font-mono text-[11px] font-bold transition-colors ${
                      isCurrent
                        ? 'bg-emerald-600 text-white'
                        : isAnswered
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
              >
                {t('Previous', 'পূর্ববর্তী')}
              </button>
              {currentIndex < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))}
                  className="min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  {t('Next', 'পরবর্তী')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    void finalizeQuiz(
                      activeQuestions,
                      answers,
                      mode,
                      subjectFilter,
                      selectedSubjectMeta.name
                    )
                  }
                  className="min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white"
                >
                  {t('Submit & Review', 'জমা দিন ও পর্যালোচনা')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: RESULTS & FULL REVIEW */}
      {phase === 'results' && (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4">
              <p className="text-xs text-zinc-500">{t('Score Cached', 'সংরক্ষিত স্কোর')}</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {correctTotal} / {activeQuestions.length}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4">
              <p className="text-xs text-zinc-500">{t('Accuracy', 'সঠিকতার হার')}</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
                {activeQuestions.length > 0
                  ? Math.round((correctTotal / activeQuestions.length) * 100)
                  : 0}
                %
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4">
              <p className="text-xs text-zinc-500">{t('Time Taken', 'ব্যয়িত সময়')}</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
                {formatClock(elapsedSeconds)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-base font-bold">
                {t('Answer Breakdown & Explanations', 'উত্তর বিশ্লেষণ ও ব্যাখ্যা')}
              </h3>
              <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                    reviewFilter === 'all'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {t('All', 'সব')} ({activeQuestions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('wrong')}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                    reviewFilter === 'wrong'
                      ? 'bg-rose-600 text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {t('Wrong Only', 'শুধু ভুল')} ({activeQuestions.length - correctTotal})
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {activeQuestions.length - correctTotal > 0 && (
                <button
                  type="button"
                  onClick={startWrongOnlyQuiz}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t(
                    `Retry Wrong (${activeQuestions.length - correctTotal})`,
                    `ভুলগুলো আবার দিন (${activeQuestions.length - correctTotal})`
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={startOfflineQuiz}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t('Retake Offline Quiz', 'পুনরায় দিন')}
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold cursor-pointer"
              >
                {t('Change Subject', 'বিষয় পরিবর্তন')}
              </button>
            </div>
          </div>

          {wrongConceptMap.length > 0 && (
            <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-3.5 space-y-2">
              <p className="text-xs font-bold text-violet-700 dark:text-violet-300 flex items-center gap-1.5">
                <Atom className="h-3.5 w-3.5" />
                <span>
                  {t(
                    'Weak Concept Links — Jump Straight to Formulas to Revise',
                    'দুর্বল টপিকের সূত্র — সরাসরি রিভিশন করতে ক্লিক করুন'
                  )}
                </span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {wrongConceptMap.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => navigateToFormula(f.title)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-white dark:bg-zinc-950 hover:border-violet-500 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                  >
                    <Atom className="h-3 w-3 text-violet-500 shrink-0" />
                    <span>{isBn && f.banglaTitle ? f.banglaTitle : f.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {reviewQuestions.length === 0 ? (
            <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {t(
                'Perfect score! Zero wrong answers in this offline quiz.',
                'শতভাগ সঠিক! এই অফলাইন কুইজে কোনো ভুল উত্তর নেই।'
              )}
            </p>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {reviewQuestions.map((q, idx) => {
                const userPick = answers[q.id];
                const isCorrect = userPick === q.correctIndex;
                const opts = isBn ? q.optionsBn : q.options;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed">
                        {idx + 1}. {isBn ? q.questionBn : q.question}
                      </p>
                      <span
                        className={`shrink-0 font-mono text-[11px] font-bold ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? t('Correct', 'সঠিক') : t('Wrong', 'ভুল')}
                      </span>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {t('Your pick:', 'আপনার উত্তর:')}{' '}
                      <span className="font-semibold">
                        {userPick !== undefined ? opts[userPick] : t('Skipped', 'উত্তর দেওয়া হয়নি')}
                      </span>{' '}
                      · {t('Correct:', 'সঠিক:')}{' '}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {opts[q.correctIndex]}
                      </span>
                    </p>
                    <p className="rounded-lg bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {isBn ? q.explanationBn : q.explanation}
                    </p>
                    {!isCorrect && (() => {
                      const fLinks = findRelatedFormulas({
                        subject: q.subjectId,
                        question: `${q.question} ${q.questionBn}`,
                        explanation: `${q.explanation} ${q.explanationBn}`,
                        limit: 2,
                      });
                      const rLinks = findRelatedResources({
                        subject: q.subjectId,
                        question: `${q.question} ${q.explanation}`,
                        limit: 1,
                      });
                      if (fLinks.length === 0 && rLinks.length === 0) return null;
                      return (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                            {t('Linked Study Material:', 'সংশ্লিষ্ট সূত্র ও নোট:')}
                          </span>
                          {fLinks.map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => navigateToFormula(f.title)}
                              className="inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 cursor-pointer"
                            >
                              <Atom className="h-3 w-3 shrink-0" />
                              <span className="truncate max-w-[180px]">
                                {isBn && f.banglaTitle ? f.banglaTitle : f.title}
                              </span>
                            </button>
                          ))}
                          {rLinks.map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => navigateToResourceSection(r.kind)}
                              className="inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer"
                            >
                              <BookOpen className="h-3 w-3 shrink-0" />
                              <span className="truncate max-w-[180px]">{r.title}</span>
                            </button>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
