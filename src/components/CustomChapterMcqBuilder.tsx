import {
  Clock,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  HSC_CHAPTER_QUESTIONS,
  type ChapterPracticeQuestion,
  type ChapterSubjectId,
} from '../data/hscChapterBank';
import {
  FULL_HSC_SYLLABUS_CHAPTERS,
  FULL_SYLLABUS_SUBJECTS,
  type FullSyllabusChapter,
} from '../data/hscFullSyllabusChapters';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { generateChapterAiMcqs } from '../lib/studyApi';

export interface CustomExamLaunchPayload {
  chapterId: string;
  title: string;
  titleBn: string;
  subjectId: ChapterSubjectId;
  questions: ChapterPracticeQuestion[];
  timed: boolean;
  totalSeconds: number;
  isAiGenerated: boolean;
}

interface RecentCustomExam {
  key: string;
  subjectId: ChapterSubjectId;
  paper: '1st Paper' | '2nd Paper' | 'Combined';
  chapterId: string;
  label: string;
  count: number;
  difficulty: 'easy' | 'board' | 'admission';
}

const RECENT_EXAMS_KEY = 'hsc_os_recent_custom_mcq_exams_v1';
const QUESTION_COUNTS = [5, 10, 15, 20, 25, 30] as const;

interface CustomChapterMcqBuilderProps {
  appLang: AppLanguage;
  onStartExam: (payload: CustomExamLaunchPayload) => void;
}

export function CustomChapterMcqBuilder({ appLang, onStartExam }: CustomChapterMcqBuilderProps) {
  const bn = appLang === 'bn';
  const [subjectId, setSubjectId] = useState<ChapterSubjectId>('physics');
  const [paper, setPaper] = useState<'1st Paper' | '2nd Paper' | 'Combined'>('1st Paper');
  const [chapterId, setChapterId] = useState<string>('p1-2');
  const [count, setCount] = useState<number>(10);
  const [timed, setTimed] = useState<boolean>(true);
  const [durationMinutes, setDurationMinutes] = useState<number>(10);
  const [autoTimerSynced, setAutoTimerSynced] = useState<boolean>(true);
  const [difficulty, setDifficulty] = useState<'easy' | 'board' | 'admission'>('board');
  const [sourceMode, setSourceMode] = useState<'ai' | 'mixed' | 'saved'>('ai');
  const [quizLang, setQuizLang] = useState<'bn' | 'en' | 'bi'>(bn ? 'bn' : 'en');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const [recentExams, setRecentExams] = useState<RecentCustomExam[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_EXAMS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RecentCustomExam[];
        if (Array.isArray(parsed)) return parsed.slice(0, 4);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Auto-sync timer default with MCQ count (1 min per MCQ)
  useEffect(() => {
    if (autoTimerSynced) {
      setDurationMinutes(count);
    }
  }, [count, autoTimerSynced]);

  const subjectMeta = useMemo(
    () => FULL_SYLLABUS_SUBJECTS.find((s) => s.id === subjectId) || FULL_SYLLABUS_SUBJECTS[0],
    [subjectId]
  );

  // Ensure valid paper for chosen subject
  useEffect(() => {
    if (!subjectMeta.papers.includes(paper)) {
      setPaper(subjectMeta.papers[0]);
    }
  }, [subjectMeta, paper]);

  const chaptersForSelection = useMemo(
    () =>
      FULL_HSC_SYLLABUS_CHAPTERS.filter(
        (c) => c.subjectId === subjectId && c.paper === (subjectMeta.papers.includes(paper) ? paper : subjectMeta.papers[0])
      ),
    [subjectId, paper, subjectMeta]
  );

  useEffect(() => {
    if (chaptersForSelection.length > 0 && !chaptersForSelection.some((c) => c.id === chapterId)) {
      setChapterId(chaptersForSelection[0].id);
    }
  }, [chaptersForSelection, chapterId]);

  const selectedChapter: FullSyllabusChapter | undefined = useMemo(
    () => chaptersForSelection.find((c) => c.id === chapterId) || chaptersForSelection[0],
    [chaptersForSelection, chapterId]
  );

  const savedMatchingQuestions = useMemo(() => {
    if (!selectedChapter) return [];
    if (selectedChapter.bankChapterId) {
      return HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === selectedChapter.bankChapterId);
    }
    return HSC_CHAPTER_QUESTIONS.filter((q) => q.subjectId === selectedChapter.subjectId);
  }, [selectedChapter]);

  const persistRecent = (entry: RecentCustomExam) => {
    const next = [entry, ...recentExams.filter((r) => r.key !== entry.key)].slice(0, 4);
    setRecentExams(next);
    try {
      localStorage.setItem(RECENT_EXAMS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const mapAiItemToPractice = (
    item: {
      id: string;
      question: string;
      options: [string, string, string, string];
      correctIndex: 0 | 1 | 2 | 3;
      explanation: string;
      formulaHint?: string;
    },
    ch: FullSyllabusChapter
  ): ChapterPracticeQuestion => ({
    id: item.id,
    subjectId: ch.subjectId,
    subjectLabel: subjectMeta.label,
    subjectLabelBn: subjectMeta.labelBn,
    paper: ch.paper,
    chapterId: ch.bankChapterId || ch.id,
    chapterName: `Ch ${ch.number}: ${ch.name}`,
    chapterNameBn: `অধ্যায় ${ch.number}: ${ch.nameBn}`,
    difficulty: difficulty === 'easy' ? 'Core' : difficulty === 'admission' ? 'Challenge' : 'Board',
    question: item.question,
    questionBn: item.question,
    options: item.options,
    optionsBn: item.options,
    correctIndex: item.correctIndex,
    explanation: item.explanation,
    explanationBn: item.explanation,
    formulaHint: item.formulaHint,
  });

  const handleLaunchExam = async (override?: RecentCustomExam) => {
    const targetChapter = override
      ? FULL_HSC_SYLLABUS_CHAPTERS.find((c) => c.id === override.chapterId) || selectedChapter
      : selectedChapter;
    if (!targetChapter) return;

    const targetCount = override ? override.count : count;
    const targetDiff = override ? override.difficulty : difficulty;
    const targetSubjectMeta =
      FULL_SYLLABUS_SUBJECTS.find((s) => s.id === targetChapter.subjectId) || subjectMeta;
    const totalSeconds = timed ? Math.max(60, (override ? override.count : durationMinutes) * 60) : 0;

    setError('');

    const titleEn = `${targetSubjectMeta.label} (${targetChapter.paper}) — Ch ${targetChapter.number}: ${targetChapter.name}`;
    const titleBn = `${targetSubjectMeta.labelBn} — অধ্যায় ${targetChapter.number}: ${targetChapter.nameBn}`;

    // Saved bank only
    if (sourceMode === 'saved' && !override) {
      const bankPool = targetChapter.bankChapterId
        ? HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === targetChapter.bankChapterId)
        : HSC_CHAPTER_QUESTIONS.filter((q) => q.subjectId === targetChapter.subjectId);
      const picked = bankPool.slice(0, targetCount);
      if (picked.length === 0) {
        setError(
          bn
            ? 'এই অধ্যায়ে সংরক্ষিত প্রশ্ন নেই। "AI Fresh" বেছে নিন!'
            : 'No saved questions for this exact chapter yet. Switch to AI Fresh!'
        );
        return;
      }
      persistRecent({
        key: `${targetChapter.id}:${targetCount}:${targetDiff}`,
        subjectId: targetChapter.subjectId,
        paper: targetChapter.paper,
        chapterId: targetChapter.id,
        label: `Ch ${targetChapter.number}: ${bn ? targetChapter.nameBn : targetChapter.name}`,
        count: targetCount,
        difficulty: targetDiff,
      });
      onStartExam({
        chapterId: targetChapter.bankChapterId || targetChapter.id,
        title: titleEn,
        titleBn,
        subjectId: targetChapter.subjectId,
        questions: picked,
        timed,
        totalSeconds: timed ? picked.length * 60 : 0,
        isAiGenerated: false,
      });
      return;
    }

    // AI Fresh or Mixed mode
    const bankSeed =
      sourceMode === 'mixed'
        ? (targetChapter.bankChapterId
            ? HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === targetChapter.bankChapterId)
            : []
          ).slice(0, Math.min(3, Math.floor(targetCount / 2)))
        : [];
    const needAiCount = Math.max(1, targetCount - bankSeed.length);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);

    try {
      const res = await generateChapterAiMcqs(
        {
          subject: targetSubjectMeta.label,
          paper: targetChapter.paper,
          chapterName: `Chapter ${targetChapter.number}: ${targetChapter.name} (${targetChapter.nameBn})`,
          count: needAiCount,
          difficulty: targetDiff,
          language: quizLang,
        },
        controller.signal
      );

      if (abortRef.current !== controller) return;

      const aiQuestions = res.questions.map((q) => mapAiItemToPractice(q, targetChapter));
      const finalQuestions = [...bankSeed, ...aiQuestions].slice(0, targetCount);

      persistRecent({
        key: `${targetChapter.id}:${targetCount}:${targetDiff}`,
        subjectId: targetChapter.subjectId,
        paper: targetChapter.paper,
        chapterId: targetChapter.id,
        label: `Ch ${targetChapter.number}: ${bn ? targetChapter.nameBn : targetChapter.name}`,
        count: targetCount,
        difficulty: targetDiff,
      });

      onStartExam({
        chapterId: targetChapter.bankChapterId || targetChapter.id,
        title: titleEn,
        titleBn,
        subjectId: targetChapter.subjectId,
        questions: finalQuestions,
        timed,
        totalSeconds,
        isAiGenerated: true,
      });
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg = err instanceof Error ? err.message : '';
      if (msg.toLowerCase().includes('sign in')) {
        setError(
          bn
            ? 'AI MCQ পরীক্ষা শুরু করতে আগে সাইন ইন করুন।'
            : 'Please sign in first to generate fresh AI MCQs.'
        );
      } else {
        setError(
          bn
            ? msg || 'AI MCQ তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।'
            : msg || 'Could not generate AI MCQs right now. Please try again.'
        );
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  };

  return (
    <div className="rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-50/80 via-white to-indigo-50/50 dark:from-violet-950/25 dark:via-zinc-950 dark:to-indigo-950/15 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
              {tLabel(
                appLang,
                'Custom Chapter-Wise AI MCQ Exam',
                'কাস্টম অধ্যায়ভিত্তিক AI MCQ পরীক্ষা'
              )}
            </h3>
            <p className="text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400">
              {tLabel(
                appLang,
                'Pick any Subject → Chapter → MCQ count. Time auto-sets to 1 min/MCQ and AI generates fresh board-standard questions.',
                'যেকোনো বিষয় → অধ্যায় → MCQ সংখ্যা বেছে নিন। সময় অটো সেট হবে (১ মিনিট/প্রশ্ন) এবং AI সাথে সাথে নতুন প্রশ্ন বানিয়ে পরীক্ষা নেবে।'
              )}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          <Zap className="h-3 w-3" />
          {bn ? 'ফাস্ট AI' : 'Fast AI'}
        </span>
      </div>

      {/* Step 1 & 2: Subject, Paper, Chapter */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-3">
          <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {bn ? '১. বিষয়' : '1. Subject'}
          </label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value as ChapterSubjectId)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {FULL_SYLLABUS_SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {bn ? s.labelBn : s.label}
              </option>
            ))}
          </select>
        </div>

        {subjectMeta.papers.length > 1 && (
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              {bn ? '২. পত্র' : '2. Paper'}
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              {subjectMeta.papers.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPaper(p)}
                  className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                    paper === p
                      ? 'bg-white dark:bg-zinc-950 text-violet-700 dark:text-violet-300 shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {p === '1st Paper' ? (bn ? '১ম পত্র' : '1st Paper') : bn ? '২য় পত্র' : '2nd Paper'}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={subjectMeta.papers.length > 1 ? 'sm:col-span-6' : 'sm:col-span-9'}>
          <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {subjectMeta.papers.length > 1
              ? bn
                ? '৩. অধ্যায় নির্বাচন করুন'
                : '3. Choose Chapter'
              : bn
                ? '২. অধ্যায় নির্বাচন করুন'
                : '2. Choose Chapter'}
          </label>
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {chaptersForSelection.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {bn
                  ? `অধ্যায় ${ch.number}: ${ch.nameBn}`
                  : `Ch ${ch.number}: ${ch.name}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Step 3: MCQ Count, Auto Timer, Difficulty, Source, Language */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
        <div className="md:col-span-4">
          <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {bn ? 'MCQ সংখ্যা' : 'MCQ Count'}
          </label>
          <div className="grid grid-cols-6 gap-1">
            {QUESTION_COUNTS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={`rounded-lg border py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  count === n
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-violet-400'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="flex items-center justify-between text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-violet-500" />
              {bn ? 'সময় (মিনিট)' : 'Time (min)'}
            </span>
            <button
              type="button"
              onClick={() => setTimed((v) => !v)}
              className="text-[10px] font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
            >
              {timed ? (bn ? 'অফ করুন' : 'Turn off') : bn ? 'চালু করুন' : 'Enable'}
            </button>
          </label>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={90}
              disabled={!timed}
              value={durationMinutes}
              onChange={(e) => {
                setAutoTimerSynced(false);
                const v = Math.min(90, Math.max(1, Number(e.target.value) || 1));
                setDurationMinutes(v);
              }}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100 disabled:opacity-45 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            {!autoTimerSynced && timed && (
              <button
                type="button"
                onClick={() => {
                  setAutoTimerSynced(true);
                  setDurationMinutes(count);
                }}
                title={bn ? 'অটো (১ মিনিট/প্রশ্ন)' : 'Reset to 1 min/MCQ'}
                className="shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-500 hover:text-violet-600 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {bn ? 'কঠিনতার স্তর' : 'Difficulty'}
          </label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'easy' | 'board' | 'admission')}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="easy">{bn ? 'সহজ (Core)' : 'Easy (Core)'}</option>
            <option value="board">{bn ? 'বোর্ড স্ট্যান্ডার্ড' : 'Board Standard'}</option>
            <option value="admission">{bn ? 'ভর্তি পরীক্ষা' : 'Admission Hard'}</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {bn ? 'প্রশ্নের উৎস ও ভাষা' : 'Source & Language'}
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={sourceMode}
              onChange={(e) => setSourceMode(e.target.value as 'ai' | 'mixed' | 'saved')}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-1.5 text-[11px] font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option value="ai">{bn ? 'AI নতুন' : 'AI Fresh'}</option>
              <option value="mixed">{bn ? 'মিক্সড' : 'Mixed'}</option>
              <option value="saved">
                {bn ? `সেভ (${savedMatchingQuestions.length})` : `Saved (${savedMatchingQuestions.length})`}
              </option>
            </select>
            <select
              value={quizLang}
              onChange={(e) => setQuizLang(e.target.value as 'bn' | 'en' | 'bi')}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-1.5 text-[11px] font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option value="bn">বাংলা</option>
              <option value="en">English</option>
              <option value="bi">Bilingual</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-rose-300/70 dark:border-rose-900/70 bg-rose-50/80 dark:bg-rose-950/30 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </p>
      )}

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-1">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
          {recentExams.length > 0 ? (
            <>
              <span className="font-semibold text-zinc-600 dark:text-zinc-300">
                {bn ? 'সাম্প্রতিক:' : 'Recent:'}
              </span>
              {recentExams.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  disabled={loading}
                  onClick={() => void handleLaunchExam(r)}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-600 cursor-pointer truncate max-w-[165px]"
                >
                  {r.label} ({r.count}Q)
                </button>
              ))}
            </>
          ) : (
            <span>
              {bn
                ? `ডিফল্ট সময়: ${timed ? `${durationMinutes} মিনিট` : 'আনটাইমড'} • ${count}টি প্রশ্ন`
                : `Exam setup: ${count} MCQs • ${timed ? `${durationMinutes} min timer` : 'Untimed'}`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {loading ? (
            <button
              type="button"
              onClick={stopGeneration}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer"
            >
              <Square className="h-3 w-3 fill-current" />
              <span>{bn ? 'থামান' : 'Cancel'}</span>
            </button>
          ) : null}

          <button
            type="button"
            disabled={loading}
            onClick={() => void handleLaunchExam()}
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-65 px-5 py-2 text-xs font-bold text-white shadow-sm cursor-pointer whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>{bn ? `${count}টি AI MCQ তৈরি হচ্ছে...` : `Generating ${count} MCQs...`}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>
                  {bn
                    ? sourceMode === 'saved'
                      ? 'পরীক্ষা শুরু করুন'
                      : `AI পরীক্ষা শুরু করুন (${count}টি)`
                    : sourceMode === 'saved'
                      ? `Start ${count}Q Test`
                      : `Start ${count}Q AI Exam`}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
