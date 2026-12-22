import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Loader2,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { generateChapterAiMcqs } from '../lib/studyApi';
import type { User } from '../types';

interface AdmissionMockLabProps {
  currentUser: User;
  appLang: AppLanguage;
}

type AdmissionTrack = 'BUET' | 'MEDICAL' | 'DU_KA';

interface AdmissionQuestion {
  id: string;
  subject: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

interface AdmissionAttemptRecord {
  id: string;
  track: AdmissionTrack;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  skipped: number;
  completedAt: string;
}

const TRACK_META: Record<
  AdmissionTrack,
  {
    labelEn: string;
    labelBn: string;
    negativePenalty: number;
    durationSec: number;
    aiSubject: string;
    aiChapter: string;
    color: string;
  }
> = {
  BUET: {
    labelEn: 'BUET Engineering',
    labelBn: 'বুয়েট ইঞ্জিনিয়ারিং',
    negativePenalty: 0.25,
    durationSec: 420,
    aiSubject: 'Physics & Higher Math',
    aiChapter: 'Mechanics, Calculus & Electrostatics (BUET Admission)',
    color: 'violet',
  },
  MEDICAL: {
    labelEn: 'Medical (MBBS)',
    labelBn: 'মেডিকেল (MBBS)',
    negativePenalty: 0.25,
    durationSec: 360,
    aiSubject: 'Biology & Chemistry',
    aiChapter: 'Human Physiology, Cell Division & Organic Chemistry (MBBS Admission)',
    color: 'emerald',
  },
  DU_KA: {
    labelEn: 'DU Ka Unit',
    labelBn: 'ঢাবি ক ইউনিট',
    negativePenalty: 0.25,
    durationSec: 360,
    aiSubject: 'Physics, Chemistry & Math',
    aiChapter: 'Vector, Thermodynamics, Buffer pH & Differentiation (DU Ka Unit)',
    color: 'amber',
  },
};

const BUILT_IN_ADMISSION_BANK: Record<AdmissionTrack, AdmissionQuestion[]> = {
  BUET: [
    {
      id: 'buet-1',
      subject: 'Physics',
      question: 'A projectile achieves maximum range R when launched at angle 45°. What is the ratio of R to maximum height H?',
      options: ['2 : 1', '4 : 1', '1 : 2', '4 : √2'],
      correctIndex: 1,
      explanation: 'At θ = 45°, R = u²/g and H = u²/(4g), so R / H = 4 : 1.',
    },
    {
      id: 'buet-2',
      subject: 'Higher Math',
      question: 'What is the value of lim(x→0) [ (sin 5x) / (3x) ]?',
      options: ['3/5', '5/3', '1', '0'],
      correctIndex: 1,
      explanation: 'Using lim(u→0) sin(u)/u = 1, rewrite as (5/3) · lim(sin 5x / 5x) = 5/3.',
    },
    {
      id: 'buet-3',
      subject: 'Chemistry',
      question: 'For a first-order reaction, how does half-life (t₁/₂) depend on initial reactant concentration [A]₀?',
      options: ['Proportional to [A]₀', 'Inversely proportional to [A]₀', 'Independent of [A]₀', 'Proportional to [A]₀²'],
      correctIndex: 2,
      explanation: 'For first-order kinetics, t₁/₂ = ln(2) / k — completely independent of [A]₀.',
    },
    {
      id: 'buet-4',
      subject: 'Physics',
      question: 'Two equal resistors R are connected in parallel, and this pair is in series with another resistor R. Equivalent resistance is:',
      options: ['1.5 R', '2 R', '3 R', '0.5 R'],
      correctIndex: 0,
      explanation: 'R || R = 0.5 R; adding R in series gives 0.5 R + R = 1.5 R.',
    },
    {
      id: 'buet-5',
      subject: 'Higher Math',
      question: 'If i = √(−1), what is the value of i^(2026)?',
      options: ['1', '−1', 'i', '−i'],
      correctIndex: 1,
      explanation: '2026 mod 4 = 2, and i² = −1.',
    },
    {
      id: 'buet-6',
      subject: 'Physics',
      question: 'In an adiabatic process for an ideal gas, which quantity remains strictly constant?',
      options: ['Temperature T', 'Pressure P', 'Internal Energy U', 'PV^γ'],
      correctIndex: 3,
      explanation: 'During a reversible adiabatic process (δQ = 0), PV^γ = constant.',
    },
  ],
  MEDICAL: [
    {
      id: 'med-1',
      subject: 'Biology',
      question: 'Which organelle is responsible for packaging proteins and forming lysosomes inside eukaryotic cells?',
      options: ['Ribosome', 'Golgi apparatus', 'Smooth ER', 'Peroxisome'],
      correctIndex: 1,
      explanation: 'The Golgi apparatus modifies, sorts, and packages proteins into vesicles and lysosomes.',
    },
    {
      id: 'med-2',
      subject: 'Biology',
      question: 'Crossing over between non-sister chromatids occurs during which sub-stage of Meiosis-I?',
      options: ['Leptotene', 'Zygotene', 'Pachytene', 'Diakinesis'],
      correctIndex: 2,
      explanation: 'Recombination / crossing over takes place during Pachytene of Prophase-I.',
    },
    {
      id: 'med-3',
      subject: 'Chemistry',
      question: 'Which reagent distinguishes an aldehyde from a ketone by forming a silver mirror?',
      options: ['Lucas reagent', 'Tollens reagent', 'Grignard reagent', 'Baeyer reagent'],
      correctIndex: 1,
      explanation: 'Tollens reagent (ammoniacal AgNO₃) is reduced by aldehydes to metallic silver.',
    },
    {
      id: 'med-4',
      subject: 'Biology',
      question: 'Which blood group is known as the universal red blood cell donor?',
      options: ['AB+', 'AB−', 'O+', 'O−'],
      correctIndex: 3,
      explanation: 'O− RBCs carry no A, B, or Rh(D) antigens on their surface.',
    },
    {
      id: 'med-5',
      subject: 'Physics',
      question: 'What is the SI unit of magnetic flux?',
      options: ['Tesla', 'Weber', 'Henry', 'Gauss'],
      correctIndex: 1,
      explanation: 'Magnetic flux Φ is measured in Weber (Wb); flux density B is measured in Tesla (T).',
    },
    {
      id: 'med-6',
      subject: 'Chemistry',
      question: 'Normal human blood pH is tightly maintained near:',
      options: ['6.8', '7.0', '7.4', '8.2'],
      correctIndex: 2,
      explanation: 'Arterial human blood pH is normally between 7.35 and 7.45 (center ≈ 7.4).',
    },
  ],
  DU_KA: [
    {
      id: 'du-1',
      subject: 'Higher Math',
      question: 'What is the derivative of ln(sin x) with respect to x?',
      options: ['tan x', 'cot x', 'sec x', 'cos x'],
      correctIndex: 1,
      explanation: 'd/dx [ln(sin x)] = (1 / sin x) · cos x = cot x.',
    },
    {
      id: 'du-2',
      subject: 'Physics',
      question: 'If vector A · B = 0 and both vectors are non-zero, the angle between them is:',
      options: ['0°', '45°', '90°', '180°'],
      correctIndex: 2,
      explanation: 'A · B = |A||B| cos θ = 0 implies cos θ = 0, so θ = 90° (perpendicular).',
    },
    {
      id: 'du-3',
      subject: 'Chemistry',
      question: 'Which orbital has the highest energy according to the Aufbau (n + l) rule?',
      options: ['3d', '4s', '4p', '3p'],
      correctIndex: 2,
      explanation: 'n + l values: 3p=4, 4s=4, 3d=5, 4p=5 (higher n wins → 4p is highest).',
    },
    {
      id: 'du-4',
      subject: 'Physics',
      question: 'The escape velocity from Earth’s surface is approximately:',
      options: ['7.9 km/s', '9.8 km/s', '11.2 km/s', '14.5 km/s'],
      correctIndex: 2,
      explanation: 'v_e = √(2gR) ≈ 11.2 km/s for Earth.',
    },
    {
      id: 'du-5',
      subject: 'Chemistry',
      question: 'What is the pH of a 0.01 M aqueous HCl solution at 25°C?',
      options: ['1', '2', '3', '12'],
      correctIndex: 1,
      explanation: 'HCl is a strong acid: [H⁺] = 10⁻² M, so pH = −log₁₀(10⁻²) = 2.',
    },
    {
      id: 'du-6',
      subject: 'Higher Math',
      question: 'The distance between parallel lines 3x + 4y = 5 and 3x + 4y = 20 is:',
      options: ['3 units', '5 units', '15 units', '4 units'],
      correctIndex: 0,
      explanation: 'd = |c₁ − c₂| / √(a² + b²) = |20 − 5| / √(9 + 16) = 15 / 5 = 3 units.',
    },
  ],
};

function historyKeyForUser(userId: string): string {
  return `hsc_os_admission_history_v1_${userId}`;
}

function loadHistory(userId: string): AdmissionAttemptRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(historyKeyForUser(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as AdmissionAttemptRecord[]).slice(0, 12) : [];
  } catch {
    return [];
  }
}

export function AdmissionMockLab({ currentUser, appLang }: AdmissionMockLabProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const [track, setTrack] = useState<AdmissionTrack>('BUET');
  const [questions, setQuestions] = useState<AdmissionQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [mode, setMode] = useState<'lobby' | 'exam' | 'result'>('lobby');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState<AdmissionAttemptRecord[]>(() =>
    loadHistory(currentUser.id)
  );

  useEffect(() => {
    setHistory(loadHistory(currentUser.id));
  }, [currentUser.id]);

  const finishExam = (currentAnswers: Record<number, number>, qs: AdmissionQuestion[]) => {
    const penalty = TRACK_META[track].negativePenalty;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    qs.forEach((q, idx) => {
      const picked = currentAnswers[idx];
      if (picked === undefined) skipped += 1;
      else if (picked === q.correctIndex) correct += 1;
      else wrong += 1;
    });
    const rawScore = Number((correct * 1 - wrong * penalty).toFixed(2));
    const rec: AdmissionAttemptRecord = {
      id: `adm_${Date.now()}`,
      track,
      score: rawScore,
      maxScore: qs.length,
      correct,
      wrong,
      skipped,
      completedAt: new Date().toISOString(),
    };
    const nextHistory = [rec, ...history].slice(0, 12);
    setHistory(nextHistory);
    try {
      window.localStorage.setItem(historyKeyForUser(currentUser.id), JSON.stringify(nextHistory));
    } catch {
      // ignore storage errors
    }
    setMode('result');
  };

  useEffect(() => {
    if (mode !== 'exam') return;
    if (secondsLeft <= 0) {
      finishExam(answers, questions);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, secondsLeft]);

  const startOfflineMock = (selectedTrack: AdmissionTrack) => {
    setTrack(selectedTrack);
    setQuestions(BUILT_IN_ADMISSION_BANK[selectedTrack]);
    setAnswers({});
    setActiveIdx(0);
    setSecondsLeft(TRACK_META[selectedTrack].durationSec);
    setErrorMsg('');
    setMode('exam');
  };

  const startFreshAiMock = async () => {
    setGeneratingAi(true);
    setErrorMsg('');
    const meta = TRACK_META[track];
    try {
      const res = await generateChapterAiMcqs({
        subject: meta.aiSubject,
        paper: 'Admission Prep',
        chapterName: meta.aiChapter,
        count: 6,
        difficulty: 'admission',
        language: appLang === 'bn' ? 'bn' : 'en',
      });
      if (!res.questions || res.questions.length === 0) {
        throw new Error('No questions returned.');
      }
      const mapped: AdmissionQuestion[] = res.questions.map((q, idx) => ({
        id: `ai_${Date.now()}_${idx}`,
        subject: meta.labelEn,
        question: q.question,
        options: q.options as [string, string, string, string],
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      }));
      setQuestions(mapped);
      setAnswers({});
      setActiveIdx(0);
      setSecondsLeft(meta.durationSec);
      setMode('exam');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : t('Could not generate AI mock right now. Try offline mock!', 'এখন AI মক তৈরি করা যায়নি। অফলাইন মক দিন!')
      );
    } finally {
      setGeneratingAi(false);
    }
  };

  const scoreSummary = useMemo(() => {
    const penalty = TRACK_META[track].negativePenalty;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    questions.forEach((q, idx) => {
      const picked = answers[idx];
      if (picked === undefined) skipped += 1;
      else if (picked === q.correctIndex) correct += 1;
      else wrong += 1;
    });
    return {
      correct,
      wrong,
      skipped,
      net: Number((correct - wrong * penalty).toFixed(2)),
    };
  }, [questions, answers, track]);

  const formatTimer = (sec: number) => {
    const safe = Math.max(0, sec);
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQ = questions[activeIdx];

  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600/12 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">
            <GraduationCap className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
              {t('Admission Prep Mocks (Negative Marking)', 'ভর্তি পরীক্ষা মক টেস্ট (নেগেটিভ মার্কিংসহ)')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t(
                'Practice BUET, Medical (MBBS), and DU Ka Unit with real +1.0 / −0.25 scoring — works offline or with fresh AI questions.',
                'বুয়েট, মেডিকেল (MBBS) ও ঢাবি ক ইউনিটের জন্য আসল +১.০ / −০.২৫ মার্কিংয়ে অনুশীলন করুন—অফলাইনে বা নতুন AI প্রশ্নে।'
              )}
            </p>
          </div>
        </div>

        {mode === 'exam' && (
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-mono font-bold text-amber-700 dark:text-amber-300 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            {formatTimer(secondsLeft)}
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/90 dark:bg-rose-950/50 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {mode === 'lobby' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(['BUET', 'MEDICAL', 'DU_KA'] as AdmissionTrack[]).map((tr) => {
              const meta = TRACK_META[tr];
              const selected = track === tr;
              const best = history
                .filter((h) => h.track === tr)
                .sort((a, b) => b.score - a.score)[0];
              return (
                <div
                  key={tr}
                  onClick={() => setTrack(tr)}
                  className={`rounded-2xl border p-4 space-y-2.5 cursor-pointer transition-colors ${
                    selected
                      ? 'border-violet-500 bg-violet-50/50 dark:bg-violet-950/30'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {t(meta.labelEn, meta.labelBn)}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-rose-600 dark:text-rose-400">
                      −{meta.negativePenalty}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {BUILT_IN_ADMISSION_BANK[tr].length} {t('offline Qs', 'টি অফলাইন প্রশ্ন')} ·{' '}
                    {Math.round(meta.durationSec / 60)} {t('min', 'মিনিট')}
                  </p>
                  {best && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <Trophy className="h-3 w-3" />
                      {t(`Best: ${best.score}/${best.maxScore}`, `সেরা: ${best.score}/${best.maxScore}`)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => startOfflineMock(track)}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <GraduationCap className="h-4 w-4" />
              {t(`Start ${TRACK_META[track].labelEn} Mock (Offline)`, `${TRACK_META[track].labelBn} মক শুরু করুন (অফলাইন)`)}
            </button>
            <button
              type="button"
              disabled={generatingAi}
              onClick={() => void startFreshAiMock()}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-50/70 dark:bg-violet-950/40 px-4 py-2.5 text-xs font-semibold text-violet-700 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-violet-900/60 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {generatingAi ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {generatingAi
                ? t('Generating Fresh AI Set…', 'নতুন AI প্রশ্ন তৈরি হচ্ছে…')
                : t('Generate Fresh AI Mock', 'নতুন AI মক তৈরি করুন')}
            </button>
          </div>
        </div>
      )}

      {mode === 'exam' && currentQ && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
            <span>
              {t(TRACK_META[track].labelEn, TRACK_META[track].labelBn)} · {currentQ.subject}
            </span>
            <span className="font-mono font-semibold tabular-nums">
              {activeIdx + 1} / {questions.length}
            </span>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-4 space-y-3">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed">
              {currentQ.question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {currentQ.options.map((opt, optIdx) => {
                const picked = answers[activeIdx] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [activeIdx]: prev[activeIdx] === optIdx ? -1 : optIdx,
                      }))
                    }
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                      picked
                        ? 'border-violet-600 bg-violet-600 text-white'
                        : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 hover:border-violet-400'
                    }`}
                  >
                    <span className="font-mono font-bold mr-2">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {questions.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`h-8 w-8 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                    i === activeIdx
                      ? 'bg-violet-600 text-white'
                      : answers[i] !== undefined && answers[i] >= 0
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-400/50'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {activeIdx < questions.length - 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIdx((p) => Math.min(questions.length - 1, p + 1))}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {t('Next', 'পরবর্তী')}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const normalized: Record<number, number> = {};
                  for (const [k, v] of Object.entries(answers)) {
                    if (v >= 0) normalized[Number(k)] = v;
                  }
                  finishExam(normalized, questions);
                }}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {t('Submit & Score', 'জমা দিন ও স্কোর দেখুন')}
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'result' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="rounded-xl border border-violet-300/70 dark:border-violet-800/70 bg-violet-50/60 dark:bg-violet-950/35 p-3">
              <div className="text-[11px] text-zinc-500">{t('Net Score', 'চূড়ান্ত স্কোর')}</div>
              <div className="font-display text-xl font-bold tabular-nums text-violet-700 dark:text-violet-300">
                {scoreSummary.net} / {questions.length}
              </div>
            </div>
            <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/35 p-3">
              <div className="text-[11px] text-emerald-700 dark:text-emerald-300">{t('Correct (+1)', 'সঠিক (+১)')}</div>
              <div className="font-display text-xl font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                {scoreSummary.correct}
              </div>
            </div>
            <div className="rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/60 dark:bg-rose-950/35 p-3">
              <div className="text-[11px] text-rose-700 dark:text-rose-300">{t('Wrong (−0.25)', 'ভুল (−০.২৫)')}</div>
              <div className="font-display text-xl font-bold tabular-nums text-rose-700 dark:text-rose-300">
                {scoreSummary.wrong}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3">
              <div className="text-[11px] text-zinc-500">{t('Skipped (0)', 'বাদ (০)')}</div>
              <div className="font-display text-xl font-bold tabular-nums text-zinc-700 dark:text-zinc-200">
                {scoreSummary.skipped}
              </div>
            </div>
          </div>

          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const picked = answers[idx] !== undefined && answers[idx] >= 0 ? answers[idx] : undefined;
              const isRight = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-3 space-y-1 text-xs"
                >
                  <div className="flex items-start gap-2">
                    {picked === undefined ? (
                      <Clock className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
                    ) : isRight ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {idx + 1}. {q.question}
                    </p>
                  </div>
                  <p className="pl-6 text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
                    {t('Answer:', 'সঠিক উত্তর:')} {q.options[q.correctIndex]}
                  </p>
                  <p className="pl-6 text-[11px] text-zinc-600 dark:text-zinc-400">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMode('lobby')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t('Back to Admission Lobby', 'আবার মক লবিতে ফিরুন')}
          </button>
        </div>
      )}
    </section>
  );
}
