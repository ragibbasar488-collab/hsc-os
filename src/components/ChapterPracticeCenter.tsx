import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  FileBarChart2,
  FileText,
  Printer,
  RotateCcw,
  Search,
  Timer,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  CHAPTER_SUBJECT_FILTERS,
  HSC_CHAPTER_CATALOG,
  HSC_CHAPTER_QUESTIONS,
  type ChapterPracticeQuestion,
  type ChapterSubjectId,
} from '../data/hscChapterBank';
import {
  buildChapterDiagnosticsReport,
  CHAPTER_PRACTICE_UPDATED_EVENT,
  exportChapterPracticeJson,
  getStatusLabel,
  loadChapterPracticeState,
  recordChapterAnswer,
  recordChapterSessionComplete,
  resetChapterPracticeData,
} from '../lib/chapterPracticeStore';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  findRelatedFormulas,
  findRelatedResources,
  navigateToFormula,
  navigateToResourceSection,
} from '../lib/mistakeLinks';
import type { User } from '../types';
import { RichMathText } from './RichMathText';
import { VoiceSearchButton } from './VoiceSearchButton';
import {
  CustomChapterMcqBuilder,
  type CustomExamLaunchPayload,
} from './CustomChapterMcqBuilder';

export interface ChapterLaunchRequest {
  mode: 'chapter' | 'mistakes' | 'focus_tab';
  chapterId?: string;
  questionIds?: string[];
  tab?: 'practice' | 'diagnostics' | 'report';
  tick: number;
}

type CenterTab = 'practice' | 'diagnostics' | 'report';

interface ActiveQuizSession {
  id: string;
  chapterId: string;
  title: string;
  titleBn: string;
  subjectId: ChapterSubjectId | 'mixed';
  questions: ChapterPracticeQuestion[];
  timed: boolean;
  isDiagnostic?: boolean;
  secondsLeft: number;
  totalSeconds: number;
  answers: Record<string, number>;
  currentIndex: number;
  submitted: boolean;
}

interface SessionSubjectBreakdown {
  subjectId: ChapterSubjectId;
  label: string;
  labelBn: string;
  total: number;
  correct: number;
  pct: number;
}

function downloadReportCardPdf(params: {
  studentName: string;
  college: string;
  groupLabel: string;
  report: ReturnType<typeof buildChapterDiagnosticsReport>;
  bn: boolean;
  latestDiagnostic?: { title: string; scorePct: number; correct: number; total: number; breakdown: SessionSubjectBreakdown[] } | null;
}): void {
  const { studentName, college, groupLabel, report, latestDiagnostic } = params;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  let y = 48;

  // Header band
  doc.setFillColor(24, 24, 27);
  doc.rect(0, 0, pageW, 92, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('HSC Ultimate OS — Chapter Readiness Report Card', 40, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(212, 212, 216);
  const dateStr = new Date(report.generatedAt).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.text(`Generated: ${dateStr}  |  Local Diagnostic Assessment`, 40, 62);

  y = 118;
  doc.setTextColor(24, 24, 27);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Student Profile', 40, y);
  y += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Name: ${studentName}`, 40, y);
  doc.text(`Group: ${groupLabel}`, 320, y);
  y += 15;
  doc.text(`College: ${college || 'HSC Candidate'}`, 40, y);
  doc.text(`Overall Grade Band: ${report.gradeBand}`, 320, y);

  y += 24;
  doc.setDrawColor(228, 228, 231);
  doc.line(40, y, pageW - 40, y);
  y += 22;

  // Summary KPIs
  const kpis = [
    { label: 'Readiness Score', val: `${report.readinessScorePct}%` },
    {
      label: 'Overall Accuracy',
      val: report.overallAccuracyPct !== null ? `${report.overallAccuracyPct}%` : '—',
    },
    {
      label: 'Chapters Practiced',
      val: `${report.practicedChapters} / ${report.totalChapters}`,
    },
    { label: 'Active Mistakes', val: String(report.activeMistakesCount) },
  ];
  const colW = (pageW - 80) / 4;
  kpis.forEach((k, idx) => {
    const x = 40 + idx * colW;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(113, 113, 122);
    doc.text(k.label, x, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(24, 24, 27);
    doc.text(k.val, x, y + 18);
  });

  y += 42;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Subject-Wise Summary', 40, y);
  y += 14;

  // Table header
  doc.setFillColor(244, 244, 245);
  doc.rect(40, y, pageW - 80, 20, 'F');
  doc.setFontSize(9);
  doc.setTextColor(63, 63, 70);
  doc.text('Subject', 48, y + 13);
  doc.text('Chapters', 220, y + 13);
  doc.text('Attempted', 295, y + 13);
  doc.text('Accuracy', 375, y + 13);
  doc.text('Mistakes', 445, y + 13);
  doc.text('Status', 502, y + 13);
  y += 22;

  doc.setFont('helvetica', 'normal');
  for (const s of report.subjectSummaries) {
    doc.setTextColor(24, 24, 27);
    doc.text(s.label, 48, y + 12);
    doc.text(`${s.practicedChapters}/${s.totalChapters}`, 220, y + 12);
    doc.text(String(s.attempts), 295, y + 12);
    doc.text(s.accuracyPct !== null ? `${s.accuracyPct}%` : '—', 375, y + 12);
    doc.text(String(s.activeMistakes), 445, y + 12);
    const statusText =
      s.status === 'strong'
        ? 'Strong'
        : s.status === 'developing'
          ? 'Developing'
          : s.status === 'weak'
            ? 'Weak'
            : 'Pending';
    doc.text(statusText, 502, y + 12);
    doc.setDrawColor(228, 228, 231);
    doc.line(40, y + 18, pageW - 40, y + 18);
    y += 20;
  }

  y += 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(24, 24, 27);
  doc.text('Priority Chapters to Revise', 40, y);
  y += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  if (report.priorityWeakChapters.length === 0) {
    doc.setTextColor(113, 113, 122);
    doc.text('No weak chapters flagged yet. Complete chapter quizzes to populate diagnostics.', 40, y);
    y += 18;
  } else {
    for (const row of report.priorityWeakChapters) {
      if (y > 760) {
        doc.addPage();
        y = 48;
      }
      doc.setTextColor(24, 24, 27);
      doc.text(
        `- ${row.meta.subjectLabel} (${row.meta.chapterNo}): ${row.meta.chapterName} — ${row.accuracyPct ?? 0}% (${row.activeMistakes} active mistake${row.activeMistakes === 1 ? '' : 's'})`,
        48,
        y
      );
      y += 15;
    }
  }

  y += 14;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Mastered Chapters (>= 75% Accuracy)', 40, y);
  y += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  if (report.masteredChapterRows.length === 0) {
    doc.setTextColor(113, 113, 122);
    doc.text('Keep practicing! Chapters scoring 75% or higher appear here.', 40, y);
    y += 18;
  } else {
    for (const row of report.masteredChapterRows.slice(0, 10)) {
      if (y > 760) {
        doc.addPage();
        y = 48;
      }
      doc.setTextColor(24, 24, 27);
      doc.text(
        `- ${row.meta.subjectLabel} (${row.meta.chapterNo}): ${row.meta.chapterName} — ${row.accuracyPct ?? 0}%`,
        48,
        y
      );
      y += 15;
    }
  }

  if (latestDiagnostic && latestDiagnostic.breakdown.length > 0) {
    y += 14;
    if (y > 680) {
      doc.addPage();
      y = 48;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text(
      `Latest Diagnostic Test: ${latestDiagnostic.title} (${latestDiagnostic.correct}/${latestDiagnostic.total}, ${latestDiagnostic.scorePct}%)`,
      40,
      y
    );
    y += 15;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    for (const row of latestDiagnostic.breakdown) {
      if (y > 760) {
        doc.addPage();
        y = 48;
      }
      doc.text(
        `- ${row.label}: ${row.correct}/${row.total} (${row.pct}%) — ${row.pct >= 75 ? 'Strong' : row.pct >= 50 ? 'Developing' : 'Weak'}`,
        48,
        y
      );
      y += 14;
    }
  }

  doc.setFontSize(8);
  doc.setTextColor(113, 113, 122);
  doc.text(
    'Note: Practice readiness report generated from self-paced HSC practice sets inside HSC Ultimate OS. Not an official NCTB board transcript.',
    40,
    808
  );

  doc.save(`hsc-chapter-report-${new Date(report.generatedAt).toISOString().slice(0, 10)}.pdf`);
}

export function ChapterPracticeCenter({
  currentUser,
  appLang = 'en',
  launchRequest,
}: {
  currentUser: User;
  appLang?: AppLanguage;
  launchRequest?: ChapterLaunchRequest | null;
}) {
  const bn = appLang === 'bn';
  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeTab, setActiveTab] = useState<CenterTab>('practice');
  const [subjectFilter, setSubjectFilter] = useState<ChapterSubjectId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [timedMode, setTimedMode] = useState(false);
  const [version, setVersion] = useState(0);
  const [session, setSession] = useState<ActiveQuizSession | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [exportNotice, setExportNotice] = useState('');

  // Keep in sync if Daily Review Queue or another widget updates practice state
  useEffect(() => {
    const onUpdated = () => setVersion((v) => v + 1);
    window.addEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
  }, []);

  const report = useMemo(() => {
    void version;
    return buildChapterDiagnosticsReport(currentUser.id, HSC_CHAPTER_QUESTIONS);
  }, [currentUser.id, version]);

  const practiceState = useMemo(() => {
    void version;
    return loadChapterPracticeState(currentUser.id);
  }, [currentUser.id, version]);

  const startQuiz = useCallback(
    (params: {
      chapterId: string;
      title: string;
      titleBn: string;
      subjectId: ChapterSubjectId | 'mixed';
      questions: ChapterPracticeQuestion[];
      timed?: boolean;
      isDiagnostic?: boolean;
    }) => {
      if (params.questions.length === 0) return;
      const useTimed = params.timed ?? timedMode;
      const totalSeconds = params.questions.length * 45;
      setActiveTab('practice');
      setSession({
        id: `${Date.now().toString(36)}`,
        chapterId: params.chapterId,
        title: params.title,
        titleBn: params.titleBn,
        subjectId: params.subjectId,
        questions: params.questions,
        timed: useTimed,
        isDiagnostic: params.isDiagnostic,
        secondsLeft: totalSeconds,
        totalSeconds,
        answers: {},
        currentIndex: 0,
        submitted: false,
      });
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [timedMode]
  );

  const launchDiagnosticTest = useCallback(
    (scope: 'quick_7' | 'full_14' | 'weak_targeted') => {
      const pickBalanced = (perSubject: number): ChapterPracticeQuestion[] => {
        const picked: ChapterPracticeQuestion[] = [];
        for (const subj of CHAPTER_SUBJECT_FILTERS) {
          const pool = HSC_CHAPTER_QUESTIONS.filter((q) => q.subjectId === subj.id);
          // Rotate pseudo-randomly using current time bucket so retakes feel fresh
          const offset = Math.floor(Date.now() / 1000) % Math.max(1, pool.length);
          for (let i = 0; i < Math.min(perSubject, pool.length); i++) {
            picked.push(pool[(offset + i * 2) % pool.length]);
          }
        }
        return picked;
      };

      if (scope === 'quick_7') {
        startQuiz({
          chapterId: 'mixed-mistakes',
          title: '7-Question Diagnostic Baseline',
          titleBn: '৭ প্রশ্নের ডায়াগনস্টিক টেস্ট',
          subjectId: 'mixed',
          questions: pickBalanced(1),
          timed: true,
          isDiagnostic: true,
        });
        return;
      }

      if (scope === 'full_14') {
        startQuiz({
          chapterId: 'mixed-mistakes',
          title: '14-Question Full Diagnostic Test',
          titleBn: '১৪ প্রশ্নের পূর্ণ ডায়াগনস্টিক টেস্ট',
          subjectId: 'mixed',
          questions: pickBalanced(2),
          timed: true,
          isDiagnostic: true,
        });
        return;
      }

      // Targeted weak chapters + active mistakes
      const chosen = new Map<string, ChapterPracticeQuestion>();
      const activeMistakeIds = Object.values(practiceState.mistakes)
        .filter((m) => !m.masteredAt)
        .sort((a, b) => b.wrongCount - a.wrongCount)
        .map((m) => m.questionId);
      for (const id of activeMistakeIds) {
        const q = HSC_CHAPTER_QUESTIONS.find((item) => item.id === id);
        if (q && chosen.size < 10) chosen.set(q.id, q);
      }
      for (const row of report.priorityWeakChapters) {
        const qs = HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === row.meta.id);
        for (const q of qs) {
          if (chosen.size < 10) chosen.set(q.id, q);
        }
      }
      // Fill up to 7 questions with balanced baseline if student is new
      if (chosen.size < 7) {
        for (const q of pickBalanced(1)) {
          if (chosen.size < 7) chosen.set(q.id, q);
        }
      }
      startQuiz({
        chapterId: 'mixed-mistakes',
        title: 'Weak-Topic Diagnostic Test',
        titleBn: 'দুর্বল অধ্যায়ভিত্তিক ডায়াগনস্টিক টেস্ট',
        subjectId: 'mixed',
        questions: Array.from(chosen.values()),
        timed: true,
        isDiagnostic: true,
      });
    },
    [practiceState.mistakes, report.priorityWeakChapters, startQuiz]
  );

  const launchChapter = useCallback(
    (chapterId: string, onlyMistakes = false) => {
      const meta = HSC_CHAPTER_CATALOG.find((c) => c.id === chapterId);
      if (!meta) return;
      let qs = HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === chapterId);
      if (onlyMistakes) {
        const mistakeSet = new Set(
          Object.values(practiceState.mistakes)
            .filter((m) => !m.masteredAt && m.chapterId === chapterId)
            .map((m) => m.questionId)
        );
        const filtered = qs.filter((q) => mistakeSet.has(q.id));
        if (filtered.length > 0) qs = filtered;
      }
      startQuiz({
        chapterId: meta.id,
        title: `${meta.subjectLabel} · ${meta.chapterName}`,
        titleBn: `${meta.subjectLabelBn} · ${meta.chapterNameBn}`,
        subjectId: meta.subjectId,
        questions: qs,
      });
    },
    [practiceState.mistakes, startQuiz]
  );

  // Handle external launch triggers from DailyReviewQueueCard
  const lastLaunchTickRef = useRef<number>(0);
  useEffect(() => {
    if (!launchRequest || launchRequest.tick === lastLaunchTickRef.current) return;
    lastLaunchTickRef.current = launchRequest.tick;
    if (launchRequest.mode === 'focus_tab' && launchRequest.tab) {
      setSession(null);
      setActiveTab(launchRequest.tab);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (launchRequest.mode === 'chapter' && launchRequest.chapterId) {
      launchChapter(launchRequest.chapterId, false);
      return;
    }
    if (launchRequest.mode === 'mistakes') {
      const requestedIds = new Set(launchRequest.questionIds || []);
      const qs = HSC_CHAPTER_QUESTIONS.filter((q) =>
        requestedIds.size > 0
          ? requestedIds.has(q.id)
          : Boolean(practiceState.mistakes[q.id] && !practiceState.mistakes[q.id].masteredAt)
      );
      if (qs.length > 0) {
        startQuiz({
          chapterId: 'mixed-mistakes',
          title: 'Daily Mistake Review',
          titleBn: 'দৈনিক ভুল প্রশ্ন রিভিশন',
          subjectId: 'mixed',
          questions: qs,
          timed: false,
        });
      } else {
        setActiveTab('practice');
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [launchRequest, launchChapter, practiceState.mistakes, startQuiz]);

  const finishSession = useCallback(
    (current: ActiveQuizSession) => {
      if (current.submitted) return;
      const correctCount = current.questions.reduce(
        (sum, q) => sum + (current.answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      const accuracyPct =
        current.questions.length > 0
          ? Math.round((correctCount / current.questions.length) * 100)
          : 0;
      recordChapterSessionComplete(currentUser.id, {
        chapterId: current.chapterId,
        label: current.title,
        labelBn: current.titleBn,
        subjectId: current.subjectId,
        total: current.questions.length,
        correct: correctCount,
        accuracyPct,
      });
      setSession((prev) => (prev ? { ...prev, submitted: true } : prev));
    },
    [currentUser.id]
  );

  // Countdown tick when timed quiz is active
  useEffect(() => {
    if (!session || !session.timed || session.submitted) return;
    if (session.secondsLeft <= 0) {
      finishSession(session);
      return;
    }
    const timer = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.submitted || !prev.timed) return prev;
        const next = Math.max(0, prev.secondsLeft - 1);
        return { ...prev, secondsLeft: next };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session, finishSession]);

  const handleSelectOption = (question: ChapterPracticeQuestion, optionIdx: number) => {
    if (!session || session.submitted) return;
    if (typeof session.answers[question.id] === 'number') return; // lock answer for clean diagnostic integrity
    const isCorrect = optionIdx === question.correctIndex;
    recordChapterAnswer(currentUser.id, question, isCorrect);
    setSession((prev) =>
      prev
        ? {
            ...prev,
            answers: {
              ...prev.answers,
              [question.id]: optionIdx,
            },
          }
        : prev
    );
  };

  const visibleChapterRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return report.chapterRows.filter((row) => {
      if (subjectFilter !== 'all' && row.meta.subjectId !== subjectFilter) return false;
      if (!q) return true;
      const hay = `${row.meta.subjectLabel} ${row.meta.subjectLabelBn} ${row.meta.chapterNo} ${row.meta.chapterName} ${row.meta.chapterNameBn} ${row.meta.paper}`.toLowerCase();
      return hay.includes(q);
    });
  }, [report.chapterRows, subjectFilter, searchQuery]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQuestion = session ? session.questions[session.currentIndex] : null;
  const currentSelected = currentQuestion && session ? session.answers[currentQuestion.id] : undefined;
  const currentAnswered = typeof currentSelected === 'number';

  const currentFormulaLinks = useMemo(() => {
    if (!currentQuestion) return [];
    return findRelatedFormulas({
      subject: currentQuestion.subjectLabel,
      question: `${currentQuestion.question} ${currentQuestion.formulaHint || ''}`,
      explanation: currentQuestion.explanation,
      limit: 2,
    });
  }, [currentQuestion]);

  const currentResourceLinks = useMemo(() => {
    if (!currentQuestion) return [];
    return findRelatedResources({
      subject: currentQuestion.subjectLabel,
      question: `${currentQuestion.chapterName} ${currentQuestion.question}`,
      limit: 1,
    });
  }, [currentQuestion]);

  const sessionScore = useMemo(() => {
    if (!session) {
      return {
        answered: 0,
        correct: 0,
        wrongIds: [] as string[],
        pct: 0,
        subjectBreakdown: [] as SessionSubjectBreakdown[],
      };
    }
    let answered = 0;
    let correct = 0;
    const wrongIds: string[] = [];
    const bySubj = new Map<ChapterSubjectId, SessionSubjectBreakdown>();
    for (const q of session.questions) {
      const picked = session.answers[q.id];
      const existing = bySubj.get(q.subjectId) || {
        subjectId: q.subjectId,
        label: q.subjectLabel,
        labelBn: q.subjectLabelBn,
        total: 0,
        correct: 0,
        pct: 0,
      };
      existing.total += 1;
      if (typeof picked === 'number') {
        answered += 1;
        if (picked === q.correctIndex) {
          correct += 1;
          existing.correct += 1;
        } else {
          wrongIds.push(q.id);
        }
      } else if (session.submitted) {
        wrongIds.push(q.id);
      }
      bySubj.set(q.subjectId, existing);
    }
    const subjectBreakdown = Array.from(bySubj.values())
      .map((s) => ({ ...s, pct: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0 }))
      .sort((a, b) => a.pct - b.pct);
    const pct = session.questions.length > 0 ? Math.round((correct / session.questions.length) * 100) : 0;
    return { answered, correct, wrongIds, pct, subjectBreakdown };
  }, [session]);

  const reportDateLabel = new Date(report.generatedAt).toLocaleDateString(bn ? 'bn-BD' : 'en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <section
      ref={sectionRef}
      id="chapter-practice-center"
      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5 scroll-mt-20"
    >
      {/* Header + Segmented Navigation (hidden in print) */}
      <div className="print:hidden flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-zinc-200/80 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {tLabel(
              appLang,
              `Science, ICT, Bangla & English · ${report.totalChapters} chapters · ${HSC_CHAPTER_QUESTIONS.length} curated MCQs`,
              `বিজ্ঞান, ICT, বাংলা ও ইংরেজি · ${report.totalChapters}টি অধ্যায় · ${HSC_CHAPTER_QUESTIONS.length}টি বাছাইকৃত MCQ`
            )}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {tLabel(appLang, 'Chapter-Wise Practice & Report Card', 'অধ্যায়ভিত্তিক অনুশীলন ও রিপোর্ট কার্ড')}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={tLabel(appLang, 'Chapter Practice views', 'অধ্যায় অনুশীলন মেনু')}
          className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 p-1 self-start lg:self-auto"
        >
          {(
            [
              { id: 'practice', en: 'Practice', bn: 'অনুশীলন', icon: BookOpen },
              { id: 'diagnostics', en: 'Diagnostics', bn: 'দুর্বল অধ্যায়', icon: FileBarChart2 },
              { id: 'report', en: 'Report Card', bn: 'রিপোর্ট কার্ড', icon: Printer },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== 'practice') setSession(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, tab.en, tab.bn)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: PRACTICE BY CHAPTER ================= */}
      {activeTab === 'practice' && !session && (
        <div className="print:hidden space-y-4">
          <CustomChapterMcqBuilder
            appLang={appLang}
            onStartExam={(payload: CustomExamLaunchPayload) => {
              setSession({
                id: `custom_${Date.now()}`,
                chapterId: payload.chapterId,
                title: payload.title,
                titleBn: payload.titleBn,
                subjectId: payload.subjectId,
                questions: payload.questions,
                timed: payload.timed,
                isDiagnostic: false,
                secondsLeft: payload.totalSeconds,
                totalSeconds: payload.totalSeconds,
                answers: {},
                currentIndex: 0,
                submitted: false,
              });
            }}
          />

          {/* Quick Weak-Topic Diagnostic Test Launcher */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                {tLabel(
                  appLang,
                  'Weak-Topic Diagnostic Test (Instant Scoring + PDF Report)',
                  'দুর্বল অধ্যায় শনাক্তকরণ ডায়াগনস্টিক টেস্ট (তাৎক্ষণিক স্কোর ও PDF)'
                )}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {tLabel(
                  appLang,
                  'Test yourself across all 7 core subjects or target your weakest chapters, then export a PDF report card.',
                  '৭টি মূল বিষয়ে দ্রুত নিজেকে যাচাই করুন বা দুর্বল অধ্যায়গুলোর উপর পরীক্ষা দিয়ে সরাসরি PDF রিপোর্ট ডাউনলোড করুন।'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => launchDiagnosticTest('weak_targeted')}
                className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Target Weak Topics', 'দুর্বল অধ্যায় টেস্ট')}</span>
              </button>
              <button
                type="button"
                onClick={() => launchDiagnosticTest('quick_7')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-violet-400 text-zinc-800 dark:text-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>{tLabel(appLang, '7Q Quick Check', '৭ প্রশ্নের কুইক')}</span>
              </button>
              <button
                type="button"
                onClick={() => launchDiagnosticTest('full_14')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-violet-400 text-zinc-800 dark:text-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>{tLabel(appLang, '14Q Full Test', '১৪ প্রশ্নের পূর্ণ')}</span>
              </button>
            </div>
          </div>

          {/* Subject Filter + Search + Timed Mode */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subjectFilter === 'all'
                    ? 'bg-violet-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {tLabel(appLang, 'All Subjects', 'সব বিষয়')}
              </button>
              {CHAPTER_SUBJECT_FILTERS.map((subj) => {
                const active = subjectFilter === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => setSubjectFilter(subj.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-violet-600 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {tLabel(appLang, subj.label, subj.labelBn)}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setTimedMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  timedMode
                    ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                <span>
                  {timedMode
                    ? tLabel(appLang, 'Timed: 45s/Q', 'টাইমড: ৪৫সে/প্রশ্ন')
                    : tLabel(appLang, 'Untimed Practice', 'সাধারণ অনুশীলন')}
                </span>
              </button>

              {report.activeMistakesCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const mistakeIds = new Set(
                      Object.values(practiceState.mistakes)
                        .filter((m) => !m.masteredAt)
                        .map((m) => m.questionId)
                    );
                    const qs = HSC_CHAPTER_QUESTIONS.filter((q) => mistakeIds.has(q.id));
                    startQuiz({
                      chapterId: 'mixed-mistakes',
                      title: 'All Active Mistakes',
                      titleBn: 'সকল ভুল প্রশ্ন রিভিশন',
                      subjectId: 'mixed',
                      questions: qs,
                      timed: false,
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span className="tabular-nums">
                    {tLabel(
                      appLang,
                      `Retry Mistakes (${report.activeMistakesCount})`,
                      `ভুলগুলো আবার (${report.activeMistakesCount})`
                    )}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Search with Voice */}
          <div className="relative max-w-md">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tLabel(
                appLang,
                'Search chapters by voice or text (e.g. Vector, pH, HTML)...',
                'মাইকে বলে বা লিখে অধ্যায় খুঁজুন (যেমন: ভেক্টর, সন্ধি, HTML)...'
              )}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-24 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:border-violet-500 focus:outline-none"
            />
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={tLabel(appLang, 'Clear chapter search', 'সার্চ মুছুন')}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <VoiceSearchButton
                appLang={appLang}
                showLangChip
                onTranscript={(txt) => setSearchQuery(txt)}
              />
            </div>
          </div>

          {/* Chapter Grid */}
          {visibleChapterRows.length === 0 ? (
            <p className="rounded-xl bg-zinc-50 dark:bg-zinc-900/60 p-6 text-center text-xs text-zinc-500">
              {tLabel(
                appLang,
                'No chapters match your search. Clear the filter to see all chapters.',
                'এই নামে কোনো অধ্যায় পাওয়া যায়নি। ফিল্টার মুছে সব অধ্যায় দেখুন।'
              )}
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {visibleChapterRows.map((row) => {
                const statusMeta = getStatusLabel(row.status, bn);
                const barColor =
                  row.status === 'strong'
                    ? 'bg-emerald-500'
                    : row.status === 'developing'
                      ? 'bg-amber-500'
                      : row.status === 'weak'
                        ? 'bg-rose-500'
                        : 'bg-zinc-300 dark:bg-zinc-700';

                return (
                  <article
                    key={row.meta.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-4 transition-colors hover:border-violet-400/70"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                        <span className="truncate">
                          {tLabel(appLang, row.meta.subjectLabel, row.meta.subjectLabelBn)} ·{' '}
                          {row.meta.paper} · {row.meta.chapterNo}
                        </span>
                        <span className={`font-semibold whitespace-nowrap shrink-0 ${statusMeta.toneClass}`}>
                          {statusMeta.text}
                        </span>
                      </div>
                      <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                        {tLabel(appLang, row.meta.chapterName, row.meta.chapterNameBn)}
                      </h3>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {row.totalQuestions} {bn ? 'টি MCQ' : 'MCQs'}
                        {row.attempts > 0 && (
                          <>
                            {' · '}
                            {row.accuracyPct}% {bn ? 'নির্ভুলতা' : 'accuracy'} ({row.correct}/
                            {row.attempts})
                          </>
                        )}
                        {row.activeMistakes > 0 && (
                          <span className="text-rose-600 dark:text-rose-400 font-medium">
                            {' · '}
                            {row.activeMistakes} {bn ? 'টি ভুল বাকি' : 'to fix'}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="h-1.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                          style={{ width: `${row.accuracyPct ?? 0}%` }}
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => launchChapter(row.meta.id, false)}
                          className="btn-press flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 px-3 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                        >
                          <span>
                            {row.attempts > 0
                              ? tLabel(appLang, 'Practice Again', 'আবার অনুশীলন')
                              : tLabel(appLang, 'Start Chapter', 'শুরু করুন')}
                          </span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        {row.activeMistakes > 0 && (
                          <button
                            type="button"
                            onClick={() => launchChapter(row.meta.id, true)}
                            className="inline-flex items-center justify-center rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 px-2.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {tLabel(appLang, 'Weak Only', 'শুধু ভুল')}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= ACTIVE QUIZ RUNNER ================= */}
      {activeTab === 'practice' && session && (
        <div className="print:hidden space-y-5">
          {/* Quiz header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => setSession(null)}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Back to Chapters', 'অধ্যায় তালিকায় ফিরুন')}</span>
              </button>
              <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 truncate">
                {tLabel(appLang, session.title, session.titleBn)}
              </h3>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
              {session.timed && !session.submitted && (
                <span
                  className={`inline-flex items-center gap-1 font-bold ${
                    session.secondsLeft <= 20
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-zinc-700 dark:text-zinc-200'
                  }`}
                >
                  <Timer className="h-3.5 w-3.5" />
                  {formatTimer(session.secondsLeft)}
                </span>
              )}
              <span className="text-zinc-500 dark:text-zinc-400">
                {sessionScore.answered}/{session.questions.length} {bn ? 'উত্তর' : 'answered'}
              </span>
            </div>
          </div>

          {/* Progress strip */}
          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-300"
              style={{
                width: `${
                  session.submitted
                    ? 100
                    : Math.round(((session.currentIndex + 1) / session.questions.length) * 100)
                }%`,
              }}
            />
          </div>

          {!session.submitted && currentQuestion ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                <span>
                  {bn ? `প্রশ্ন ${session.currentIndex + 1} / ${session.questions.length}` : `Question ${session.currentIndex + 1} of ${session.questions.length}`}
                  {' · '}
                  {currentQuestion.difficulty}
                </span>
                <span>{tLabel(appLang, currentQuestion.subjectLabel, currentQuestion.subjectLabelBn)}</span>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 sm:p-5 space-y-4">
                <div className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-relaxed">
                  <RichMathText
                    text={bn ? currentQuestion.questionBn : currentQuestion.question}
                    compact
                  />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {(bn ? currentQuestion.optionsBn : currentQuestion.options).map((opt, idx) => {
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const isPicked = currentSelected === idx;
                    let cls =
                      'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400 text-zinc-900 dark:text-zinc-100';
                    if (currentAnswered) {
                      if (isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-100 font-semibold';
                      } else if (isPicked) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-900 dark:text-rose-100';
                      } else {
                        cls =
                          'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 opacity-65 text-zinc-600 dark:text-zinc-400';
                      }
                    }

                    return (
                      <button
                        key={`${currentQuestion.id}_opt_${idx}`}
                        type="button"
                        disabled={currentAnswered}
                        onClick={() => handleSelectOption(currentQuestion, idx)}
                        className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span className="font-mono text-xs font-bold shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="min-w-0 flex-1">
                          <RichMathText text={opt} compact />
                        </span>
                        {currentAnswered && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {currentAnswered && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Live Explanation + Automatic Mistake-to-Formula/Note Links */}
                {currentAnswered && (
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      {currentSelected === currentQuestion.correctIndex ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-300">
                            {tLabel(appLang, 'Correct answer', 'সঠিক উত্তর')}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                          <span className="text-rose-700 dark:text-rose-300">
                            {tLabel(
                              appLang,
                              'Added to your Daily Review Queue for revision',
                              'রিভিশনের জন্য আপনার দৈনিক তালিকায় যুক্ত করা হয়েছে'
                            )}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      <RichMathText
                        text={bn ? currentQuestion.explanationBn : currentQuestion.explanation}
                        compact
                      />
                    </div>

                    {(currentFormulaLinks.length > 0 || currentResourceLinks.length > 0) && (
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-200/80 dark:border-zinc-800">
                        <span className="text-[11px] font-medium text-zinc-500">
                          {tLabel(appLang, 'Revise linked concept:', 'সংশ্লিষ্ট সূত্র ও নোট:')}
                        </span>
                        {currentFormulaLinks.map((fl) => (
                          <button
                            key={fl.id}
                            type="button"
                            onClick={() => navigateToFormula(fl.title)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/40 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 whitespace-nowrap cursor-pointer"
                          >
                            <Atom className="h-3 w-3" />
                            <span>{bn && fl.banglaTitle ? fl.banglaTitle : fl.title}</span>
                          </button>
                        ))}
                        {currentResourceLinks.map((rl) => (
                          <button
                            key={rl.id}
                            type="button"
                            onClick={() => navigateToResourceSection(rl.kind)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 whitespace-nowrap cursor-pointer"
                          >
                            <FileText className="h-3 w-3" />
                            <span>{rl.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={session.currentIndex === 0}
                  onClick={() =>
                    setSession((prev) =>
                      prev ? { ...prev, currentIndex: Math.max(0, prev.currentIndex - 1) } : prev
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{tLabel(appLang, 'Previous', 'পূর্ববর্তী')}</span>
                </button>

                <div className="flex items-center gap-2">
                  {session.currentIndex < session.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setSession((prev) =>
                          prev
                            ? {
                                ...prev,
                                currentIndex: Math.min(prev.questions.length - 1, prev.currentIndex + 1),
                              }
                            : prev
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <span>{tLabel(appLang, 'Next', 'পরবর্তী')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => finishSession(session)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{tLabel(appLang, 'Finish & Update Report', 'শেষ করুন ও রিপোর্ট দেখুন')}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Session Results Summary */
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 sm:p-6 space-y-5">
              <div className="text-center space-y-1.5">
                <Trophy className="mx-auto h-9 w-9 text-amber-500" />
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {session.isDiagnostic
                    ? tLabel(appLang, 'Instant Diagnostic Score', 'তাৎক্ষণিক ডায়াগনস্টিক ফলাফল')
                    : tLabel(appLang, 'Instant Chapter Score', 'তাৎক্ষণিক অধ্যায় স্কোর')}
                </p>
                <p className="font-mono text-4xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                  {sessionScore.pct}%
                </p>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 tabular-nums">
                  {bn
                    ? `${session.questions.length}টি প্রশ্নের মধ্যে ${sessionScore.correct}টি সঠিক`
                    : `You scored ${sessionScore.correct} out of ${session.questions.length} correct`}
                </p>
              </div>

              {sessionScore.subjectBreakdown.length > 0 && (
                <div className="mx-auto max-w-2xl space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                  <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {tLabel(appLang, 'Subject-Wise Diagnostic Breakdown', 'বিষয়ভিত্তিক ফলাফল বিশ্লেষণ')}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {sessionScore.subjectBreakdown.map((item) => {
                      const statusText =
                        item.pct >= 75
                          ? tLabel(appLang, 'Strong', 'শক্তিশালী')
                          : item.pct >= 50
                            ? tLabel(appLang, 'Developing', 'অনুশীলন দরকার')
                            : tLabel(appLang, 'Weak', 'দুর্বল');
                      const tone =
                        item.pct >= 75
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : item.pct >= 50
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400';
                      const bar =
                        item.pct >= 75
                          ? 'bg-emerald-500'
                          : item.pct >= 50
                            ? 'bg-amber-500'
                            : 'bg-rose-500';
                      return (
                        <div
                          key={item.subjectId}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {tLabel(appLang, item.label, item.labelBn)}
                            </span>
                            <span className="tabular-nums font-mono text-zinc-600 dark:text-zinc-300">
                              {item.correct}/{item.total} ({item.pct}%) ·{' '}
                              <span className={`font-sans font-semibold ${tone}`}>{statusText}</span>
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                            <div className={`h-full rounded-full ${bar}`} style={{ width: `${item.pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    downloadReportCardPdf({
                      studentName: currentUser.full_name || currentUser.nickname || currentUser.email,
                      college: currentUser.college_name || '',
                      groupLabel: currentUser.hsc_batch
                        ? `${currentUser.section || 'Science'} · ${currentUser.hsc_batch}`
                        : currentUser.section || 'Science',
                      report,
                      bn,
                      latestDiagnostic: {
                        title: session.title,
                        scorePct: sessionScore.pct,
                        correct: sessionScore.correct,
                        total: session.questions.length,
                        breakdown: sessionScore.subjectBreakdown,
                      },
                    });
                    setExportNotice(
                      tLabel(appLang, 'PDF report card exported.', 'PDF রিপোর্ট কার্ড ডাউনলোড হয়েছে।')
                    );
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{tLabel(appLang, 'Export PDF Report Card', 'PDF রিপোর্ট কার্ড ডাউনলোড')}</span>
                </button>

                {sessionScore.wrongIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const retryQs = session.questions.filter((q) =>
                        sessionScore.wrongIds.includes(q.id)
                      );
                      startQuiz({
                        chapterId: session.chapterId,
                        title: `Retry Wrong · ${session.title}`,
                        titleBn: `ভুল প্রশ্ন আবার · ${session.titleBn}`,
                        subjectId: session.subjectId,
                        questions: retryQs,
                        timed: false,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>
                      {tLabel(
                        appLang,
                        `Retry Wrong (${sessionScore.wrongIds.length})`,
                        `ভুলগুলো আবার (${sessionScore.wrongIds.length})`
                      )}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSession(null);
                    setActiveTab('diagnostics');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <FileBarChart2 className="h-3.5 w-3.5" />
                  <span>{tLabel(appLang, 'View Diagnostics', 'দুর্বল অধ্যায় দেখুন')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSession(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap cursor-pointer"
                >
                  <span>{tLabel(appLang, 'All Chapters', 'সব অধ্যায়')}</span>
                </button>
              </div>
              {exportNotice && (
                <p className="text-center text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {exportNotice}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: WEAK-TOPIC DIAGNOSTICS ================= */}
      {activeTab === 'diagnostics' && (
        <div className="print:hidden space-y-6">
          {/* Quick launch diagnostic bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                {tLabel(appLang, 'Run a Fresh Diagnostic Test', 'নতুন ডায়াগনস্টিক টেস্ট দিন')}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {tLabel(
                  appLang,
                  'Instant scoring updates every subject bar and your downloadable PDF report card.',
                  'তাৎক্ষণিক স্কোরের সাথে সাথে প্রতিটি বিষয়ের গ্রাফ ও PDF রিপোর্ট কার্ড আপডেট হবে।'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => launchDiagnosticTest('weak_targeted')}
                className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Target Weak Topics', 'দুর্বল অধ্যায় টেস্ট')}</span>
              </button>
              <button
                type="button"
                onClick={() => launchDiagnosticTest('quick_7')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>{tLabel(appLang, '7Q Baseline', '৭ প্রশ্নের টেস্ট')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadReportCardPdf({
                    studentName: currentUser.full_name || currentUser.nickname || currentUser.email,
                    college: currentUser.college_name || '',
                    groupLabel: currentUser.hsc_batch
                      ? `${currentUser.section || 'Science'} · ${currentUser.hsc_batch}`
                      : currentUser.section || 'Science',
                    report,
                    bn,
                  });
                  setExportNotice(
                    tLabel(appLang, 'PDF report card downloaded.', 'PDF রিপোর্ট কার্ড ডাউনলোড হয়েছে।')
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Export PDF', 'PDF ডাউনলোড')}</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {tLabel(appLang, 'Readiness Score', 'প্রস্তুতি স্কোর')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                {report.readinessScorePct}%
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                {tLabel(appLang, `Grade band: ${report.gradeBand}`, `গ্রেড: ${report.gradeBand}`)}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {tLabel(appLang, 'Chapters Mastered', 'দক্ষ অধ্যায়')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                {report.masteredChapters}/{report.totalChapters}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 tabular-nums">
                {tLabel(appLang, `${report.practicedChapters} practiced`, `${report.practicedChapters}টি অনুশীলন করা`)}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {tLabel(appLang, 'Active Mistakes', 'অসংশোধিত ভুল')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-rose-700 dark:text-rose-400">
                {report.activeMistakesCount}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                {tLabel(appLang, 'Auto-queued for review', 'স্বয়ংক্রিয় রিভিশন তালিকায়')}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {tLabel(appLang, 'Weakest Subject', 'সবচেয়ে দুর্বল বিষয়')}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-amber-700 dark:text-amber-300 truncate">
                {report.weakestSubject
                  ? tLabel(appLang, report.weakestSubject.label, report.weakestSubject.labelBn)
                  : '—'}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 tabular-nums">
                {report.weakestSubject && report.weakestSubject.accuracyPct !== null
                  ? `${report.weakestSubject.accuracyPct}% ${bn ? 'নির্ভুলতা' : 'accuracy'}`
                  : tLabel(appLang, 'Practice to detect', 'অনুশীলন করলে দেখাবে')}
              </p>
            </div>
          </div>

          {/* Subject Breakdown Bars */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {tLabel(appLang, 'Subject-Wise Accuracy Breakdown', 'বিষয়ভিত্তিক নির্ভুলতার চিত্র')}
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {report.subjectSummaries.map((subj) => {
                const st = getStatusLabel(subj.status, bn);
                const barCls =
                  subj.status === 'strong'
                    ? 'bg-emerald-500'
                    : subj.status === 'developing'
                      ? 'bg-amber-500'
                      : subj.status === 'weak'
                        ? 'bg-rose-500'
                        : 'bg-zinc-300 dark:bg-zinc-700';
                return (
                  <div
                    key={subj.subjectId}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {tLabel(appLang, subj.label, subj.labelBn)}
                      </span>
                      <span className="tabular-nums text-zinc-500 dark:text-zinc-400">
                        {subj.accuracyPct !== null ? `${subj.accuracyPct}%` : '—'} ·{' '}
                        <span className={`font-semibold ${st.toneClass}`}>{st.text}</span>
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barCls}`}
                        style={{ width: `${subj.accuracyPct ?? 0}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-zinc-500 tabular-nums">
                      {subj.practicedChapters}/{subj.totalChapters} {bn ? 'অধ্যায় অনুশীলিত' : 'chapters practiced'} ·{' '}
                      {subj.attempts} {bn ? 'উত্তর' : 'attempts'} · {subj.activeMistakes}{' '}
                      {bn ? 'ভুল বাকি' : 'mistakes open'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Priority Weak Chapters Table */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {tLabel(appLang, 'Priority Revision List (Weakest First)', 'অগ্রাধিকার রিভিশন তালিকা (দুর্বল আগে)')}
              </h3>
              <button
                type="button"
                onClick={() => setActiveTab('report')}
                className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                {tLabel(appLang, 'Open Printable Report Card', 'প্রিন্টযোগ্য রিপোর্ট কার্ড দেখুন')}
              </button>
            </div>

            {report.priorityWeakChapters.length === 0 ? (
              <p className="rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-5 text-xs text-zinc-500">
                {tLabel(
                  appLang,
                  'No weak chapters flagged yet. Complete a chapter quiz in the Practice tab to generate your personalized weak-topic plan.',
                  'এখনো কোনো দুর্বল অধ্যায় শনাক্ত হয়নি। অনুশীলন ট্যাব থেকে একটি অধ্যায় কুইজ শেষ করুন।'
                )}
              </p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800">
                {report.priorityWeakChapters.map((row) => {
                  const st = getStatusLabel(row.status, bn);
                  return (
                    <div
                      key={row.meta.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                          {tLabel(appLang, row.meta.subjectLabel, row.meta.subjectLabelBn)} ·{' '}
                          {row.meta.chapterNo}: {tLabel(appLang, row.meta.chapterName, row.meta.chapterNameBn)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-500 tabular-nums">
                          {row.accuracyPct ?? 0}% {bn ? 'নির্ভুলতা' : 'accuracy'} ·{' '}
                          <span className={`font-semibold ${st.toneClass}`}>{st.text}</span> ·{' '}
                          {row.activeMistakes} {bn ? 'টি ভুল প্রশ্ন' : 'active mistake(s)'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {row.meta.formulaQuery && (
                          <button
                            type="button"
                            onClick={() => navigateToFormula(row.meta.formulaQuery!)}
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 whitespace-nowrap cursor-pointer"
                          >
                            <Atom className="h-3 w-3 text-violet-500" />
                            <span>{tLabel(appLang, 'Formula', 'সূত্র')}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => launchChapter(row.meta.id, row.activeMistakes > 0)}
                          className="inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap cursor-pointer"
                        >
                          <span>{tLabel(appLang, 'Revise Now', 'এখনই রিভিশন')}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 3: PRINTABLE REPORT CARD ================= */}
      {activeTab === 'report' && (
        <div className="space-y-4">
          {/* Action bar (hidden when printing) */}
          <div className="print:hidden flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Print Report Card', 'প্রিন্ট রিপোর্ট কার্ড')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  downloadReportCardPdf({
                    studentName: currentUser.full_name || currentUser.nickname || currentUser.email,
                    college: currentUser.college_name || '',
                    groupLabel: currentUser.hsc_batch
                      ? `${currentUser.section || 'Science'} · ${currentUser.hsc_batch}`
                      : currentUser.section || 'Science',
                    report,
                    bn,
                  });
                  setExportNotice(
                    tLabel(
                      appLang,
                      'PDF report card downloaded.',
                      'PDF রিপোর্ট কার্ড ডাউনলোড হয়েছে।'
                    )
                  );
                }}
                className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Download PDF', 'PDF ডাউনলোড')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  exportChapterPracticeJson(currentUser.id);
                  setExportNotice(
                    tLabel(
                      appLang,
                      'Chapter diagnostic backup exported (.json).',
                      'অধ্যায়ভিত্তিক ব্যাকআপ (.json) ডাউনলোড হয়েছে।'
                    )
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 whitespace-nowrap cursor-pointer"
              >
                <span>{tLabel(appLang, 'Export JSON', 'JSON ব্যাকআপ')}</span>
              </button>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 whitespace-nowrap cursor-pointer"
              >
                {tLabel(appLang, 'Reset Stats', 'পরিসংখ্যান রিসেট')}
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs">
                <span className="text-rose-600 dark:text-rose-400 font-medium">
                  {tLabel(appLang, 'Clear all chapter stats?', 'সব অধ্যায় স্কোর মুছে ফেলবেন?')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetChapterPracticeData(currentUser.id);
                    setConfirmReset(false);
                    setExportNotice(
                      tLabel(appLang, 'Chapter practice stats reset.', 'পরিসংখ্যান রিসেট হয়েছে।')
                    );
                  }}
                  className="rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                >
                  {tLabel(appLang, 'Confirm', 'নিশ্চিত')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md border border-zinc-300 dark:border-zinc-700 px-2.5 py-1 text-[11px] cursor-pointer"
                >
                  {tLabel(appLang, 'Cancel', 'বাতিল')}
                </button>
              </div>
            )}
          </div>

          {exportNotice && (
            <p className="print:hidden text-xs text-emerald-700 dark:text-emerald-400 font-medium">
              {exportNotice}
            </p>
          )}

          {/* Printable Sheet */}
          <div className="hsc-report-printable rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-5 sm:p-8 space-y-6 text-zinc-900 dark:text-zinc-100">
            {/* Sheet Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-zinc-300 dark:border-zinc-700 pb-4">
              <div>
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  HSC Ultimate OS
                </p>
                <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-tight">
                  {tLabel(appLang, 'Chapter Readiness Report Card', 'অধ্যায়ভিত্তিক প্রস্তুতি রিপোর্ট কার্ড')}
                </h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {tLabel(appLang, 'Report Date', 'তারিখ')}: {reportDateLabel}
                </p>
              </div>

              <div className="sm:text-right text-xs space-y-0.5">
                <p className="font-bold text-sm">
                  {currentUser.full_name || currentUser.nickname || currentUser.email}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {currentUser.college_name || (bn ? 'এইচএসসি পরীক্ষার্থী' : 'HSC Candidate')}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400">
                  {currentUser.section || 'Science'}
                  {currentUser.hsc_batch ? ` · ${currentUser.hsc_batch}` : ''}
                </p>
              </div>
            </div>

            {/* Key Summary Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
              <div>
                <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Readiness', 'প্রস্তুতি')}</p>
                <p className="font-mono text-2xl font-bold tabular-nums">{report.readinessScorePct}%</p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Accuracy', 'নির্ভুলতা')}</p>
                <p className="font-mono text-2xl font-bold tabular-nums">
                  {report.overallAccuracyPct !== null ? `${report.overallAccuracyPct}%` : '—'}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Grade Band', 'গ্রেড ব্যান্ড')}</p>
                <p className="font-mono text-2xl font-bold">{report.gradeBand}</p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500">{tLabel(appLang, 'Chapters Done', 'অধ্যায় সম্পন্ন')}</p>
                <p className="font-mono text-2xl font-bold tabular-nums">
                  {report.practicedChapters}/{report.totalChapters}
                </p>
              </div>
            </div>

            {/* Subject Table */}
            <div className="space-y-2">
              <h4 className="font-display text-sm font-bold">
                {tLabel(appLang, 'Subject Summary', 'বিষয়ভিত্তিক ফলাফল')}
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400">
                      <th className="py-2 pr-3 font-semibold">{tLabel(appLang, 'Subject', 'বিষয়')}</th>
                      <th className="py-2 px-2 font-semibold tabular-nums">{tLabel(appLang, 'Chapters', 'অধ্যায়')}</th>
                      <th className="py-2 px-2 font-semibold tabular-nums">{tLabel(appLang, 'Attempts', 'উত্তর')}</th>
                      <th className="py-2 px-2 font-semibold tabular-nums">{tLabel(appLang, 'Accuracy', 'নির্ভুলতা')}</th>
                      <th className="py-2 px-2 font-semibold tabular-nums">{tLabel(appLang, 'Mistakes', 'ভুল')}</th>
                      <th className="py-2 pl-2 font-semibold text-right">{tLabel(appLang, 'Status', 'অবস্থা')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {report.subjectSummaries.map((s) => {
                      const st = getStatusLabel(s.status, bn);
                      return (
                        <tr key={s.subjectId}>
                          <td className="py-2 pr-3 font-medium">
                            {tLabel(appLang, s.label, s.labelBn)}
                          </td>
                          <td className="py-2 px-2 font-mono tabular-nums">
                            {s.practicedChapters}/{s.totalChapters}
                          </td>
                          <td className="py-2 px-2 font-mono tabular-nums">{s.attempts}</td>
                          <td className="py-2 px-2 font-mono tabular-nums font-semibold">
                            {s.accuracyPct !== null ? `${s.accuracyPct}%` : '—'}
                          </td>
                          <td className="py-2 px-2 font-mono tabular-nums">{s.activeMistakes}</td>
                          <td className={`py-2 pl-2 text-right font-semibold ${st.toneClass}`}>
                            {st.text}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Weak & Mastered Columns */}
            <div className="grid gap-5 sm:grid-cols-2 border-t border-zinc-200 dark:border-zinc-800 pt-5 text-xs">
              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold text-rose-700 dark:text-rose-400">
                  {tLabel(appLang, 'Needs Immediate Revision', 'জরুরি রিভিশন প্রয়োজন')}
                </h4>
                {report.priorityWeakChapters.length === 0 ? (
                  <p className="text-zinc-500">
                    {tLabel(appLang, 'No weak chapters recorded yet.', 'এখনো কোনো দুর্বল অধ্যায় নেই।')}
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {report.priorityWeakChapters.map((r) => (
                      <li key={r.meta.id} className="tabular-nums">
                        {tLabel(appLang, r.meta.subjectLabel, r.meta.subjectLabelBn)} ({r.meta.chapterNo}):{' '}
                        {tLabel(appLang, r.meta.chapterName, r.meta.chapterNameBn)} —{' '}
                        <span className="font-semibold">{r.accuracyPct ?? 0}%</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  {tLabel(appLang, 'Mastered Chapters (>= 75%)', 'দক্ষ অধ্যায় (>= ৭৫%)')}
                </h4>
                {report.masteredChapterRows.length === 0 ? (
                  <p className="text-zinc-500">
                    {tLabel(
                      appLang,
                      'Score 75% or above in any chapter quiz to unlock it here.',
                      'যেকোনো অধ্যায়ে ৭৫% বা তার বেশি পেলে এখানে দেখাবে।'
                    )}
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {report.masteredChapterRows.slice(0, 8).map((r) => (
                      <li key={r.meta.id} className="tabular-nums">
                        {tLabel(appLang, r.meta.subjectLabel, r.meta.subjectLabelBn)} ({r.meta.chapterNo}):{' '}
                        {tLabel(appLang, r.meta.chapterName, r.meta.chapterNameBn)} —{' '}
                        <span className="font-semibold">{r.accuracyPct ?? 0}%</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-3">
              {tLabel(
                appLang,
                'Practice readiness summary generated locally on this device from HSC Ultimate OS chapter quizzes. Not an official NCTB education board transcript.',
                'এই রিপোর্ট কার্ডটি HSC Ultimate OS-এর অধ্যায়ভিত্তিক অনুশীলনের ভিত্তিতে আপনার ডিভাইসে তৈরি করা হয়েছে। এটি কোনো সরকারি বোর্ড সনদ নয়।'
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
