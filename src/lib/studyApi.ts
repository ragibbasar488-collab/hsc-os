import { firebaseAuth } from './firebase';
import { timedFetch } from './perfDiagnostics';

export interface SqlSavedFormula {
  id: number;
  formulaId: string;
  subject: string;
  title: string;
  note: string;
  createdAt: string;
}

export interface SqlExamAttempt {
  id: number;
  subject: string;
  stream: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  durationSec: number;
  createdAt: string;
}

export interface SqlStudyLog {
  id: number;
  subject: string;
  topic: string;
  minutes: number;
  studyDate: string;
  createdAt: string;
}

export interface SqlAiNote {
  id: number;
  subject: string;
  prompt: string;
  responseText: string;
  createdAt: string;
}

export interface StudySummaryResponse {
  sqlConfigured: boolean;
  savedFormulas: SqlSavedFormula[];
  examAttempts: SqlExamAttempt[];
  studyLogs: SqlStudyLog[];
  aiNotes: SqlAiNote[];
}

export async function getFreshIdToken(): Promise<string> {
  const user = firebaseAuth.currentUser;
  if (!user) {
    throw new Error('Sign in with your verified student account first.');
  }
  return user.getIdToken();
}

async function authedJsonFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const token = await getFreshIdToken();
  const res = await timedFetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function fetchStudySummary(): Promise<StudySummaryResponse> {
  const uid = firebaseAuth.currentUser?.uid || 'anon';
  return authedJsonFetch<StudySummaryResponse>('/api/study/summary', {
    headers: {
      'X-HSC-User-Scope': uid,
    },
  });
}

export function toggleSavedFormulaSql(payload: {
  formulaId: string;
  subject: string;
  title: string;
  note?: string;
}): Promise<{ saved: boolean; record?: SqlSavedFormula }> {
  return authedJsonFetch('/api/study/formulas/toggle', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function recordExamAttemptSql(payload: {
  subject: string;
  stream: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  durationSec: number;
}): Promise<{ record: SqlExamAttempt }> {
  return authedJsonFetch('/api/study/exams', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function addStudyLogSql(payload: {
  subject: string;
  topic: string;
  minutes: number;
  studyDate: string;
}): Promise<{ record: SqlStudyLog }> {
  return authedJsonFetch('/api/study/logs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export type AiSolverMode = 'cq' | 'mcq' | 'similar' | 'essay';

export function askAiSolver(payload: {
  prompt: string;
  subject: string;
  language: 'en' | 'bn' | 'bi';
  mode?: AiSolverMode;
  fastMode?: boolean;
  imageBase64?: string;
  imageMimeType?: string;
  saveToNotes?: boolean;
}): Promise<{ text: string; savedNote: SqlAiNote | null; modelUsed?: string }> {
  return authedJsonFetch('/api/ai/solve', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function generateAiDiagram(payload: {
  topic: string;
  subject: string;
  language?: 'en' | 'bn';
}): Promise<{
  title: string;
  caption: string;
  keyFormula: string;
  labels: string[];
  svgDataUrl: string;
}> {
  return authedJsonFetch('/api/ai/diagram', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function translateAiContentSql(payload: {
  text: string;
  targetLang: 'en' | 'bn';
}): Promise<{ translatedText: string }> {
  return authedJsonFetch('/api/ai/translate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function generateAiTts(payload: {
  text: string;
  voiceName?: 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';
}): Promise<{ audioDataUrl: string }> {
  return authedJsonFetch('/api/ai/tts', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export interface ProAiMockPayload {
  title: string;
  subject: string;
  questions: Array<{
    question: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }>;
}

export interface ProPdfPackPayload {
  title: string;
  subject: string;
  chapter: string;
  overview: string;
  keyFormulas: Array<{
    name: string;
    formula: string;
    variables: string;
    tip: string;
  }>;
  boardPitfalls: string[];
  practiceQuestions: Array<{
    q: string;
    a: string;
  }>;
}

export function generateProAiPack(payload: {
  mode: 'mock' | 'pdf_pack';
  subject: string;
  chapter?: string;
  difficulty?: string;
  language?: 'en' | 'bn';
}): Promise<{ mode: 'mock'; mock: ProAiMockPayload } | { mode: 'pdf_pack'; pack: ProPdfPackPayload }> {
  return authedJsonFetch('/api/ai/pro-pack', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export type DecisionTask = 'grade_answer' | 'categorize_question' | 'verify_claim';

export interface DecisionAnswerItem {
  questionId?: string;
  type?: 'noul' | 'choice' | 'score' | string;
  noul?: number;
  choice?: string;
  score?: number;
  legend?: Record<string, string>;
  probabilities?: Record<string, number>;
  confidence?: number;
}

export interface DecisionEvaluationResponse {
  modelUsed: string;
  task: DecisionTask;
  answers: DecisionAnswerItem[];
}

export function evaluateWithDecisionApi(payload: {
  task: DecisionTask;
  text: string;
  subject?: string;
  referencePrompt?: string;
}): Promise<DecisionEvaluationResponse> {
  return authedJsonFetch<DecisionEvaluationResponse>('/api/ai/decision', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export type DocAnalysisMode = 'summary' | 'extract' | 'qa';

export interface DocumentAnalysisResponse {
  answer: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  modelUsed: string;
}

export async function analyzeDocumentWithAi(params: {
  file: File;
  mode: DocAnalysisMode;
  language: 'en' | 'bn';
  question?: string;
}): Promise<DocumentAnalysisResponse> {
  const token = await getFreshIdToken();
  const formData = new FormData();
  formData.append('file', params.file);
  formData.append('mode', params.mode);
  formData.append('language', params.language);
  if (params.question?.trim()) {
    formData.append('question', params.question.trim());
  }

  const res = await timedFetch('/api/ai/analyze-doc', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = (await res.json().catch(() => ({}))) as DocumentAnalysisResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Document analysis failed (${res.status})`);
  }
  return data;
}

export interface GeneratedPdfFlashcardDeck {
  title: string;
  subject: string;
  description: string;
  cards: Array<{ front: string; back: string; hint: string }>;
  fileName: string;
  modelUsed: string;
}

export async function generateFlashcardsFromPdf(params: {
  file: File;
  cardCount: number;
  subject: string;
  language: 'en' | 'bn';
  focusTopic?: string;
}): Promise<GeneratedPdfFlashcardDeck> {
  const token = await getFreshIdToken();
  const formData = new FormData();
  formData.append('file', params.file);
  formData.append('cardCount', String(params.cardCount));
  formData.append('subject', params.subject);
  formData.append('language', params.language);
  if (params.focusTopic?.trim()) {
    formData.append('focusTopic', params.focusTopic.trim());
  }

  const res = await timedFetch('/api/ai/pdf-flashcards', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = (await res.json().catch(() => ({}))) as GeneratedPdfFlashcardDeck & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `PDF flashcard generation failed (${res.status})`);
  }
  return data;
}

export type SemanticSearchCategory = 'all' | 'formula' | 'practical' | 'syllabus' | 'lab3d' | 'feature';

export interface SemanticSearchMatch {
  id: string;
  category: Exclude<SemanticSearchCategory, 'all'>;
  subject: string;
  title: string;
  banglaTitle?: string;
  subtitle: string;
  targetTab: 'formulas' | 'resources' | 'lab3d' | 'hub' | 'results' | 'ai-studio' | 'games' | 'messages';
  extra?: string;
  score: number;
}

export interface SemanticSearchResponse {
  matches: SemanticSearchMatch[];
  modelUsed: string;
  corpusSize: number;
}

export function searchStudySemantic(payload: {
  query?: string;
  mediaBase64?: string;
  mediaMimeType?: string;
  category?: SemanticSearchCategory;
  topK?: number;
}): Promise<SemanticSearchResponse> {
  return authedJsonFetch<SemanticSearchResponse>('/api/ai/semantic-search', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export interface FormulaDerivationStep {
  stepNumber: number;
  title: string;
  equationLatex: string;
  explanation: string;
}

export interface GeneratedFormulaVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface GeneratedFormulaPayload {
  title: string;
  banglaTitle?: string;
  subject: string;
  chapter: string;
  formulaLatex: string;
  formulaPlain: string;
  siUnit: string;
  coreIdea: string;
  boardTip?: string;
  exampleQuestion?: string;
  exampleSolutionLatex?: string;
  variables: GeneratedFormulaVariable[];
  derivationSteps: FormulaDerivationStep[];
}

export interface FormulaAiAssistResponse {
  text: string;
  summary?: string;
  keyCondition?: string;
  steps?: FormulaDerivationStep[];
  generatedFormula?: GeneratedFormulaPayload;
  modelUsed?: string;
  cached?: boolean;
}

export function askFormulaAiAssist(
  payload: {
    title: string;
    formula: string;
    subject: string;
    chapter?: string;
    variables?: string;
    question?: string;
    mode?: 'explain' | 'solve' | 'derive' | 'generate';
    language: 'en' | 'bn';
  },
  signal?: AbortSignal
): Promise<FormulaAiAssistResponse> {
  return authedJsonFetch<FormulaAiAssistResponse>('/api/ai/formula-assist', {
    method: 'POST',
    body: JSON.stringify(payload),
    signal,
  });
}

export interface GeneratedChapterMcqItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  formulaHint?: string;
}

export interface GeneratedChapterMcqResponse {
  subject: string;
  paper: string;
  chapterName: string;
  difficulty: 'easy' | 'board' | 'admission';
  language: 'en' | 'bn' | 'bi';
  questions: GeneratedChapterMcqItem[];
  modelUsed?: string;
}

export function generateChapterAiMcqs(
  payload: {
    subject: string;
    paper: string;
    chapterName: string;
    count: number;
    difficulty: 'easy' | 'board' | 'admission';
    language: 'en' | 'bn' | 'bi';
  },
  signal?: AbortSignal
): Promise<GeneratedChapterMcqResponse> {
  return authedJsonFetch<GeneratedChapterMcqResponse>('/api/ai/chapter-mcq', {
    method: 'POST',
    body: JSON.stringify(payload),
    signal,
  });
}

interface SseStreamResult {
  modelUsed?: string;
  savedNote?: SqlAiNote | null;
  cached?: boolean;
  fileName?: string;
  sizeBytes?: number;
}

async function readSseStreamResponse(
  res: Response,
  onDelta: (delta: string) => void
): Promise<SseStreamResult> {
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || `Request failed (${res.status})`);
  }

  const reader = res.body?.getReader();
  if (!reader) {
    throw new Error('Streaming is not supported in this browser.');
  }

  const decoder = new TextDecoder();
  let buffer = '';
  const meta: SseStreamResult = {};

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split('\n\n');
    buffer = frames.pop() || '';
    for (const frame of frames) {
      const line = frame.trim();
      if (!line.startsWith('data:')) continue;
      const jsonText = line.slice(5).trim();
      if (!jsonText) continue;
      let parsed: {
        delta?: string;
        done?: boolean;
        error?: string;
        modelUsed?: string;
        savedNote?: SqlAiNote | null;
        cached?: boolean;
        fileName?: string;
        sizeBytes?: number;
      };
      try {
        parsed = JSON.parse(jsonText) as typeof parsed;
      } catch {
        continue;
      }
      if (parsed.error) {
        throw new Error(parsed.error);
      }
      if (parsed.delta) {
        onDelta(parsed.delta);
      }
      if (parsed.modelUsed) meta.modelUsed = parsed.modelUsed;
      if (parsed.savedNote !== undefined) meta.savedNote = parsed.savedNote;
      if (parsed.cached !== undefined) meta.cached = parsed.cached;
      if (parsed.fileName) meta.fileName = parsed.fileName;
      if (typeof parsed.sizeBytes === 'number') meta.sizeBytes = parsed.sizeBytes;
    }
  }
  return meta;
}

async function consumeSseStream(
  url: string,
  body: Record<string, unknown>,
  onDelta: (delta: string) => void,
  signal?: AbortSignal
): Promise<SseStreamResult> {
  const token = await getFreshIdToken();
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
    signal,
  });
  return readSseStreamResponse(res, onDelta);
}

export function solveAiStream(
  payload: {
    prompt: string;
    subject: string;
    language: 'en' | 'bn' | 'bi';
    mode?: 'cq' | 'mcq' | 'similar' | 'essay' | 'formula';
    fastMode?: boolean;
    imageBase64?: string;
    imageMimeType?: string;
    saveToNotes?: boolean;
  },
  onDelta: (delta: string) => void,
  signal?: AbortSignal
): Promise<SseStreamResult> {
  return consumeSseStream('/api/ai/solve-stream', payload, onDelta, signal);
}

export async function streamAnalyzeDocument(
  payload: {
    file: File;
    mode: DocAnalysisMode;
    language: 'en' | 'bn';
    question?: string;
  },
  onDelta: (delta: string) => void,
  signal?: AbortSignal
): Promise<SseStreamResult> {
  const token = await getFreshIdToken();
  const form = new FormData();
  form.append('file', payload.file);
  form.append('mode', payload.mode);
  form.append('language', payload.language);
  if (payload.question) {
    form.append('question', payload.question);
  }
  const res = await fetch('/api/ai/analyze-doc-stream', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: form,
    signal,
  });
  return readSseStreamResponse(res, onDelta);
}

export interface CreativeCqQuestion {
  id: string;
  subject: string;
  paper: string;
  chapterName: string;
  boardTag?: string;
  title: string;
  stem: string;
  partK: string;
  partKh: string;
  partG: string;
  partGh: string;
  formulaHint?: string;
  keyAnswerG?: string;
  keyAnswerGh?: string;
}

export interface CqPartGrade {
  part: string;
  score: number;
  max: number;
  feedback: string;
  missingPoints?: string;
  modelAnswer: string;
}

export interface CqGradeResult {
  totalScore: number;
  maxScore: number;
  verdict: string;
  overallTip?: string;
  parts: CqPartGrade[];
}

export function generateCreativeCq(
  payload: {
    subject: string;
    paper: string;
    chapterName: string;
    language: 'en' | 'bn';
    difficulty?: 'board' | 'hard';
  },
  signal?: AbortSignal
): Promise<{ cq: CreativeCqQuestion; modelUsed?: string }> {
  return authedJsonFetch('/api/ai/cq-generate', {
    method: 'POST',
    body: JSON.stringify(payload),
    signal,
  });
}

export function gradeCreativeCq(
  payload: {
    subject: string;
    stem: string;
    partK: string;
    partKh: string;
    partG: string;
    partGh: string;
    ansK: string;
    ansKh: string;
    ansG: string;
    ansGh: string;
    language: 'en' | 'bn';
  },
  signal?: AbortSignal
): Promise<{ grade: CqGradeResult; modelUsed?: string }> {
  return authedJsonFetch('/api/ai/cq-grade', {
    method: 'POST',
    body: JSON.stringify(payload),
    signal,
  });
}

export function streamWritingCheck(
  payload: {
    writingType: string;
    topic: string;
    text: string;
    language: 'en' | 'bn';
  },
  onDelta: (delta: string) => void,
  signal?: AbortSignal
): Promise<{ modelUsed?: string }> {
  return consumeSseStream('/api/ai/writing-check-stream', payload, onDelta, signal);
}

export interface PersonalChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  modelUsed?: string;
  imagePreview?: string;
}

export function streamPersonalAiChat(
  payload: {
    message: string;
    history: Array<{ role: 'user' | 'assistant'; text: string }>;
    subject: string;
    language: 'en' | 'bn' | 'bi';
    imageBase64?: string;
    imageMimeType?: string;
  },
  onDelta: (delta: string) => void,
  signal?: AbortSignal
): Promise<SseStreamResult> {
  return consumeSseStream('/api/ai/chat-stream', payload, onDelta, signal);
}






