import { CheckCircle2, Gauge, Loader2, Scale, Tag } from 'lucide-react';
import { useState } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  evaluateWithDecisionApi,
  type DecisionAnswerItem,
  type DecisionTask,
} from '../lib/studyApi';

interface DecisionGraderPanelProps {
  lang: AppLanguage;
}

const PRESET_SAMPLES: Array<{
  task: DecisionTask;
  labelEn: string;
  labelBn: string;
  subject: string;
  referencePrompt?: string;
  text: string;
}> = [
  {
    task: 'grade_answer',
    labelEn: 'Grade Physics CQ Answer',
    labelBn: 'পদার্থবিজ্ঞান উত্তর মূল্যায়ন',
    subject: 'Physics 1st Paper',
    referencePrompt: 'State Newton’s Second Law and derive F = ma clearly with SI units.',
    text: 'Rate of change of momentum is directly proportional to applied force: F = dp/dt = d(mv)/dt = m dv/dt = ma (for constant mass). Unit of force is Newton (1 N = 1 kg·m/s²).',
  },
  {
    task: 'categorize_question',
    labelEn: 'Auto-Classify HSC Question',
    labelBn: 'HSC প্রশ্ন বিষয় শ্রেণিবিন্যাস',
    subject: 'HSC Mixed',
    text: 'Find the hybridization state of carbon in ethyne (C2H2) and calculate the bond angle between the sigma bonds.',
  },
  {
    task: 'verify_claim',
    labelEn: 'Verify Biology Claim',
    labelBn: 'জীববিজ্ঞান তথ্য যাচাই',
    subject: 'Biology',
    text: 'During the light-independent (Calvin cycle) stage of C3 photosynthesis, RuBisCO fixes CO2 directly into oxaloacetate inside bundle sheath cells.',
  },
];

export function DecisionGraderPanel({ lang }: DecisionGraderPanelProps) {
  const t = (en: string, bnText: string) => tLabel(lang, en, bnText);

  const [task, setTask] = useState<DecisionTask>('grade_answer');
  const [subject, setSubject] = useState('Physics 1st Paper');
  const [referencePrompt, setReferencePrompt] = useState('');
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [answers, setAnswers] = useState<DecisionAnswerItem[] | null>(null);

  const applyPreset = (preset: (typeof PRESET_SAMPLES)[number]) => {
    setTask(preset.task);
    setSubject(preset.subject);
    setReferencePrompt(preset.referencePrompt || '');
    setInputText(preset.text);
    setError('');
    setAnswers(null);
  };

  const handleEvaluate = async () => {
    if (!inputText.trim()) {
      setError(
        t(
          'Enter an answer, question, or claim to score.',
          'মূল্যায়নের জন্য উত্তর, প্রশ্ন বা বক্তব্য লিখুন।'
        )
      );
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await evaluateWithDecisionApi({
        task,
        text: inputText.trim(),
        subject,
        referencePrompt: referencePrompt.trim() || undefined,
      });
      setAnswers(res.answers);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t('Calibrated evaluation failed.', 'ক্যালিব্রেটেড মূল্যায়ন ব্যর্থ হয়েছে।')
      );
      setAnswers(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-emerald-500" />
          <h3 className="font-display text-base font-bold">
            {t('Sort, Score & Decide Lab', 'ক্যালিব্রেটেড মূল্যায়ন ও শ্রেণিবিন্যাস')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t(
            'Get calibrated probability scores, rubric marks (1–5), subject stream classification, and factual claim confidence without guesswork.',
            'বোর্ড পরীক্ষার উত্তর ১–৫ রুব্রিকে নম্বর দিন, প্রশ্ন কোন বিষয়ের তা নির্ণয় করুন বা কোনো বৈজ্ঞানিক তথ্য সঠিক কিনা যাচাই করুন।'
          )}
        </p>

        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: 'grade_answer', en: 'Grade Answer', bn: 'উত্তর নম্বর', icon: Gauge },
              { id: 'categorize_question', en: 'Sort Subject', bn: 'বিষয় বাছাই', icon: Tag },
              { id: 'verify_claim', en: 'Check Claim', bn: 'তথ্য যাচাই', icon: CheckCircle2 },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTask(item.id);
                  setAnswers(null);
                  setError('');
                }}
                className={`inline-flex items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-semibold transition-colors ${
                  task === item.id
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{lang === 'bn' ? item.bn : item.en}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESET_SAMPLES.map((p) => (
            <button
              key={p.task}
              type="button"
              onClick={() => applyPreset(p)}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-medium hover:border-emerald-500 transition-colors"
            >
              {lang === 'bn' ? p.labelBn : p.labelEn}
            </button>
          ))}
        </div>

        <label className="block space-y-1 text-xs">
          <span className="font-medium">{t('Subject Context', 'বিষয়')}</span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
          />
        </label>

        {task === 'grade_answer' && (
          <label className="block space-y-1 text-xs">
            <span className="font-medium">
              {t('Question Being Answered (Optional)', 'মূল প্রশ্ন (ঐচ্ছিক)')}
            </span>
            <input
              type="text"
              value={referencePrompt}
              onChange={(e) => setReferencePrompt(e.target.value)}
              placeholder={t(
                'e.g. Derive escape velocity from Earth...',
                'যেমন: মুক্তিবেগের রাশিমালা প্রতিপাদন করো...'
              )}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
            />
          </label>
        )}

        <label className="block space-y-1 text-xs">
          <span className="font-medium">
            {task === 'grade_answer'
              ? t('Student Answer Text', 'শিক্ষার্থীর লেখা উত্তর')
              : task === 'categorize_question'
                ? t('Question / Syllabus Snippet', 'প্রশ্ন বা অধ্যায়ের অংশ')
                : t('Statement / Concept Claim', 'যাচাইযোগ্য বৈজ্ঞানিক বক্তব্য')}
          </span>
          <textarea
            rows={5}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t(
              'Paste your written HSC answer, exam question, or textbook statement here...',
              'এখানে আপনার HSC উত্তর, প্রশ্ন বা পাঠ্যবইয়ের বক্তব্য লিখুন...'
            )}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-xs resize-none"
          />
        </label>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={() => void handleEvaluate()}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scale className="h-4 w-4" />}
          {loading
            ? t('Computing Calibrated Scores...', 'ক্যালিব্রেটেড ফলাফল গণনা হচ্ছে...')
            : t('Run Calibrated Evaluation', 'ক্যালিব্রেটেড মূল্যায়ন চালান')}
        </button>
      </div>

      <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 min-h-[380px]">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
          <h4 className="font-display text-sm font-bold">
            {t('Calibrated Decision Breakdown', 'ক্যালিব্রেটেড ফলাফল ও সম্ভাবনা')}
          </h4>
          {answers && (
            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              {answers.length} {t('metrics evaluated', 'টি সূচক')}
            </span>
          )}
        </div>

        {!answers ? (
          <div className="min-h-[260px] flex items-center justify-center text-center text-xs text-zinc-500 max-w-sm mx-auto">
            {t(
              'Select a task preset or enter text on the left to inspect calibrated probabilities, rubric marks, and confidence.',
              'বাম পাশ থেকে একটি নমুনা বা আপনার নিজের লেখা দিয়ে ক্যালিব্রেটেড নম্বর ও সম্ভাবনা দেখুন।'
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {answers.map((ans, idx) => {
              const titleMap: Record<string, string> = {
                rubric_score: t('Answer Rubric Score (0–4)', 'উত্তরের রুব্রিক স্কোর (০–৪)'),
                accurate_logic: t('Scientific Accuracy Probability', 'তথ্যের সঠিকতার সম্ভাবনা'),
                focus_area: t('Primary Improvement Area', 'উন্নতির প্রধান ক্ষেত্র'),
                stream_subject: t('Detected HSC Subject Stream', 'শনাক্তকৃত HSC বিষয়'),
                difficulty: t('Exam Cognitive Difficulty (0–3)', 'বোর্ড পরীক্ষার কঠিনতার স্তর (০–৩)'),
                needs_math: t('Requires Calculation / Derivation', 'গাণিতিক হিসাব প্রয়োজন কিনা'),
                is_true: t('Factual Truth Probability', 'তথ্যটি সত্য হওয়ার সম্ভাবনা'),
                rigor_score: t('Precision & Rigor Score (0–3)', 'তথ্যের নির্ভুলতা স্কোর (০–৩)'),
                exam_verdict: t('HSC Board Exam Recommendation', 'বোর্ড পরীক্ষার জন্য পরামর্শ'),
              };
              const heading = titleMap[ans.questionId || ''] || `Metric ${idx + 1}`;
              const confidencePct =
                typeof ans.confidence === 'number' ? Math.round(ans.confidence * 100) : null;
              const probEntries = ans.probabilities ? Object.entries(ans.probabilities) : [];
              const maxScoreLevel = Math.max(1, probEntries.length - 1);

              return (
                <div
                  key={`${ans.questionId || idx}`}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5 bg-zinc-50/50 dark:bg-zinc-900/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      {heading}
                    </span>
                    {confidencePct !== null && (
                      <span className="text-[11px] font-mono text-zinc-500">
                        {t('Confidence:', 'আত্মবিশ্বাস:')} {confidencePct}%
                      </span>
                    )}
                  </div>

                  {typeof ans.score === 'number' && (
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        {ans.score.toFixed(2)}
                      </span>
                      <span className="text-xs text-zinc-500">
                        / {maxScoreLevel}
                      </span>
                    </div>
                  )}

                  {typeof ans.noul === 'number' && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span>{t('Calibrated Yes Likelihood', 'সত্য / হ্যাঁ হওয়ার সম্ভাবনা')}</span>
                        <span className="font-bold text-violet-600 dark:text-violet-400">
                          {Math.round(ans.noul * 100)}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full bg-violet-600 rounded-full"
                          style={{ width: `${Math.round(ans.noul * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {ans.choice && (
                    <p className="text-sm font-bold text-violet-600 dark:text-violet-400">
                      {t('Selected:', 'নির্বাচিত:')} {ans.choice}
                      {ans.legend?.[ans.choice] ? ` — ${ans.legend[ans.choice]}` : ''}
                    </p>
                  )}

                  {probEntries.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {probEntries.map(([key, val]) => {
                        const pct = Math.round(Number(val) * 100);
                        return (
                          <div key={key} className="space-y-0.5">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="truncate text-zinc-700 dark:text-zinc-300">
                                {key}
                                {ans.legend?.[key] ? ` · ${ans.legend[key]}` : ''}
                              </span>
                              <span className="font-mono shrink-0 text-zinc-500">{pct}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full"
                                style={{ width: `${Math.max(2, pct)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
