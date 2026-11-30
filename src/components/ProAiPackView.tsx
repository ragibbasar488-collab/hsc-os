import {
  BookOpenCheck,
  CheckCircle2,
  Crown,
  FileDown,
  Lock,
  Printer,
  Sparkles,
  Trophy,
  Video,
  XCircle,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { checkinStudyStreak } from '../lib/store';
import {
  generateProAiPack,
  type ProAiMockPayload,
  type ProPdfPackPayload,
} from '../lib/studyApi';
import type { User } from '../types';

interface ProAiPackViewProps {
  currentUser: User;
  appLang: AppLanguage;
  hasPro: boolean;
  onRequestSpotlightUnlock: () => void;
  spotlightUnlocked: boolean;
}

const PACK_SUBJECTS = [
  'Physics 1st Paper',
  'Physics 2nd Paper',
  'Chemistry 1st Paper',
  'Chemistry 2nd Paper',
  'Higher Math 1st Paper',
  'Higher Math 2nd Paper',
  'Biology 1st & 2nd Paper',
  'ICT (Digital Logic, C, SQL)',
  'Accounting 1st & 2nd Paper',
  'Finance & Banking',
  'Economics & Civics',
  'Bangla & English',
];

export function ProAiPackView({
  currentUser,
  appLang,
  hasPro,
  onRequestSpotlightUnlock,
  spotlightUnlocked,
}: ProAiPackViewProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const canGenerate = hasPro || spotlightUnlocked || currentUser.role === 'admin';

  const [mode, setMode] = useState<'mock' | 'pdf_pack'>('mock');
  const [subject, setSubject] = useState(PACK_SUBJECTS[0]);
  const [chapter, setChapter] = useState('');
  const [difficulty, setDifficulty] = useState<'Board Standard' | 'Admission Hard'>('Board Standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [mockData, setMockData] = useState<ProAiMockPayload | null>(null);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  const [pdfPack, setPdfPack] = useState<ProPdfPackPayload | null>(null);

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!canGenerate) return;
    setLoading(true);
    setError('');
    try {
      const res = await generateProAiPack({
        mode,
        subject,
        chapter: chapter.trim() || 'High-Yield Board Topics',
        difficulty,
        language: appLang,
      });
      if (res.mode === 'mock') {
        setMockData(res.mock);
        setMockAnswers({});
        setMockSubmitted(false);
      } else {
        setPdfPack(res.pack);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t('Could not generate study pack.', 'স্টাডি প্যাক তৈরি করা যায়নি।')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitMock = async () => {
    setMockSubmitted(true);
    try {
      await checkinStudyStreak(currentUser, { pointsBonus: 20 });
    } catch {
      // ignore non-critical streak bonus failure
    }
  };

  const mockScore =
    mockData?.questions.reduce(
      (sum, q, idx) => sum + (mockAnswers[idx] === q.correctIndex ? 1 : 0),
      0
    ) ?? 0;

  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5">
            <Crown className="h-3.5 w-3.5 text-amber-500" />
            {t('HSC Pro · AI Mock Test & PDF Study Packs', 'HSC প্রো · AI মক টেস্ট ও PDF স্টাডি প্যাক')}
          </p>
          <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
            {t(
              'Generate Custom Board Mock Exams & Printable Formula PDF Sheets',
              'কাস্টম বোর্ড মক টেস্ট ও প্রিন্টযোগ্য সূত্র PDF শিট তৈরি করুন'
            )}
          </h3>
        </div>

        {!canGenerate ? (
          <button
            type="button"
            onClick={onRequestSpotlightUnlock}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors"
          >
            <Video className="h-3.5 w-3.5" />
            {t('Watch 10s Spotlight to Unlock', '১০ সেকেন্ড স্পটলাইট দেখে আনলক করুন')}
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {hasPro ? t('Pro Unlocked', 'প্রো আনলকড') : t('Spotlight Pass Active', 'স্পটলাইট পাস চালু')}
          </span>
        )}
      </div>

      {!canGenerate ? (
        <div className="rounded-xl border border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-amber-600" />
              {t('Pro Feature Locked', 'প্রো ফিচারটি লক করা আছে')}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {t(
                'Upgrade to HSC Pro above or watch a quick 10-second Paid Sponsor Spotlight break to generate unlimited AI Mock Tests and Printable PDF Packs.',
                'উপরে HSC প্রো আপগ্রেড করুন অথবা মাত্র ১০ সেকেন্ডের একটি স্পন্সর স্পটলাইট দেখেই AI মক টেস্ট ও PDF প্যাক ব্যবহার করুন।'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestSpotlightUnlock}
            className="rounded-xl bg-violet-600 hover:bg-violet-700 px-4 py-2 text-xs font-bold text-white"
          >
            {t('Unlock via Spotlight Break', 'স্পটলাইট দিয়ে আনলক করুন')}
          </button>
        </div>
      ) : (
        <form onSubmit={handleGenerate} className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMode('mock')}
              className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                mode === 'mock'
                  ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-950/30'
                  : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <p className="text-xs font-bold flex items-center gap-1.5">
                <BookOpenCheck className="h-3.5 w-3.5 text-violet-600" />
                {t('AI Mock Test (8 MCQs)', 'AI মক টেস্ট (৮টি MCQ)')}
              </p>
              <p className="text-[11px] text-zinc-500">
                {t('Interactive timed quiz with solutions', 'সমাধানসহ ইন্টার‍্যাক্টিভ কুইজ')}
              </p>
            </button>
            <button
              type="button"
              onClick={() => setMode('pdf_pack')}
              className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                mode === 'pdf_pack'
                  ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-950/30'
                  : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <p className="text-xs font-bold flex items-center gap-1.5">
                <FileDown className="h-3.5 w-3.5 text-emerald-600" />
                {t('Printable PDF Study Pack', 'প্রিন্টযোগ্য PDF স্টাডি প্যাক')}
              </p>
              <p className="text-[11px] text-zinc-500">
                {t('Formulas, pitfalls & short Q&A export', 'সূত্র, বোর্ড সতর্কতা ও প্রশ্নোত্তর PDF')}
              </p>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
            >
              {PACK_SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <input
              type="text"
              maxLength={100}
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder={t('Chapter / topic (optional)', 'অধ্যায় বা টপিক (ঐচ্ছিক)')}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
            />

            {mode === 'mock' ? (
              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value === 'Admission Hard' ? 'Admission Hard' : 'Board Standard')
                }
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              >
                <option value="Board Standard">{t('Board Standard', 'বোর্ড স্ট্যান্ডার্ড')}</option>
                <option value="Admission Hard">{t('BUET / DU Admission Level', 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড')}</option>
              </select>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {loading ? t('Generating...', 'তৈরি হচ্ছে...') : t('Generate PDF Pack', 'PDF প্যাক তৈরি করুন')}
              </button>
            )}
          </div>

          {mode === 'mock' && (
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-5 py-2 text-xs font-bold text-white inline-flex items-center gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {loading
                ? t('Generating AI Mock Test...', 'AI মক টেস্ট তৈরি হচ্ছে...')
                : t('Generate 8-MCQ AI Mock Test', '৮টি প্রশ্নের AI মক টেস্ট তৈরি করুন')}
            </button>
          )}
        </form>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* AI Mock Test Interactive Output */}
      {mockData && mode === 'mock' && (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {mockData.subject}
              </p>
              <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {mockData.title}
              </h4>
            </div>
            {mockSubmitted && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 font-mono text-xs font-bold text-white tabular-nums">
                <Trophy className="h-3.5 w-3.5" />
                {mockScore}/{mockData.questions.length} (+20 pts)
              </span>
            )}
          </div>

          <div className="space-y-4">
            {mockData.questions.map((q, idx) => {
              const picked = mockAnswers[idx];
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-2.5"
                >
                  <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                    <span className="font-mono text-violet-600 mr-1.5">Q{idx + 1}.</span>
                    {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isRight = q.correctIndex === optIdx;
                      let cls =
                        'border-zinc-200 dark:border-zinc-800 hover:border-violet-500 text-zinc-700 dark:text-zinc-300';
                      if (mockSubmitted) {
                        if (isRight) {
                          cls =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                        } else if (isPicked) {
                          cls =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isPicked) {
                        cls = 'border-violet-600 bg-violet-50 dark:bg-violet-950/40 text-violet-900 dark:text-violet-100';
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={mockSubmitted}
                          onClick={() => setMockAnswers((prev) => ({ ...prev, [idx]: optIdx }))}
                          className={`rounded-lg border px-3 py-2 text-left text-xs font-medium flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>
                            <span className="font-mono font-bold mr-1.5">{String.fromCharCode(65 + optIdx)}.</span>
                            {opt}
                          </span>
                          {mockSubmitted && isRight && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />}
                          {mockSubmitted && isPicked && !isRight && <XCircle className="h-3.5 w-3.5 text-rose-500 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {mockSubmitted && (
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-lg px-3 py-2">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!mockSubmitted && (
            <button
              type="button"
              onClick={() => void handleSubmitMock()}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2 text-xs font-bold text-white"
            >
              {t('Submit & Grade Mock Test', 'মক টেস্ট জমা দিন ও নম্বর দেখুন')}
            </button>
          )}
        </div>
      )}

      {/* Printable PDF Study Pack Output */}
      {pdfPack && mode === 'pdf_pack' && (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-5 print:border-0 print:p-0">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {pdfPack.subject} · {pdfPack.chapter}
              </p>
              <h4 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                {pdfPack.title}
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">{pdfPack.overview}</p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-2 text-xs font-bold hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" />
              {t('Save as PDF / Print', 'PDF সেভ বা প্রিন্ট করুন')}
            </button>
          </div>

          <div className="space-y-2.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              {t('Key Formulas & Concepts', 'গুরুত্বপূর্ণ সূত্র ও ধারণা')}
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pdfPack.keyFormulas.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-1.5"
                >
                  <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">{item.name}</p>
                  <div className="rounded-lg bg-zinc-950 text-emerald-300 font-mono text-xs px-3 py-2 overflow-x-auto">
                    {item.formula}
                  </div>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">{item.variables}</p>
                  <p className="text-[11px] text-amber-700 dark:text-amber-300">{item.tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                {t('Board Exam Pitfalls to Avoid', 'বোর্ড পরীক্ষায় সতর্কতা')}
              </h5>
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 list-disc pl-4">
                {pdfPack.boardPitfalls.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {t('Short Practice Q&A', 'সংক্ষিপ্ত প্রশ্নোত্তর')}
              </h5>
              <div className="space-y-2.5">
                {pdfPack.practiceQuestions.map((qa, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <p className="font-semibold text-zinc-950 dark:text-zinc-50">
                      {i + 1}. {qa.q}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400">{qa.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
