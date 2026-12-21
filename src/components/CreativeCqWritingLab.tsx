import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Loader2,
  PenTool,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  COMMERCE_HUMANITIES_MCQ_BANK,
  HSC_BOARD_CQ_ARCHIVE,
  type BoardCqArchiveItem,
} from '../data/hscBoardCqArchive';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  generateCreativeCq,
  gradeCreativeCq,
  streamWritingCheck,
  type CqGradeResult,
  type CreativeCqQuestion,
} from '../lib/studyApi';
import { RichMathText } from './RichMathText';

type LabTab = 'cq' | 'writing' | 'commerce_humanities';

export interface CqWritingLaunchRequest {
  tab: LabTab;
  tick: number;
}

const CQ_SUBJECTS = [
  { id: 'Physics', label: 'Physics', labelBn: 'পদার্থবিজ্ঞান', papers: ['1st Paper', '2nd Paper'] },
  { id: 'Chemistry', label: 'Chemistry', labelBn: 'রসায়ন', papers: ['1st Paper', '2nd Paper'] },
  { id: 'Higher Math', label: 'Higher Math', labelBn: 'উচ্চতর গণিত', papers: ['1st Paper', '2nd Paper'] },
  { id: 'Biology', label: 'Biology', labelBn: 'জীববিজ্ঞান', papers: ['1st Paper', '2nd Paper'] },
  { id: 'ICT', label: 'ICT', labelBn: 'তথ্য ও যোগাযোগ প্রযুক্তি', papers: ['Combined'] },
  { id: 'Accounting', label: 'Accounting', labelBn: 'হিসাববিজ্ঞান', papers: ['1st Paper', '2nd Paper'] },
  { id: 'Economics', label: 'Economics', labelBn: 'অর্থনীতি', papers: ['1st Paper', '2nd Paper'] },
  { id: 'Bangla', label: 'Bangla', labelBn: 'বাংলা', papers: ['1st Paper', '2nd Paper'] },
] as const;

const ENGLISH_WRITING_TYPES = [
  'Paragraph',
  'Composition / Essay',
  'Formal Letter / Application',
  'Email',
  'Report Writing',
  'Summary',
  'Dialogue',
];

const BANGLA_WRITING_TYPES = [
  'রচনা (Essay)',
  'প্রতিবেদন (Report)',
  'আবেদনপত্র (Application)',
  'ভাষণ (Speech)',
  'ভাবসম্প্রসারণ',
  'সারাংশ / সারমর্ম',
  'দিনলিপি / সংলাপ',
];

interface CreativeCqWritingLabProps {
  appLang: AppLanguage;
  launchRequest?: CqWritingLaunchRequest | null;
}

export function CreativeCqWritingLab({ appLang, launchRequest }: CreativeCqWritingLabProps) {
  const bn = appLang === 'bn';
  const [activeTab, setActiveTab] = useState<LabTab>('cq');

  // --- CQ Practice State ---
  const [cqSubject, setCqSubject] = useState<string>('Physics');
  const [cqPaper, setCqPaper] = useState<string>('1st Paper');
  const [cqChapter, setCqChapter] = useState<string>('Dynamics & Projectile');
  const [cqDifficulty, setCqDifficulty] = useState<'board' | 'hard'>('board');
  const [activeCq, setActiveCq] = useState<CreativeCqQuestion>(() => {
    const first = HSC_BOARD_CQ_ARCHIVE[0];
    return {
      id: first.id,
      subject: first.subject,
      paper: first.paper,
      chapterName: first.chapterName,
      boardTag: bn ? first.boardTagBn : first.boardTag,
      title: bn ? first.titleBn : first.title,
      stem: bn ? first.stemBn : first.stem,
      partK: bn ? first.partKBn : first.partK,
      partKh: bn ? first.partKhBn : first.partKh,
      partG: bn ? first.partGBn : first.partG,
      partGh: bn ? first.partGhBn : first.partGh,
      formulaHint: first.formulaHint,
      keyAnswerG: bn ? first.keyAnswerGBn : first.keyAnswerG,
      keyAnswerGh: bn ? first.keyAnswerGhBn : first.keyAnswerGh,
    };
  });
  const [archiveMatchId, setArchiveMatchId] = useState<string | null>(HSC_BOARD_CQ_ARCHIVE[0].id);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [ansK, setAnsK] = useState('');
  const [ansKh, setAnsKh] = useState('');
  const [ansG, setAnsG] = useState('');
  const [ansGh, setAnsGh] = useState('');
  const [cqGenLoading, setCqGenLoading] = useState(false);
  const [cqGradeLoading, setCqGradeLoading] = useState(false);
  const [cqError, setCqError] = useState('');
  const [cqGrade, setCqGrade] = useState<CqGradeResult | null>(null);
  const cqAbortRef = useRef<AbortController | null>(null);

  // --- Essay & Writing Checker State ---
  const [writingLang, setWritingLang] = useState<'en' | 'bn'>(bn ? 'bn' : 'en');
  const [writingType, setWritingType] = useState<string>(
    bn ? BANGLA_WRITING_TYPES[0] : ENGLISH_WRITING_TYPES[0]
  );
  const [writingTopic, setWritingTopic] = useState('');
  const [writingDraft, setWritingDraft] = useState('');
  const [writingFeedback, setWritingFeedback] = useState('');
  const [writingLoading, setWritingLoading] = useState(false);
  const [writingError, setWritingError] = useState('');
  const writingAbortRef = useRef<AbortController | null>(null);

  // --- Commerce & Humanities MCQ Bank State ---
  const [streamFilter, setStreamFilter] = useState<'All' | 'Commerce' | 'Humanities'>('All');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (launchRequest?.tab) {
      setActiveTab(launchRequest.tab);
    }
  }, [launchRequest]);

  useEffect(() => {
    return () => {
      cqAbortRef.current?.abort();
      writingAbortRef.current?.abort();
    };
  }, []);

  const selectedSubjectMeta = useMemo(
    () => CQ_SUBJECTS.find((s) => s.id === cqSubject) || CQ_SUBJECTS[0],
    [cqSubject]
  );

  useEffect(() => {
    if (!(selectedSubjectMeta.papers as readonly string[]).includes(cqPaper)) {
      setCqPaper(selectedSubjectMeta.papers[0]);
    }
  }, [selectedSubjectMeta, cqPaper]);

  const activeArchiveItem: BoardCqArchiveItem | undefined = useMemo(
    () => HSC_BOARD_CQ_ARCHIVE.find((x) => x.id === archiveMatchId),
    [archiveMatchId]
  );

  const loadArchiveCq = (item: BoardCqArchiveItem) => {
    setArchiveMatchId(item.id);
    setActiveCq({
      id: item.id,
      subject: item.subject,
      paper: item.paper,
      chapterName: item.chapterName,
      boardTag: bn ? item.boardTagBn : item.boardTag,
      title: bn ? item.titleBn : item.title,
      stem: bn ? item.stemBn : item.stem,
      partK: bn ? item.partKBn : item.partK,
      partKh: bn ? item.partKhBn : item.partKh,
      partG: bn ? item.partGBn : item.partG,
      partGh: bn ? item.partGhBn : item.partGh,
      formulaHint: item.formulaHint,
      keyAnswerG: bn ? item.keyAnswerGBn : item.keyAnswerG,
      keyAnswerGh: bn ? item.keyAnswerGhBn : item.keyAnswerGh,
    });
    setAnsK('');
    setAnsKh('');
    setAnsG('');
    setAnsGh('');
    setCqGrade(null);
    setCqError('');
    setShowWalkthrough(false);
  };

  const handleGenerateAiCq = async () => {
    const ch = cqChapter.trim() || selectedSubjectMeta.label;
    cqAbortRef.current?.abort();
    const controller = new AbortController();
    cqAbortRef.current = controller;
    setCqGenLoading(true);
    setCqError('');
    setCqGrade(null);
    try {
      const res = await generateCreativeCq(
        {
          subject: selectedSubjectMeta.label,
          paper: cqPaper,
          chapterName: ch,
          language: bn ? 'bn' : 'en',
          difficulty: cqDifficulty,
        },
        controller.signal
      );
      if (cqAbortRef.current !== controller) return;
      setArchiveMatchId(null);
      setActiveCq(res.cq);
      setAnsK('');
      setAnsKh('');
      setAnsG('');
      setAnsGh('');
      setShowWalkthrough(false);
    } catch (err) {
      if (controller.signal.aborted) return;
      setCqError(
        err instanceof Error ? err.message : bn ? 'CQ তৈরি করা যায়নি।' : 'Could not generate CQ.'
      );
    } finally {
      if (cqAbortRef.current === controller) {
        cqAbortRef.current = null;
        setCqGenLoading(false);
      }
    }
  };

  const handleGradeCq = async () => {
    if (!ansK.trim() && !ansKh.trim() && !ansG.trim() && !ansGh.trim()) {
      setCqError(
        bn
          ? 'মূল্যায়নের জন্য অন্তত একটি অংশের (ক, খ, গ বা ঘ) উত্তর লিখুন।'
          : 'Write an answer for at least one part (a, b, c, or d) before grading.'
      );
      return;
    }
    cqAbortRef.current?.abort();
    const controller = new AbortController();
    cqAbortRef.current = controller;
    setCqGradeLoading(true);
    setCqError('');
    try {
      const res = await gradeCreativeCq(
        {
          subject: activeCq.subject,
          stem: activeCq.stem,
          partK: activeCq.partK,
          partKh: activeCq.partKh,
          partG: activeCq.partG,
          partGh: activeCq.partGh,
          ansK,
          ansKh,
          ansG,
          ansGh,
          language: bn ? 'bn' : 'en',
        },
        controller.signal
      );
      if (cqAbortRef.current !== controller) return;
      setCqGrade(res.grade);
    } catch (err) {
      if (controller.signal.aborted) return;
      setCqError(
        err instanceof Error
          ? err.message
          : bn
            ? 'AI মূল্যায়ন করা যায়নি।'
            : 'Could not grade CQ right now.'
      );
    } finally {
      if (cqAbortRef.current === controller) {
        cqAbortRef.current = null;
        setCqGradeLoading(false);
      }
    }
  };

  const handleCheckWriting = async () => {
    if (writingDraft.trim().length < 15) {
      setWritingError(
        bn
          ? 'অন্তত ২-৩টি বাক্য লিখুন বা পেস্ট করুন।'
          : 'Please write or paste at least 2–3 sentences first.'
      );
      return;
    }
    writingAbortRef.current?.abort();
    const controller = new AbortController();
    writingAbortRef.current = controller;
    setWritingLoading(true);
    setWritingError('');
    setWritingFeedback('');

    try {
      await streamWritingCheck(
        {
          writingType,
          topic: writingTopic.trim(),
          text: writingDraft.trim(),
          language: writingLang,
        },
        (delta) => {
          setWritingFeedback((prev) => prev + delta);
        },
        controller.signal
      );
    } catch (err) {
      if (controller.signal.aborted) return;
      setWritingError(
        err instanceof Error
          ? err.message
          : bn
            ? 'লেখা যাচাই করা যায়নি।'
            : 'Could not check your writing right now.'
      );
    } finally {
      if (writingAbortRef.current === controller) {
        writingAbortRef.current = null;
        setWritingLoading(false);
      }
    }
  };

  const filteredCommerceHumanities = useMemo(
    () =>
      streamFilter === 'All'
        ? COMMERCE_HUMANITIES_MCQ_BANK
        : COMMERCE_HUMANITIES_MCQ_BANK.filter((q) => q.stream === streamFilter),
    [streamFilter]
  );

  const chmStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of filteredCommerceHumanities) {
      if (typeof mcqAnswers[q.id] === 'number') {
        answered += 1;
        if (mcqAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { answered, correct, total: filteredCommerceHumanities.length };
  }, [filteredCommerceHumanities, mcqAnswers]);

  const draftWordCount = useMemo(
    () => writingDraft.trim().split(/\s+/).filter(Boolean).length,
    [writingDraft]
  );

  return (
    <section
      id="hsc-cq-writing-lab"
      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <span>
              {tLabel(
                appLang,
                'Creative CQ (AI Marking), Board Archive & Writing Lab',
                'সৃজনশীল CQ (AI মার্কিং), বোর্ড আর্কাইভ ও রাইটিং ল্যাব'
              )}
            </span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {tLabel(
              appLang,
              'Practice 10-mark NCTB CQs with AI examiner grading, Formula-to-CQ walkthroughs, streaming essay checker, and Commerce/Humanities MCQs.',
              '১০ নম্বরের সৃজনশীল প্রশ্ন লিখুন ও AI মার্কিং পান, বোর্ড প্রশ্নের সূত্র-সমাধান দেখুন এবং লাইভ বাংলা/ইংরেজি রাইটিং চেকার ব্যবহার করুন।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start">
          {(
            [
              { id: 'cq', en: 'Creative CQ', bn: 'সৃজনশীল CQ' },
              { id: 'writing', en: 'Essay Checker', bn: 'রাইটিং চেকার' },
              { id: 'commerce_humanities', en: 'Commerce & Arts', bn: 'ব্যবসায় ও মানবিক' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-zinc-950 text-violet-700 dark:text-violet-300 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {bn ? tab.bn : tab.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: CREATIVE CQ WITH AI MARKING & BOARD ARCHIVE ================= */}
      {activeTab === 'cq' && (
        <div className="space-y-4">
          {/* AI CQ Generator Strip */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3.5 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end">
            <div className="md:col-span-3">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'বিষয়' : 'Subject'}
              </label>
              <select
                value={cqSubject}
                onChange={(e) => setCqSubject(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
              >
                {CQ_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {bn ? s.labelBn : s.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'পত্র' : 'Paper'}
              </label>
              <select
                value={cqPaper}
                onChange={(e) => setCqPaper(e.target.value)}
                disabled={selectedSubjectMeta.papers.length === 1}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs disabled:opacity-50"
              >
                {selectedSubjectMeta.papers.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'অধ্যায় / টপিক' : 'Chapter / Topic'}
              </label>
              <input
                type="text"
                value={cqChapter}
                onChange={(e) => setCqChapter(e.target.value)}
                placeholder={bn ? 'যেমন: ভেক্টর, তাপগতিবিদ্যা' : 'e.g. Carnot Engine, Vectors'}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'মান' : 'Level'}
              </label>
              <select
                value={cqDifficulty}
                onChange={(e) => setCqDifficulty(e.target.value as 'board' | 'hard')}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
              >
                <option value="board">{bn ? 'বোর্ড স্ট্যান্ডার্ড' : 'Board Standard'}</option>
                <option value="hard">{bn ? 'কঠিন / অ্যাডমিশন' : 'Hard / Admission'}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="button"
                disabled={cqGenLoading}
                onClick={() => void handleGenerateAiCq()}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-3 py-1.5 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
              >
                {cqGenLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>{bn ? 'নতুন AI CQ' : 'New AI CQ'}</span>
              </button>
            </div>
          </div>

          {/* Curated Past-Year Board CQ Archive Chips */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              {bn
                ? 'বোর্ড আর্কাইভ (ক্লিক করে অনুশীলন ও সূত্র-সমাধান দেখুন):'
                : 'Board CQ Archive (tap to load with Formula-to-CQ walkthrough):'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {HSC_BOARD_CQ_ARCHIVE.map((item) => {
                const isSelected = activeCq.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => loadArchiveCq(item)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-violet-400'
                    }`}
                  >
                    {bn ? item.subjectBn : item.subject}: {bn ? item.titleBn : item.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active CQ Stem Card */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                  {activeCq.boardTag || activeCq.subject} · {activeCq.paper}
                </span>
                <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {activeCq.title}
                </h3>
              </div>
              {activeCq.formulaHint && (
                <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
                  {activeCq.formulaHint}
                </span>
              )}
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
              <RichMathText text={activeCq.stem} />
            </div>

            {/* 4-part CQ answer inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { key: 'k', label: bn ? 'ক (১ নম্বর — জ্ঞানমূলক)' : 'a (1 mark — Knowledge)', q: activeCq.partK, val: ansK, set: setAnsK, rows: 2 },
                { key: 'kh', label: bn ? 'খ (২ নম্বর — অনুধাবন)' : 'b (2 marks — Comprehension)', q: activeCq.partKh, val: ansKh, set: setAnsKh, rows: 2 },
                { key: 'g', label: bn ? 'গ (৩ নম্বর — প্রয়োগ)' : 'c (3 marks — Application)', q: activeCq.partG, val: ansG, set: setAnsG, rows: 3 },
                { key: 'gh', label: bn ? 'ঘ (৪ নম্বর — উচ্চতর দক্ষতা)' : 'd (4 marks — Higher-Order)', q: activeCq.partGh, val: ansGh, set: setAnsGh, rows: 3 },
              ].map((part) => (
                <div key={part.key} className="space-y-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
                  <p className="text-[10px] font-bold text-violet-600 dark:text-violet-400">
                    {part.label}
                  </p>
                  <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                    <RichMathText text={part.q} />
                  </div>
                  <textarea
                    rows={part.rows}
                    value={part.val}
                    onChange={(e) => part.set(e.target.value)}
                    placeholder={bn ? 'এখানে আপনার উত্তর লিখুন...' : 'Type your answer here...'}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              ))}
            </div>

            {cqError && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{cqError}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {activeArchiveItem && activeArchiveItem.walkthroughSteps.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setShowWalkthrough((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>
                    {bn ? 'Formula-to-CQ সমাধান' : 'Formula-to-CQ Walkthrough'}
                  </span>
                  {showWalkthrough ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              ) : (
                <span className="text-[11px] text-zinc-500">
                  {bn ? 'মোট ১০ নম্বর — ক(১) + খ(২) + গ(৩) + ঘ(৪)' : 'Total 10 marks — a(1) + b(2) + c(3) + d(4)'}
                </span>
              )}

              <button
                type="button"
                disabled={cqGradeLoading}
                onClick={() => void handleGradeCq()}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                {cqGradeLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>{bn ? 'AI খাতা দেখছে...' : 'Grading your CQ...'}</span>
                  </>
                ) : (
                  <>
                    <Award className="h-3.5 w-3.5" />
                    <span>{bn ? 'AI মার্কিং নিন (/১০)' : 'Mark My CQ (AI /10)'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Formula-to-CQ Worked Walkthrough Accordion */}
            {showWalkthrough && activeArchiveItem && (
              <div className="derivation-panel-enter space-y-2 rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5">
                {activeArchiveItem.walkthroughSteps.map((step, idx) => (
                  <div
                    key={step.label}
                    className={`derivation-step-enter step-stagger-${Math.min(idx, 7)} rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-2.5 space-y-1`}
                  >
                    <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {bn ? step.labelBn : step.label}
                    </p>
                    <div className="overflow-x-auto text-xs">
                      <RichMathText text={`$$${step.equation}$$`} />
                    </div>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      {bn ? step.noteBn : step.note}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* AI Marking Result Card */}
            {cqGrade && (
              <div className="derivation-panel-enter rounded-2xl border border-violet-500/40 bg-white dark:bg-zinc-950 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
                  <div>
                    <p className="text-xs font-bold text-violet-600 dark:text-violet-400">
                      {bn ? 'AI পরীক্ষকের মূল্যায়ন' : 'AI Examiner Evaluation'}
                    </p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {cqGrade.verdict}
                    </p>
                  </div>
                  <div className="rounded-xl bg-violet-600 text-white px-3.5 py-1.5 text-center">
                    <span className="font-display text-lg font-extrabold">{cqGrade.totalScore}</span>
                    <span className="text-xs opacity-85"> / {cqGrade.maxScore}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {cqGrade.parts.map((p) => (
                    <div
                      key={p.part}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-zinc-900 dark:text-zinc-100">{p.part}</span>
                        <span className="text-emerald-600 dark:text-emerald-400">
                          {p.score} / {p.max}
                        </span>
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300">{p.feedback}</p>
                      {p.missingPoints && (
                        <p className="text-[11px] text-amber-700 dark:text-amber-300">
                          <strong>{bn ? 'বাদ পড়া অংশ:' : 'Missing:'}</strong> {p.missingPoints}
                        </p>
                      )}
                      <div className="rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 p-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                        <strong className="text-zinc-800 dark:text-zinc-200">
                          {bn ? 'আদর্শ উত্তর: ' : 'Model: '}
                        </strong>
                        <RichMathText text={p.modelAnswer} />
                      </div>
                    </div>
                  ))}
                </div>
                {cqGrade.overallTip && (
                  <p className="text-xs text-violet-700 dark:text-violet-300 font-medium">
                    💡 {cqGrade.overallTip}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 2: STREAMING BANGLA & ENGLISH WRITING CHECKER ================= */}
      {activeTab === 'writing' && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div className="sm:col-span-3">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'ভাষা' : 'Language'}
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(['en', 'bn'] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setWritingLang(l);
                      setWritingType(l === 'bn' ? BANGLA_WRITING_TYPES[0] : ENGLISH_WRITING_TYPES[0]);
                    }}
                    className={`rounded-md py-1 text-xs font-semibold cursor-pointer ${
                      writingLang === l
                        ? 'bg-white dark:bg-zinc-950 text-violet-700 dark:text-violet-300 shadow-xs'
                        : 'text-zinc-500'
                    }`}
                  >
                    {l === 'bn' ? 'বাংলা' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-4">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'ধরন' : 'Task Type'}
              </label>
              <select
                value={writingType}
                onChange={(e) => setWritingType(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
              >
                {(writingLang === 'bn' ? BANGLA_WRITING_TYPES : ENGLISH_WRITING_TYPES).map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-5">
              <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
                {bn ? 'বিষয় / শিরোনাম' : 'Topic / Title'}
              </label>
              <input
                type="text"
                value={writingTopic}
                onChange={(e) => setWritingTopic(e.target.value)}
                placeholder={
                  writingLang === 'bn'
                    ? 'যেমন: পরিবেশ দূষণ ও প্রতিকার'
                    : 'e.g. Deforestation and Climate Change'
                }
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-zinc-500">
              <span>{bn ? 'আপনার খসড়া লিখুন বা পেস্ট করুন:' : 'Write or paste your draft:'}</span>
              <span>{draftWordCount} {bn ? 'শব্দ' : 'words'}</span>
            </div>
            <textarea
              rows={6}
              value={writingDraft}
              onChange={(e) => setWritingDraft(e.target.value)}
              placeholder={
                writingLang === 'bn'
                  ? 'আপনার রচনা, প্রতিবেদন বা আবেদনপত্র এখানে লিখুন...'
                  : 'Write your HSC paragraph, essay, application, or email here...'
              }
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3 text-xs sm:text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          {writingError && <p className="text-xs text-rose-600 dark:text-rose-400">{writingError}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                if (writingLang === 'bn') {
                  setWritingTopic('বাংলাদেশে জলবায়ু পরিবর্তন');
                  setWritingDraft(
                    'জলবায়ু পরিবর্তন বর্তমান বিশ্বের সবচেয়ে বড় সমস্যাগুলোর একটি। আমাদের বাংলাদেশ একটি নদীমাতৃক এবং নিম্নভূমি দেশ হওয়ায় এই সমস্যাটি আমাদের জন্য অত্যন্ত ঝুঁকিপূর্ণ। প্রতি বছর বন্যা, ঘূর্ণিঝড় ও নদীভাঙন বাড়ছে। আমাদের উচিত বেশি করে গাছ লাগানো এবং পরিবেশ দূষণ কমানো।'
                  );
                } else {
                  setWritingTopic('Importance of Learning English');
                  setWritingDraft(
                    'English is very important language in modern world. Many student in Bangladesh feel shy to speak english because they fear of making mistake. If we practice regularly with reading and writing, we can communicate easily with people from different country and get better career opportunity.'
                  );
                }
              }}
              className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
            >
              {bn ? 'নমুনা লেখা বসান' : 'Try sample draft'}
            </button>

            <div className="flex items-center gap-2">
              {writingLoading && (
                <button
                  type="button"
                  onClick={() => {
                    writingAbortRef.current?.abort();
                    setWritingLoading(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-400 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 cursor-pointer"
                >
                  <Square className="h-3 w-3 fill-current" />
                  <span>{bn ? 'থামান' : 'Stop'}</span>
                </button>
              )}
              <button
                type="button"
                disabled={writingLoading}
                onClick={() => void handleCheckWriting()}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                {writingLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <PenTool className="h-3.5 w-3.5" />
                )}
                <span>{bn ? 'লাইভ চেক করুন (AI)' : 'Check Writing (Live Stream)'}</span>
              </button>
            </div>
          </div>

          {(writingFeedback || writingLoading) && (
            <div className="derivation-panel-enter rounded-2xl border border-violet-500/35 bg-violet-50/40 dark:bg-violet-950/15 p-4 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                <span>
                  {writingLoading
                    ? bn
                      ? 'AI পরীক্ষক লাইভ লিখছেন...'
                      : 'Streaming examiner feedback...'
                    : bn
                      ? 'AI রাইটিং মূল্যায়ন সম্পন্ন'
                      : 'AI Writing Evaluation'}
                </span>
              </div>
              <div className="text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap">
                <RichMathText text={writingFeedback} />
                {writingLoading && (
                  <span className="inline-block ml-1 h-3.5 w-1.5 bg-violet-500 animate-pulse align-middle" />
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: COMMERCE & HUMANITIES CHAPTER MCQ BANK ================= */}
      {activeTab === 'commerce_humanities' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(['All', 'Commerce', 'Humanities'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStreamFilter(s)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    streamFilter === s
                      ? 'bg-violet-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {s === 'All'
                    ? bn
                      ? 'সবগুলো'
                      : 'All'
                    : s === 'Commerce'
                      ? bn
                        ? 'ব্যবসায় শিক্ষা'
                        : 'Commerce'
                      : bn
                        ? 'মানবিক'
                        : 'Humanities'}
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              {bn
                ? `উত্তর: ${chmStats.answered}/${chmStats.total} · সঠিক: ${chmStats.correct}`
                : `Answered: ${chmStats.answered}/${chmStats.total} · Correct: ${chmStats.correct}`}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCommerceHumanities.map((q) => {
              const picked = mcqAnswers[q.id];
              const isAnswered = typeof picked === 'number';
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 p-3.5 space-y-2.5"
                >
                  <div className="text-[10px] font-bold text-violet-600 dark:text-violet-400">
                    {bn ? `${q.subjectBn} · ${q.chapterBn}` : `${q.subject} · ${q.chapter}`}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {bn ? q.questionBn : q.question}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(bn ? q.optionsBn : q.options).map((opt, idx) => {
                      const active = picked === idx;
                      const showRight = isAnswered && idx === q.correctIndex;
                      const showWrong = active && !isCorrect;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                            showRight
                              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                              : showWrong
                                ? 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                                : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-violet-400'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="flex items-start gap-1.5 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 p-2 text-[11px]">
                      {isCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                      )}
                      <span className="text-zinc-600 dark:text-zinc-300">
                        {bn ? q.explanationBn : q.explanation}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
