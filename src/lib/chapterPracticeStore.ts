import {
  CHAPTER_SUBJECT_FILTERS,
  HSC_CHAPTER_CATALOG,
  HSC_CHAPTER_QUESTIONS,
  type ChapterMeta,
  type ChapterPracticeQuestion,
  type ChapterSubjectId,
} from '../data/hscChapterBank';
import { HSC_FORMULAS } from '../data/hscFormulas';

export interface ChapterStatRecord {
  chapterId: string;
  subjectId: ChapterSubjectId;
  attempts: number;
  correct: number;
  wrong: number;
  lastPracticedAt: number;
  bestAccuracyPct: number;
}

export interface MistakeRecord {
  questionId: string;
  subjectId: ChapterSubjectId;
  chapterId: string;
  chapterName: string;
  chapterNameBn: string;
  wrongCount: number;
  lastWrongAt: number;
  masteredAt?: number;
}

export interface ChapterQuizSessionSummary {
  id: string;
  chapterId: string;
  label: string;
  labelBn: string;
  subjectId: ChapterSubjectId | 'mixed';
  total: number;
  correct: number;
  accuracyPct: number;
  completedAt: number;
}

export interface ChapterPracticeState {
  schema: 'hsc_os_chapter_practice_v1';
  chapterStats: Record<string, ChapterStatRecord>;
  mistakes: Record<string, MistakeRecord>;
  recentSessions: ChapterQuizSessionSummary[];
  dailyCompletedByDate: Record<string, string[]>;
  updatedAt: number;
}

export type ChapterStatus = 'strong' | 'developing' | 'weak' | 'unstarted';

export interface ChapterDiagnosticRow {
  meta: ChapterMeta;
  totalQuestions: number;
  attempts: number;
  correct: number;
  wrong: number;
  accuracyPct: number | null;
  bestAccuracyPct: number | null;
  activeMistakes: number;
  lastPracticedAt: number | null;
  status: ChapterStatus;
}

export interface SubjectDiagnosticSummary {
  subjectId: ChapterSubjectId;
  label: string;
  labelBn: string;
  group: 'Science' | 'Common';
  totalChapters: number;
  practicedChapters: number;
  masteredChapters: number;
  weakChapters: number;
  attempts: number;
  correct: number;
  wrong: number;
  accuracyPct: number | null;
  activeMistakes: number;
  status: ChapterStatus;
}

export interface ChapterDiagnosticsReport {
  generatedAt: number;
  totalChapters: number;
  practicedChapters: number;
  masteredChapters: number;
  developingChapters: number;
  weakChapters: number;
  totalAttempts: number;
  totalCorrect: number;
  totalWrong: number;
  overallAccuracyPct: number | null;
  readinessScorePct: number;
  gradeBand: 'A+' | 'A' | 'A-' | 'B' | 'C' | 'Focus' | 'New';
  activeMistakesCount: number;
  weakestSubject: SubjectDiagnosticSummary | null;
  strongestSubject: SubjectDiagnosticSummary | null;
  subjectSummaries: SubjectDiagnosticSummary[];
  chapterRows: ChapterDiagnosticRow[];
  priorityWeakChapters: ChapterDiagnosticRow[];
  masteredChapterRows: ChapterDiagnosticRow[];
  recentSessions: ChapterQuizSessionSummary[];
}

export interface DailyReviewQueueItem {
  id: string;
  kind: 'mistake_mcq' | 'saved_formula';
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  subjectLabel: string;
  chapterId?: string;
  questionId?: string;
  formulaId?: string;
  formulaQuery?: string;
  wrongCount?: number;
  priority: number;
  completedToday: boolean;
}

export const CHAPTER_PRACTICE_UPDATED_EVENT = 'hsc-os-chapter-practice-updated';

function getStorageKey(userId: string): string {
  return `hsc_os_chapter_practice_v1_${userId || 'guest'}`;
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyChapterPracticeState(): ChapterPracticeState {
  return {
    schema: 'hsc_os_chapter_practice_v1',
    chapterStats: {},
    mistakes: {},
    recentSessions: [],
    dailyCompletedByDate: {},
    updatedAt: Date.now(),
  };
}

export function loadChapterPracticeState(userId: string): ChapterPracticeState {
  if (typeof window === 'undefined') return createEmptyChapterPracticeState();
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return createEmptyChapterPracticeState();
    const parsed = JSON.parse(raw) as Partial<ChapterPracticeState>;
    if (!parsed || typeof parsed !== 'object') return createEmptyChapterPracticeState();
    return {
      schema: 'hsc_os_chapter_practice_v1',
      chapterStats: parsed.chapterStats && typeof parsed.chapterStats === 'object' ? parsed.chapterStats : {},
      mistakes: parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {},
      recentSessions: Array.isArray(parsed.recentSessions) ? parsed.recentSessions.slice(0, 30) : [],
      dailyCompletedByDate:
        parsed.dailyCompletedByDate && typeof parsed.dailyCompletedByDate === 'object'
          ? parsed.dailyCompletedByDate
          : {},
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return createEmptyChapterPracticeState();
  }
}

export function saveChapterPracticeState(userId: string, state: ChapterPracticeState): void {
  if (typeof window === 'undefined') return;
  const payload: ChapterPracticeState = {
    ...state,
    schema: 'hsc_os_chapter_practice_v1',
    updatedAt: Date.now(),
  };
  try {
    window.localStorage.setItem(getStorageKey(userId), JSON.stringify(payload));
  } catch {
    // ignore storage quota errors gracefully
  }
  window.dispatchEvent(
    new CustomEvent(CHAPTER_PRACTICE_UPDATED_EVENT, { detail: { userId } })
  );
}

export function recordChapterAnswer(
  userId: string,
  question: ChapterPracticeQuestion,
  isCorrect: boolean
): ChapterPracticeState {
  const state = loadChapterPracticeState(userId);
  const now = Date.now();
  const prev = state.chapterStats[question.chapterId] || {
    chapterId: question.chapterId,
    subjectId: question.subjectId,
    attempts: 0,
    correct: 0,
    wrong: 0,
    lastPracticedAt: now,
    bestAccuracyPct: 0,
  };

  const attempts = prev.attempts + 1;
  const correct = prev.correct + (isCorrect ? 1 : 0);
  const wrong = prev.wrong + (isCorrect ? 0 : 1);
  const accuracy = Math.round((correct / attempts) * 100);

  state.chapterStats[question.chapterId] = {
    ...prev,
    attempts,
    correct,
    wrong,
    lastPracticedAt: now,
    bestAccuracyPct: Math.max(prev.bestAccuracyPct, accuracy),
  };

  if (!isCorrect) {
    const existing = state.mistakes[question.id];
    state.mistakes[question.id] = {
      questionId: question.id,
      subjectId: question.subjectId,
      chapterId: question.chapterId,
      chapterName: question.chapterName,
      chapterNameBn: question.chapterNameBn,
      wrongCount: (existing?.wrongCount || 0) + 1,
      lastWrongAt: now,
      masteredAt: undefined,
    };
  } else if (state.mistakes[question.id]) {
    state.mistakes[question.id] = {
      ...state.mistakes[question.id],
      masteredAt: now,
    };
  }

  saveChapterPracticeState(userId, state);
  return state;
}

export function recordChapterSessionComplete(
  userId: string,
  summary: Omit<ChapterQuizSessionSummary, 'id' | 'completedAt'>
): ChapterPracticeState {
  const state = loadChapterPracticeState(userId);
  const entry: ChapterQuizSessionSummary = {
    ...summary,
    id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    completedAt: Date.now(),
  };

  if (summary.chapterId && summary.chapterId !== 'mixed-mistakes') {
    const prev = state.chapterStats[summary.chapterId];
    if (prev) {
      state.chapterStats[summary.chapterId] = {
        ...prev,
        bestAccuracyPct: Math.max(prev.bestAccuracyPct, summary.accuracyPct),
        lastPracticedAt: entry.completedAt,
      };
    }
  }

  state.recentSessions = [entry, ...state.recentSessions].slice(0, 25);
  saveChapterPracticeState(userId, state);
  return state;
}

export function toggleDailyQueueItemDone(userId: string, itemId: string): ChapterPracticeState {
  const state = loadChapterPracticeState(userId);
  const today = getTodayDateKey();
  const current = new Set(state.dailyCompletedByDate[today] || []);
  if (current.has(itemId)) {
    current.delete(itemId);
  } else {
    current.add(itemId);
  }
  state.dailyCompletedByDate[today] = Array.from(current);
  // Keep only last 14 days to stay compact
  const keys = Object.keys(state.dailyCompletedByDate).sort().reverse().slice(0, 14);
  const pruned: Record<string, string[]> = {};
  for (const k of keys) pruned[k] = state.dailyCompletedByDate[k];
  state.dailyCompletedByDate = pruned;
  saveChapterPracticeState(userId, state);
  return state;
}

export function resetChapterPracticeData(userId: string): ChapterPracticeState {
  const empty = createEmptyChapterPracticeState();
  saveChapterPracticeState(userId, empty);
  return empty;
}

export function readSavedFormulaIdsForUser(userId: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`hsc_os_formula_vault_summary_${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { savedFormulaIds?: unknown };
    if (!Array.isArray(parsed?.savedFormulaIds)) return [];
    return parsed.savedFormulaIds.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function getAccuracyStatus(accuracyPct: number | null): ChapterStatus {
  if (accuracyPct === null) return 'unstarted';
  if (accuracyPct >= 75) return 'strong';
  if (accuracyPct >= 50) return 'developing';
  return 'weak';
}

export function computeGradeBand(
  accuracyPct: number | null
): ChapterDiagnosticsReport['gradeBand'] {
  if (accuracyPct === null) return 'New';
  if (accuracyPct >= 80) return 'A+';
  if (accuracyPct >= 70) return 'A';
  if (accuracyPct >= 60) return 'A-';
  if (accuracyPct >= 50) return 'B';
  if (accuracyPct >= 40) return 'C';
  return 'Focus';
}

export function buildChapterDiagnosticsReport(
  userId: string,
  allQuestions: ChapterPracticeQuestion[] = HSC_CHAPTER_QUESTIONS
): ChapterDiagnosticsReport {
  const state = loadChapterPracticeState(userId);
  const questionsByChapter = new Map<string, number>();
  for (const q of allQuestions) {
    questionsByChapter.set(q.chapterId, (questionsByChapter.get(q.chapterId) || 0) + 1);
  }

  const activeMistakesByChapter = new Map<string, number>();
  let activeMistakesCount = 0;
  for (const m of Object.values(state.mistakes)) {
    if (!m.masteredAt) {
      activeMistakesCount += 1;
      activeMistakesByChapter.set(m.chapterId, (activeMistakesByChapter.get(m.chapterId) || 0) + 1);
    }
  }

  const chapterRows: ChapterDiagnosticRow[] = HSC_CHAPTER_CATALOG.map((meta) => {
    const stat = state.chapterStats[meta.id];
    const attempts = stat?.attempts || 0;
    const correct = stat?.correct || 0;
    const wrong = stat?.wrong || 0;
    const accuracyPct = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
    return {
      meta,
      totalQuestions: questionsByChapter.get(meta.id) || 0,
      attempts,
      correct,
      wrong,
      accuracyPct,
      bestAccuracyPct: attempts > 0 ? stat?.bestAccuracyPct ?? accuracyPct : null,
      activeMistakes: activeMistakesByChapter.get(meta.id) || 0,
      lastPracticedAt: stat?.lastPracticedAt || null,
      status: getAccuracyStatus(accuracyPct),
    };
  });

  const subjectSummaries: SubjectDiagnosticSummary[] = CHAPTER_SUBJECT_FILTERS.map((subj) => {
    const rows = chapterRows.filter((r) => r.meta.subjectId === subj.id);
    const attempts = rows.reduce((sum, r) => sum + r.attempts, 0);
    const correct = rows.reduce((sum, r) => sum + r.correct, 0);
    const wrong = rows.reduce((sum, r) => sum + r.wrong, 0);
    const accuracyPct = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
    return {
      subjectId: subj.id,
      label: subj.label,
      labelBn: subj.labelBn,
      group: subj.group,
      totalChapters: rows.length,
      practicedChapters: rows.filter((r) => r.attempts > 0).length,
      masteredChapters: rows.filter((r) => r.status === 'strong').length,
      weakChapters: rows.filter((r) => r.status === 'weak').length,
      attempts,
      correct,
      wrong,
      accuracyPct,
      activeMistakes: rows.reduce((sum, r) => sum + r.activeMistakes, 0),
      status: getAccuracyStatus(accuracyPct),
    };
  });

  const practicedSubjects = subjectSummaries
    .filter((s) => s.accuracyPct !== null)
    .sort((a, b) => (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0));

  const totalAttempts = chapterRows.reduce((sum, r) => sum + r.attempts, 0);
  const totalCorrect = chapterRows.reduce((sum, r) => sum + r.correct, 0);
  const totalWrong = chapterRows.reduce((sum, r) => sum + r.wrong, 0);
  const overallAccuracyPct =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
  const practicedChapters = chapterRows.filter((r) => r.attempts > 0).length;
  const masteredChapters = chapterRows.filter((r) => r.status === 'strong').length;
  const developingChapters = chapterRows.filter((r) => r.status === 'developing').length;
  const weakChapters = chapterRows.filter((r) => r.status === 'weak').length;

  // Readiness blends accuracy (70%) + chapter coverage (30%) so both matter honestly
  const coveragePct =
    chapterRows.length > 0 ? (practicedChapters / chapterRows.length) * 100 : 0;
  const readinessScorePct =
    overallAccuracyPct === null
      ? 0
      : Math.round(overallAccuracyPct * 0.7 + coveragePct * 0.3);

  const priorityWeakChapters = chapterRows
    .filter((r) => r.attempts > 0 && (r.status === 'weak' || r.status === 'developing' || r.activeMistakes > 0))
    .sort((a, b) => {
      if (b.activeMistakes !== a.activeMistakes) return b.activeMistakes - a.activeMistakes;
      return (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0);
    })
    .slice(0, 6);

  const masteredChapterRows = chapterRows
    .filter((r) => r.status === 'strong')
    .sort((a, b) => (b.accuracyPct ?? 0) - (a.accuracyPct ?? 0));

  return {
    generatedAt: Date.now(),
    totalChapters: chapterRows.length,
    practicedChapters,
    masteredChapters,
    developingChapters,
    weakChapters,
    totalAttempts,
    totalCorrect,
    totalWrong,
    overallAccuracyPct,
    readinessScorePct,
    gradeBand: computeGradeBand(overallAccuracyPct),
    activeMistakesCount,
    weakestSubject: practicedSubjects[0] || null,
    strongestSubject:
      practicedSubjects.length > 0 ? practicedSubjects[practicedSubjects.length - 1] : null,
    subjectSummaries,
    chapterRows,
    priorityWeakChapters,
    masteredChapterRows,
    recentSessions: state.recentSessions,
  };
}

export function buildDailyReviewQueue(params: {
  userId: string;
  allQuestions?: ChapterPracticeQuestion[];
  limit?: number;
}): {
  items: DailyReviewQueueItem[];
  overdueMistakeIds: string[];
  savedFormulaCount: number;
  completedTodayCount: number;
} {
  const { userId, allQuestions = HSC_CHAPTER_QUESTIONS, limit = 6 } = params;
  const state = loadChapterPracticeState(userId);
  const today = getTodayDateKey();
  const completedSet = new Set(state.dailyCompletedByDate[today] || []);

  const questionMap = new Map<string, ChapterPracticeQuestion>();
  for (const q of allQuestions) questionMap.set(q.id, q);

  const activeMistakes = Object.values(state.mistakes)
    .filter((m) => !m.masteredAt && questionMap.has(m.questionId))
    .sort((a, b) => {
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return a.lastWrongAt - b.lastWrongAt;
    });

  const savedIds = readSavedFormulaIdsForUser(userId);
  const formulaMap = new Map(HSC_FORMULAS.map((f) => [f.id, f]));
  const savedFormulas = savedIds
    .map((id) => formulaMap.get(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const mistakeQuota = Math.min(activeMistakes.length, Math.max(3, Math.ceil(limit / 2)));
  const mistakeItems: DailyReviewQueueItem[] = activeMistakes
    .slice(0, mistakeQuota)
    .map((m) => {
      const q = questionMap.get(m.questionId)!;
      const itemId = `mcq:${m.questionId}`;
      const cleanPrompt = q.question.replace(/\$/g, '').slice(0, 74);
      const cleanPromptBn = q.questionBn.replace(/\$/g, '').slice(0, 74);
      return {
        id: itemId,
        kind: 'mistake_mcq',
        title: `${q.chapterName}`,
        titleBn: `${q.chapterNameBn}`,
        subtitle: cleanPrompt + (q.question.length > 74 ? '…' : ''),
        subtitleBn: cleanPromptBn + (q.questionBn.length > 74 ? '…' : ''),
        subjectLabel: q.subjectLabel,
        chapterId: q.chapterId,
        questionId: q.id,
        wrongCount: m.wrongCount,
        priority: m.wrongCount * 10,
        completedToday: completedSet.has(itemId),
      };
    });

  const formulaQuota = Math.max(0, limit - mistakeItems.length);
  const formulaItems: DailyReviewQueueItem[] = savedFormulas
    .slice(0, formulaQuota)
    .map((f, idx) => {
      const itemId = `formula:${f.id}`;
      return {
        id: itemId,
        kind: 'saved_formula',
        title: f.title,
        titleBn: f.banglaTitle || f.title,
        subtitle: `${f.subject} · ${f.chapter}`,
        subtitleBn: `${f.subject} · ${f.chapter}`,
        subjectLabel: f.subject,
        formulaId: f.id,
        formulaQuery: f.title,
        priority: Math.max(1, 5 - idx),
        completedToday: completedSet.has(itemId),
      };
    });

  // Interleave mistakes and formulas nicely for balanced daily recall
  const items: DailyReviewQueueItem[] = [];
  const maxLen = Math.max(mistakeItems.length, formulaItems.length);
  for (let i = 0; i < maxLen && items.length < limit; i++) {
    if (mistakeItems[i]) items.push(mistakeItems[i]);
    if (formulaItems[i] && items.length < limit) items.push(formulaItems[i]);
  }

  return {
    items,
    overdueMistakeIds: activeMistakes.map((m) => m.questionId),
    savedFormulaCount: savedFormulas.length,
    completedTodayCount: items.filter((item) => item.completedToday).length,
  };
}

export function exportChapterPracticeJson(userId: string): void {
  const state = loadChapterPracticeState(userId);
  const json = JSON.stringify(state, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStamp = getTodayDateKey();
  a.href = url;
  a.download = `hsc-chapter-diagnostics-${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getStatusLabel(
  status: ChapterStatus,
  bn: boolean
): { text: string; toneClass: string } {
  switch (status) {
    case 'strong':
      return {
        text: bn ? 'শক্তিশালী' : 'Strong',
        toneClass: 'text-emerald-700 dark:text-emerald-300',
      };
    case 'developing':
      return {
        text: bn ? 'অনুশীলন দরকার' : 'Developing',
        toneClass: 'text-amber-700 dark:text-amber-300',
      };
    case 'weak':
      return {
        text: bn ? 'দুর্বল' : 'Weak',
        toneClass: 'text-rose-700 dark:text-rose-300',
      };
    default:
      return {
        text: bn ? 'শুরু হয়নি' : 'Not started',
        toneClass: 'text-zinc-500 dark:text-zinc-400',
      };
  }
}
