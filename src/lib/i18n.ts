import {
  CONSTANT_BANGLA,
  FORMULA_BANGLA,
  MCQ_BANGLA,
  STREAM_LABELS_BN,
  SYLLABUS_BANGLA,
  type AppLanguage,
} from '../data/hscBanglaTranslations';
import type {
  HscConstantEntry,
  HscFormulaEntry,
  HscMcqQuestion,
  HscSyllabusChapter,
} from '../data/hscFormulas';
import { translateAiContentSql } from './studyApi';

export type { AppLanguage };

export function tLabel(lang: AppLanguage, en: string, bn: string): string {
  return lang === 'bn' ? bn : en;
}

export function translateStreamLabel(stream: string, lang: AppLanguage): string {
  if (lang === 'bn') {
    return STREAM_LABELS_BN[stream] || stream;
  }
  return stream;
}

export interface TranslatedFormulaView {
  subject: string;
  chapter: string;
  title: string;
  secondaryTitle: string;
  variables: string;
  siUnit: string;
  boardTip: string;
}

export function translateFormulaEntry(
  entry: HscFormulaEntry,
  lang: AppLanguage
): TranslatedFormulaView {
  if (lang === 'bn') {
    const bn = FORMULA_BANGLA[entry.id];
    return {
      subject: bn?.subject ?? entry.subject,
      chapter: bn?.chapter ?? entry.chapter,
      title: entry.banglaTitle || entry.title,
      secondaryTitle: entry.title,
      variables: bn?.variables ?? entry.variables,
      siUnit: bn?.siUnit ?? entry.siUnit,
      boardTip: bn?.boardTip ?? entry.boardTip,
    };
  }
  return {
    subject: entry.subject,
    chapter: entry.chapter,
    title: entry.title,
    secondaryTitle: entry.banglaTitle || '',
    variables: entry.variables,
    siUnit: entry.siUnit,
    boardTip: entry.boardTip,
  };
}

export function translateConstantEntry(
  entry: HscConstantEntry,
  lang: AppLanguage
): { name: string; usage: string } {
  if (lang === 'bn') {
    const bn = CONSTANT_BANGLA[entry.symbol];
    if (bn) return bn;
  }
  return { name: entry.name, usage: entry.usage };
}

export function translateSyllabusChapter(
  entry: HscSyllabusChapter,
  lang: AppLanguage
): { subject: string; chapter: string; weightage: string; explanation?: string } {
  if (lang === 'bn') {
    const bn = SYLLABUS_BANGLA[entry.id];
    if (bn) return bn;
  }
  return {
    subject: entry.subject,
    chapter: entry.chapter,
    weightage: entry.weightage,
    explanation: entry.explanation,
  };
}

export function translateMcqQuestion(
  entry: HscMcqQuestion,
  lang: AppLanguage
): {
  subject: string;
  question: string;
  options: [string, string, string, string];
  explanation: string;
} {
  if (lang === 'bn') {
    const bn = MCQ_BANGLA[entry.id];
    if (bn) return bn;
  }
  return {
    subject: entry.subject,
    question: entry.question,
    options: entry.options,
    explanation: entry.explanation,
  };
}

export const SUBJECT_LABELS_BN: Record<string, string> = {
  'Physics 1st & 2nd Paper': 'পদার্থবিজ্ঞান ১ম ও ২য় পত্র',
  'Chemistry 1st & 2nd Paper': 'রসায়ন ১ম ও ২য় পত্র',
  'Higher Math 1st & 2nd Paper': 'উচ্চতর গণিত ১ম ও ২য় পত্র',
  'Biology 1st & 2nd Paper': 'জীববিজ্ঞান ১ম ও ২য় পত্র',
  'ICT (Digital Logic, HTML, C, SQL)': 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
  'Accounting & Finance': 'হিসাববিজ্ঞান ও ফিন্যান্স',
  'Economics, Civics & Humanities': 'অর্থনীতি, পৌরনীতি ও মানবিক',
  'Bangla & English Grammar': 'বাংলা ও ইংরেজি ব্যাকরণ',
};

export function translateSubjectLabel(subject: string, lang: AppLanguage): string {
  if (lang === 'bn') {
    return SUBJECT_LABELS_BN[subject] || subject;
  }
  return subject;
}

// Client-side cache for translated dynamic AI responses to make toggling EN <-> BN instant
const aiTranslationCache = new Map<string, string>();

function makeCacheKey(text: string, targetLang: AppLanguage): string {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return `${targetLang}:${text.length}:${hash}`;
}

export function containsBanglaScript(text: string): boolean {
  return /[\u0980-\u09FF]/.test(text);
}

export async function translateAiResponse(
  text: string,
  targetLang: AppLanguage
): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return text;

  const key = makeCacheKey(trimmed, targetLang);
  const cached = aiTranslationCache.get(key);
  if (cached) return cached;

  const res = await translateAiContentSql({ text: trimmed, targetLang });
  const translated = res.translatedText.trim() || trimmed;
  aiTranslationCache.set(key, translated);

  // Also cache reverse lookup so toggling right back to original is instant
  const sourceLang: AppLanguage = targetLang === 'bn' ? 'en' : 'bn';
  const reverseKey = makeCacheKey(translated, sourceLang);
  if (!aiTranslationCache.has(reverseKey)) {
    aiTranslationCache.set(reverseKey, trimmed);
  }
  return translated;
}
