import {
  Atom,
  Bookmark,
  BookmarkCheck,
  Calculator,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Copy,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Timer,
  Trash2,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  translateConstantEntry,
  translateFormulaEntry,
  translateMcqQuestion,
  translateStreamLabel,
  translateSyllabusChapter,
  type AppLanguage,
} from '../lib/i18n';
import {
  HSC_CONSTANTS,
  HSC_FORMULAS,
  HSC_MCQ_BANK,
  HSC_SYLLABUS_CHAPTERS,
  PERIODIC_ELEMENTS,
  type HscFormulaEntry,
  type HscMcqQuestion,
  type HscStreamFilter,
  type PeriodicElement,
} from '../data/hscFormulas';
import {
  addStudyLogSql,
  askFormulaAiAssist,
  fetchStudySummary,
  recordExamAttemptSql,
  searchStudySemantic,
  toggleSavedFormulaSql,
  type SemanticSearchMatch,
  type SqlExamAttempt,
} from '../lib/studyApi';
import { cacheFormulaVaultOffline } from '../lib/pushClient';
import type { User } from '../types';
import {
  FormulaAiGeneratorDrawer,
  FormulaAiSolverDrawer,
  FormulaDerivationToggle,
  FormulaRevisionDrillModal,
  SimpleFormattedText,
  type CachedFormulaDerivation,
} from './FormulaVaultHelpers';
import {
  findRelatedFormulas,
  FOCUS_FORMULA_QUERY_KEY,
} from '../lib/mistakeLinks';
import { VoiceSearchButton } from './VoiceSearchButton';

interface FormulaVaultViewProps {
  currentUser: User;
  appLang?: AppLanguage;
  onChangeLang?: (lang: AppLanguage) => void;
}

type VaultTab = 'formulas' | 'calculators' | 'syllabus' | 'periodic' | 'gpa' | 'converters' | 'mock';
type PhysicsLawId = 'newton' | 'work' | 'kinematics' | 'gravitation' | 'ohms';
type SolveNewtonVar = 'F' | 'm' | 'a';
type SolveOhmsVar = 'V' | 'I' | 'R';
type SolveTitrationVar = 'S2' | 'V2' | 'S1' | 'V1';

interface MoleculeAtomPart {
  z: number;
  count: number;
}

const STREAM_FILTERS: readonly HscStreamFilter[] = [
  'All',
  'Science',
  'Commerce',
  'Humanities',
  'Common (Bangla/Eng/ICT)',
];

const GRADE_POINTS_EN: Array<{ label: string; gp: number }> = [
  { label: 'A+ (80-100)', gp: 5.0 },
  { label: 'A (70-79)', gp: 4.0 },
  { label: 'A- (60-69)', gp: 3.5 },
  { label: 'B (50-59)', gp: 3.0 },
  { label: 'C (40-49)', gp: 2.0 },
  { label: 'D (33-39)', gp: 1.0 },
  { label: 'F (0-32)', gp: 0.0 },
];

const GRADE_POINTS_BN: Array<{ label: string; gp: number }> = [
  { label: 'A+ (৮০–১০০)', gp: 5.0 },
  { label: 'A (৭০–৭৯)', gp: 4.0 },
  { label: 'A- (৬০–৬৯)', gp: 3.5 },
  { label: 'B (৫০–৫৯)', gp: 3.0 },
  { label: 'C (৪০–৪৯)', gp: 2.0 },
  { label: 'D (৩৩–৩৯)', gp: 1.0 },
  { label: 'F (০–৩২)', gp: 0.0 },
];

const CATEGORY_COLORS: Record<PeriodicElement['category'], string> = {
  alkali: 'bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300',
  alkaline: 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300',
  transition: 'bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-sky-300',
  'post-transition': 'bg-teal-500/15 border-teal-500/40 text-teal-700 dark:text-teal-300',
  metalloid: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
  nonmetal: 'bg-violet-500/15 border-violet-500/40 text-violet-700 dark:text-violet-300',
  halogen: 'bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300',
  noble: 'bg-fuchsia-500/15 border-fuchsia-500/40 text-fuchsia-700 dark:text-fuchsia-300',
  lanthanide: 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
  actinide: 'bg-orange-500/15 border-orange-500/40 text-orange-700 dark:text-orange-300',
};

const PRESET_COMPOUNDS: Array<{ label: string; parts: MoleculeAtomPart[] }> = [
  { label: 'H₂O', parts: [{ z: 1, count: 2 }, { z: 8, count: 1 }] },
  { label: 'H₂SO₄', parts: [{ z: 1, count: 2 }, { z: 16, count: 1 }, { z: 8, count: 4 }] },
  { label: 'NaOH', parts: [{ z: 11, count: 1 }, { z: 8, count: 1 }, { z: 1, count: 1 }] },
  { label: 'Na₂CO₃', parts: [{ z: 11, count: 2 }, { z: 6, count: 1 }, { z: 8, count: 3 }] },
  { label: 'KMnO₄', parts: [{ z: 19, count: 1 }, { z: 25, count: 1 }, { z: 8, count: 4 }] },
  { label: 'HCl', parts: [{ z: 1, count: 1 }, { z: 17, count: 1 }] },
  { label: 'C₆H₁₂O₆', parts: [{ z: 6, count: 6 }, { z: 1, count: 12 }, { z: 8, count: 6 }] },
  { label: 'CaCO₃', parts: [{ z: 20, count: 1 }, { z: 6, count: 1 }, { z: 8, count: 3 }] },
];

type UnitDimension = 'energy' | 'pressure' | 'length' | 'mass';

const UNIT_CONVERSIONS: Record<
  UnitDimension,
  { labelEn: string; labelBn: string; units: Record<string, { label: string; toBase: number }> }
> = {
  energy: {
    labelEn: 'Energy',
    labelBn: 'শক্তি',
    units: {
      J: { label: 'Joule (J)', toBase: 1 },
      kJ: { label: 'Kilojoule (kJ)', toBase: 1000 },
      cal: { label: 'Calorie (cal)', toBase: 4.184 },
      eV: { label: 'Electron-volt (eV)', toBase: 1.602176634e-19 },
      kWh: { label: 'Kilowatt-hour (kWh)', toBase: 3.6e6 },
    },
  },
  pressure: {
    labelEn: 'Pressure',
    labelBn: 'চাপ',
    units: {
      Pa: { label: 'Pascal (Pa)', toBase: 1 },
      kPa: { label: 'Kilopascal (kPa)', toBase: 1000 },
      atm: { label: 'Atmosphere (atm)', toBase: 101325 },
      mmHg: { label: 'Torr / mmHg', toBase: 133.322 },
      bar: { label: 'Bar', toBase: 100000 },
    },
  },
  length: {
    labelEn: 'Length',
    labelBn: 'দৈর্ঘ্য',
    units: {
      m: { label: 'Meter (m)', toBase: 1 },
      cm: { label: 'Centimeter (cm)', toBase: 0.01 },
      mm: { label: 'Millimeter (mm)', toBase: 0.001 },
      nm: { label: 'Nanometer (nm)', toBase: 1e-9 },
      A: { label: 'Angstrom (A)', toBase: 1e-10 },
      km: { label: 'Kilometer (km)', toBase: 1000 },
    },
  },
  mass: {
    labelEn: 'Mass',
    labelBn: 'ভর',
    units: {
      kg: { label: 'Kilogram (kg)', toBase: 1 },
      g: { label: 'Gram (g)', toBase: 0.001 },
      mg: { label: 'Milligram (mg)', toBase: 1e-6 },
      amu: { label: 'Atomic Mass Unit (u)', toBase: 1.660539e-27 },
    },
  },
};

export function FormulaVaultView({ currentUser, appLang, onChangeLang }: FormulaVaultViewProps) {
  const [localLang, setLocalLang] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('hsc_os_lang') === 'bn' ? 'bn' : 'en';
  });
  const lang: AppLanguage = appLang ?? localLang;
  const bn = lang === 'bn';

  const setLanguage = (next: AppLanguage) => {
    setLocalLang(next);
    try {
      window.localStorage.setItem('hsc_os_lang', next);
    } catch {
      // ignore storage errors
    }
    onChangeLang?.(next);
  };

  const [activeTab, setActiveTab] = useState<VaultTab>('formulas');
  const [sqlConfigured, setSqlConfigured] = useState(true);
  const [savedFormulaIds, setSavedFormulaIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(`hsc_os_formula_vault_summary_${currentUser.id}`);
      if (raw) {
        const parsed = JSON.parse(raw) as { savedFormulaIds?: string[] };
        if (Array.isArray(parsed.savedFormulaIds)) {
          return new Set(parsed.savedFormulaIds.map(String));
        }
      }
    } catch {
      // ignore storage errors
    }
    return new Set();
  });
  const [examHistory, setExamHistory] = useState<SqlExamAttempt[]>(() => {
    try {
      const raw = localStorage.getItem(`hsc_os_formula_vault_summary_${currentUser.id}`);
      if (raw) {
        const parsed = JSON.parse(raw) as { examAttempts?: SqlExamAttempt[] };
        if (Array.isArray(parsed.examAttempts)) {
          return parsed.examAttempts;
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [sqlBanner, setSqlBanner] = useState('');
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [offlineSwReady, setOfflineSwReady] = useState(false);

  // Formula Vault Filters & Semantic Finder
  const [streamFilter, setStreamFilter] = useState<HscStreamFilter>('All');
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [queryText, setQueryText] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [copiedFormulaId, setCopiedFormulaId] = useState<string | null>(null);
  const [semanticMatches, setSemanticMatches] = useState<SemanticSearchMatch[] | null>(null);
  const [semanticLoading, setSemanticLoading] = useState(false);
  const [semanticError, setSemanticError] = useState('');
  const [semanticPhotoLabel, setSemanticPhotoLabel] = useState('');
  const semanticFileRef = useRef<HTMLInputElement | null>(null);

  // Gentle On-Demand Formula AI Intuition (cached locally, AbortController-safe)
  const [showAiSolver, setShowAiSolver] = useState(false);
  const [solverPrefill, setSolverPrefill] = useState('');
  const [solverPrefillTick, setSolverPrefillTick] = useState(0);
  const [showRevisionDrill, setShowRevisionDrill] = useState(false);
  const [openAiFormulaIds, setOpenAiFormulaIds] = useState<Set<string>>(() => new Set());
  const [aiExplainCache, setAiExplainCache] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('hsc_os_formula_ai_cache_v1');
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, string>;
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });
  const [aiExplainLoading, setAiExplainLoading] = useState<Record<string, boolean>>({});
  const [aiExplainError, setAiExplainError] = useState<Record<string, string>>({});
  const aiExplainAbortsRef = useRef<Record<string, AbortController>>({});

  // Structured AI Step-by-Step Equation Derivation Cache (cached offline, AbortController-safe)
  const [aiDerivationCache, setAiDerivationCache] = useState<Record<string, CachedFormulaDerivation>>(() => {
    try {
      const raw = localStorage.getItem('hsc_os_formula_derivation_cache_v1');
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, CachedFormulaDerivation>;
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });
  const [aiDerivationLoading, setAiDerivationLoading] = useState<Record<string, boolean>>({});
  const [aiDerivationError, setAiDerivationError] = useState<Record<string, string>>({});
  const aiDerivationAbortsRef = useRef<Record<string, AbortController>>({});

  // Instant Voice Search state & Alt+V keyboard trigger
  const [voiceTriggerTick, setVoiceTriggerTick] = useState(0);
  const [lastVoiceNotice, setLastVoiceNotice] = useState('');
  const voiceNoticeTimerRef = useRef<number | null>(null);

  // AI Formula Generator (speak or type any formula name, topic, or rough idea)
  const [showAiGenerator, setShowAiGenerator] = useState(false);
  const [aiGeneratorPrompt, setAiGeneratorPrompt] = useState('');
  const [aiGeneratorTriggerTick, setAiGeneratorTriggerTick] = useState(0);

  const openAiGeneratorWith = useCallback((text: string) => {
    setAiGeneratorPrompt(text.trim());
    setShowAiGenerator(true);
    setAiGeneratorTriggerTick((t) => t + 1);
  }, []);

  // Consume deep-link handoff from quiz mistake links ("Review Related Formula").
  useEffect(() => {
    const applyFocusQuery = (rawQuery: string | null | undefined) => {
      const q = (rawQuery || '').trim();
      if (!q) return;
      setActiveTab('formulas');
      setStreamFilter('All');
      setSubjectFilter('All');
      setSavedOnly(false);
      setSemanticMatches(null);
      setQueryText(q);
      try {
        window.sessionStorage.removeItem(FOCUS_FORMULA_QUERY_KEY);
      } catch {
        // ignore storage errors
      }
    };

    try {
      const pending = window.sessionStorage.getItem(FOCUS_FORMULA_QUERY_KEY);
      if (pending) applyFocusQuery(pending);
    } catch {
      // ignore storage errors
    }

    const onOpenFormula = (e: Event) => {
      const detail = (e as CustomEvent<{ query?: string }>).detail;
      applyFocusQuery(detail?.query);
    };
    window.addEventListener('hsc-os-open-formula', onOpenFormula);
    return () => {
      window.removeEventListener('hsc-os-open-formula', onOpenFormula);
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(aiExplainAbortsRef.current).forEach((ctrl) => ctrl.abort());
      aiExplainAbortsRef.current = {};
      Object.values(aiDerivationAbortsRef.current).forEach((ctrl) => ctrl.abort());
      aiDerivationAbortsRef.current = {};
      if (voiceNoticeTimerRef.current !== null) {
        window.clearTimeout(voiceNoticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'formulas') return;
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        setVoiceTriggerTick((t) => t + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab]);

  const showVoiceNotice = useCallback((msg: string) => {
    setLastVoiceNotice(msg);
    if (voiceNoticeTimerRef.current !== null) {
      window.clearTimeout(voiceNoticeTimerRef.current);
    }
    voiceNoticeTimerRef.current = window.setTimeout(() => {
      setLastVoiceNotice('');
      voiceNoticeTimerRef.current = null;
    }, 4500);
  }, []);

  const fetchFormulaDerivation = useCallback(
    async (entry: HscFormulaEntry, forceRetry = false) => {
      const cacheKey = `${entry.id}:${lang}`;
      if (!forceRetry && aiDerivationCache[cacheKey]) return;

      if (isOffline) {
        setAiDerivationError((prev) => ({
          ...prev,
          [cacheKey]: bn
            ? 'অফলাইন অবস্থায় নতুন AI প্রতিপাদন তৈরি করা যাচ্ছে না — আগের সংরক্ষিত প্রতিপাদন ও গাইড দেখতে পারবেন।'
            : 'Offline right now — new AI derivations will load once back online. Saved derivations remain viewable.',
        }));
        return;
      }

      aiDerivationAbortsRef.current[cacheKey]?.abort();
      const controller = new AbortController();
      aiDerivationAbortsRef.current[cacheKey] = controller;

      setAiDerivationLoading((prev) => ({ ...prev, [cacheKey]: true }));
      setAiDerivationError((prev) => {
        const next = { ...prev };
        delete next[cacheKey];
        return next;
      });

      const t = translateFormulaEntry(entry, lang);
      try {
        const res = await askFormulaAiAssist(
          {
            title: t.title,
            formula: entry.formula,
            subject: entry.subject,
            chapter: t.chapter,
            variables: t.variables,
            mode: 'derive',
            language: lang,
          },
          controller.signal
        );
        if (aiDerivationAbortsRef.current[cacheKey] !== controller) return;
        const record: CachedFormulaDerivation = {
          summary: res.summary || '',
          keyCondition: res.keyCondition || '',
          steps: Array.isArray(res.steps) ? res.steps : [],
          text: res.text || '',
        };
        setAiDerivationCache((prev) => {
          const next = { ...prev, [cacheKey]: record };
          const keys = Object.keys(next);
          if (keys.length > 40) {
            for (const oldKey of keys.slice(0, keys.length - 40)) {
              delete next[oldKey];
            }
          }
          try {
            localStorage.setItem('hsc_os_formula_derivation_cache_v1', JSON.stringify(next));
          } catch {
            // ignore quota errors
          }
          return next;
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        const msg = err instanceof Error ? err.message : '';
        setAiDerivationError((prev) => ({
          ...prev,
          [cacheKey]: msg.toLowerCase().includes('sign in')
            ? bn
              ? 'AI প্রতিপাদনের জন্য আগে সাইন ইন করুন।'
              : 'Sign in with your student account to generate AI derivations.'
            : bn
              ? 'AI প্রতিপাদন এখন একটু ব্যস্ত — পরে আবার চেষ্টা করুন।'
              : 'AI derivation helper is briefly busy. Please retry in a moment.',
        }));
      } finally {
        if (aiDerivationAbortsRef.current[cacheKey] === controller) {
          delete aiDerivationAbortsRef.current[cacheKey];
          setAiDerivationLoading((prev) => ({ ...prev, [cacheKey]: false }));
        }
      }
    },
    [aiDerivationCache, bn, isOffline, lang]
  );

  const cancelFormulaDerivation = useCallback(
    (entryId: string) => {
      const cacheKey = `${entryId}:${lang}`;
      aiDerivationAbortsRef.current[cacheKey]?.abort();
      delete aiDerivationAbortsRef.current[cacheKey];
      setAiDerivationLoading((prev) => ({ ...prev, [cacheKey]: false }));
    },
    [lang]
  );

  const fetchFormulaIntuition = useCallback(
    async (entry: HscFormulaEntry, forceRetry = false) => {
      const cacheKey = `${entry.id}:${lang}`;
      if (!forceRetry && aiExplainCache[cacheKey]) return;

      if (isOffline) {
        setAiExplainError((prev) => ({
          ...prev,
          [cacheKey]: bn
            ? 'অফলাইন অবস্থায় নতুন AI ব্যাখ্যা লোড করা যাচ্ছে না — সূত্রের বিবরণ ও টিপস সবসময় অফলাইনে পাবেন।'
            : 'Offline right now — new AI explanations will load once back online. Formula details remain available.',
        }));
        return;
      }

      aiExplainAbortsRef.current[cacheKey]?.abort();
      const controller = new AbortController();
      aiExplainAbortsRef.current[cacheKey] = controller;

      setAiExplainLoading((prev) => ({ ...prev, [cacheKey]: true }));
      setAiExplainError((prev) => {
        const next = { ...prev };
        delete next[cacheKey];
        return next;
      });

      const t = translateFormulaEntry(entry, lang);
      try {
        const res = await askFormulaAiAssist(
          {
            title: t.title,
            formula: entry.formula,
            subject: entry.subject,
            chapter: t.chapter,
            variables: t.variables,
            mode: 'explain',
            language: lang,
          },
          controller.signal
        );
        if (aiExplainAbortsRef.current[cacheKey] !== controller) return;
        setAiExplainCache((prev) => {
          const next = { ...prev, [cacheKey]: res.text };
          // Keep cache bounded (last 40 entries) so localStorage stays lightweight.
          const keys = Object.keys(next);
          if (keys.length > 40) {
            for (const oldKey of keys.slice(0, keys.length - 40)) {
              delete next[oldKey];
            }
          }
          try {
            localStorage.setItem('hsc_os_formula_ai_cache_v1', JSON.stringify(next));
          } catch {
            // ignore quota errors
          }
          return next;
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        const msg = err instanceof Error ? err.message : '';
        setAiExplainError((prev) => ({
          ...prev,
          [cacheKey]: msg.toLowerCase().includes('sign in')
            ? bn
              ? 'AI ব্যাখ্যার জন্য আগে সাইন ইন করুন।'
              : 'Sign in with your student account to load AI intuition.'
            : bn
              ? 'AI এই মুহূর্তে একটু ব্যস্ত — পরে আবার চেষ্টা করুন।'
              : 'AI helper is briefly busy. Feel free to retry in a moment.',
        }));
      } finally {
        if (aiExplainAbortsRef.current[cacheKey] === controller) {
          delete aiExplainAbortsRef.current[cacheKey];
          setAiExplainLoading((prev) => ({ ...prev, [cacheKey]: false }));
        }
      }
    },
    [aiExplainCache, bn, isOffline, lang]
  );

  const toggleFormulaIntuition = useCallback(
    (entry: HscFormulaEntry) => {
      const cacheKey = `${entry.id}:${lang}`;
      setOpenAiFormulaIds((prev) => {
        const next = new Set(prev);
        if (next.has(entry.id)) {
          next.delete(entry.id);
          aiExplainAbortsRef.current[cacheKey]?.abort();
          delete aiExplainAbortsRef.current[cacheKey];
          setAiExplainLoading((l) => ({ ...l, [cacheKey]: false }));
        } else {
          next.add(entry.id);
          void fetchFormulaIntuition(entry);
        }
        return next;
      });
    },
    [fetchFormulaIntuition, lang]
  );

  // Periodic Table state
  const [elementQuery, setElementQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<PeriodicElement>(PERIODIC_ELEMENTS[5]);

  // GPA & Admission Calculator state
  const [compBangla, setCompBangla] = useState(5.0);
  const [compEnglish, setCompEnglish] = useState(5.0);
  const [compIct, setCompIct] = useState(5.0);
  const [grpSub1, setGrpSub1] = useState(5.0);
  const [grpSub2, setGrpSub2] = useState(5.0);
  const [grpSub3, setGrpSub3] = useState(5.0);
  const [fourthSub, setFourthSub] = useState(5.0);
  const [sscGpa, setSscGpa] = useState('5.00');

  // Converters & ICT Logic state
  const [decInput, setDecInput] = useState('42');
  const [gateA, setGateA] = useState(true);
  const [gateB, setGateB] = useState(false);
  const [unitDim, setUnitDim] = useState<UnitDimension>('energy');
  const [unitAmount, setUnitAmount] = useState('1');
  const [unitFrom, setUnitFrom] = useState('kWh');
  const [unitTo, setUnitTo] = useState('J');
  const [tempC, setTempC] = useState('25');

  // Timed Mock Exam state
  const [mockSubject, setMockSubject] = useState<string>('All');
  const [mockCount, setMockCount] = useState<10 | 15>(10);
  const [mockQuestions, setMockQuestions] = useState<HscMcqQuestion[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockRunning, setMockRunning] = useState(false);
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [mockSecondsLeft, setMockSecondsLeft] = useState(0);
  const [mockStartedAt, setMockStartedAt] = useState(0);
  const [savingExam, setSavingExam] = useState(false);

  // Physics Interactive Formula Calculator state
  const [physicsLaw, setPhysicsLaw] = useState<PhysicsLawId>('newton');
  const [newtonSolveFor, setNewtonSolveFor] = useState<SolveNewtonVar>('F');
  const [phyForce, setPhyForce] = useState('98');
  const [phyMass, setPhyMass] = useState('10');
  const [phyAccel, setPhyAccel] = useState('9.8');

  const [workForce, setWorkForce] = useState('50');
  const [workDist, setWorkDist] = useState('12');
  const [workTheta, setWorkTheta] = useState('30');
  const [workMass, setWorkMass] = useState('4');
  const [workVel, setWorkVel] = useState('10');
  const [workTime, setWorkTime] = useState('5');

  const [kinU, setKinU] = useState('5');
  const [kinA, setKinA] = useState('3');
  const [kinT, setKinT] = useState('6');

  const [gravM1, setGravM1] = useState('5.972e24');
  const [gravM2, setGravM2] = useState('70');
  const [gravR, setGravR] = useState('6.4e6');
  const [gravAltKm, setGravAltKm] = useState('400');

  const [ohmsSolveFor, setOhmsSolveFor] = useState<SolveOhmsVar>('V');
  const [ohmsV, setOhmsV] = useState('12');
  const [ohmsI, setOhmsI] = useState('2.5');
  const [ohmsR, setOhmsR] = useState('4.8');

  // Chemistry Molar Mass, Molarity & Titration Calculator state
  const [moleculeParts, setMoleculeParts] = useState<MoleculeAtomPart[]>(PRESET_COMPOUNDS[1].parts); // H2SO4
  const [pickerZ, setPickerZ] = useState<number>(8); // Oxygen default
  const [pickerCount, setPickerCount] = useState<string>('1');
  const [chemSampleMassG, setChemSampleMassG] = useState<string>('4.9');
  const [chemVolMl, setChemVolMl] = useState<string>('250');

  const [titrationSolveFor, setTitrationSolveFor] = useState<SolveTitrationVar>('S2');
  const [titA, setTitA] = useState<string>('1');
  const [titB, setTitB] = useState<string>('2');
  const [titS1, setTitS1] = useState<string>('0.2');
  const [titV1, setTitV1] = useState<string>('20');
  const [titS2, setTitS2] = useState<string>('0.16');
  const [titV2, setTitV2] = useState<string>('50');

  // Existing Math/Chem/Commerce Calculators state
  const [quadA, setQuadA] = useState('1');
  const [quadB, setQuadB] = useState('-5');
  const [quadC, setQuadC] = useState('6');
  const [sysA1, setSysA1] = useState('2');
  const [sysB1, setSysB1] = useState('3');
  const [sysC1, setSysC1] = useState('13');
  const [sysA2, setSysA2] = useState('5');
  const [sysB2, setSysB2] = useState('-1');
  const [sysC2, setSysC2] = useState('7');
  const [projV0, setProjV0] = useState('30');
  const [projAngle, setProjAngle] = useState('45');
  const [projG, setProjG] = useState('9.8');
  const [gasN, setGasN] = useState('1');
  const [gasT, setGasT] = useState('298');
  const [gasV, setGasV] = useState('22.4');
  const [bepFixed, setBepFixed] = useState('60000');
  const [bepPrice, setBepPrice] = useState('50');
  const [bepVarCost, setBepVarCost] = useState('30');

  // HSC Board Syllabus Tracker state
  const syllabusStorageKey = `hsc_os_syllabus_done_${currentUser.id}`;
  const [syllabusStream, setSyllabusStream] = useState<HscStreamFilter>('All');
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(syllabusStorageKey);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
    } catch {
      return new Set();
    }
  });
  const [syllabusLogMsg, setSyllabusLogMsg] = useState('');

  const summaryCacheKey = `hsc_os_formula_vault_summary_${currentUser.id}`;

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    void cacheFormulaVaultOffline().then((ready) => {
      if (ready) setOfflineSwReady(true);
    });
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const loadSqlSummary = useCallback(async () => {
    try {
      const summary = await fetchStudySummary();
      const ids = summary.savedFormulas.map((f) => f.formulaId);
      setSqlConfigured(summary.sqlConfigured);
      setSavedFormulaIds(new Set(ids));
      setExamHistory(summary.examAttempts);
      try {
        localStorage.setItem(
          summaryCacheKey,
          JSON.stringify({
            savedFormulaIds: ids,
            examAttempts: summary.examAttempts,
          })
        );
      } catch {
        // ignore storage quota errors
      }
    } catch (err) {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setSqlBanner('');
        return;
      }
      setSqlBanner(
        err instanceof Error
          ? err.message
          : bn
            ? 'ক্লাউড SQL বিশ্লেষণ সিঙ্ক করা যায়নি।'
            : 'Unable to sync Cloud SQL analytics.'
      );
    }
  }, [bn, summaryCacheKey]);

  useEffect(() => {
    void loadSqlSummary();
  }, [loadSqlSummary]);

  const handleToggleFormula = async (entry: (typeof HSC_FORMULAS)[number]) => {
    setSqlBanner('');
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSavedFormulaIds((prev) => {
        const next = new Set(prev);
        if (next.has(entry.id)) next.delete(entry.id);
        else next.add(entry.id);
        try {
          localStorage.setItem(
            summaryCacheKey,
            JSON.stringify({
              savedFormulaIds: Array.from(next),
              examAttempts: examHistory,
            })
          );
        } catch {
          // ignore storage errors
        }
        return next;
      });
      return;
    }
    try {
      const res = await toggleSavedFormulaSql({
        formulaId: entry.id,
        subject: entry.subject,
        title: entry.title,
        note: entry.formula,
      });
      setSavedFormulaIds((prev) => {
        const next = new Set(prev);
        if (res.saved) next.add(entry.id);
        else next.delete(entry.id);
        try {
          localStorage.setItem(
            summaryCacheKey,
            JSON.stringify({
              savedFormulaIds: Array.from(next),
              examAttempts: examHistory,
            })
          );
        } catch {
          // ignore storage errors
        }
        return next;
      });
    } catch (err) {
      setSqlBanner(
        err instanceof Error
          ? err.message
          : bn
            ? 'সূত্র সংরক্ষণ আপডেট করা যায়নি।'
            : 'Could not update saved formula.'
      );
    }
  };

  const handleCopyFormula = async (id: string, formulaText: string) => {
    try {
      await navigator.clipboard.writeText(formulaText);
      setCopiedFormulaId(id);
      window.setTimeout(() => {
        setCopiedFormulaId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const runSemanticFormulaFinder = async (file?: File, overrideQuery?: string) => {
    const trimmed = (overrideQuery ?? queryText).trim();
    if (!trimmed && !file) {
      setSemanticError(
        bn
          ? 'ধারণা লিখুন বা সমস্যার ছবি আপলোড করুন।'
          : 'Type a concept or upload an equation photo to match.'
      );
      return;
    }
    setSemanticLoading(true);
    setSemanticError('');
    try {
      let mediaBase64: string | undefined;
      let mediaMimeType: string | undefined;
      if (file) {
        if (file.size > 2.5 * 1024 * 1024) {
          throw new Error(bn ? 'ছবির আকার ২.৫ MB-এর কম হতে হবে।' : 'Photo must be under 2.5 MB.');
        }
        setSemanticPhotoLabel(file.name);
        mediaMimeType = file.type || 'image/jpeg';
        mediaBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const raw = String(reader.result || '');
            const comma = raw.indexOf(',');
            resolve(comma >= 0 ? raw.slice(comma + 1) : raw);
          };
          reader.onerror = () => reject(new Error('Failed to read image file.'));
          reader.readAsDataURL(file);
        });
      }
      const res = await searchStudySemantic({
        query: trimmed || undefined,
        mediaBase64,
        mediaMimeType,
        category: 'formula',
        topK: 8,
      });
      setSemanticMatches(res.matches);
    } catch (err) {
      setSemanticError(
        err instanceof Error
          ? err.message
          : bn
            ? 'AI সূত্র খোঁজা ব্যর্থ হয়েছে।'
            : 'Semantic formula search failed.'
      );
    } finally {
      setSemanticLoading(false);
    }
  };

  const semanticScoreById = useMemo(() => {
    const map = new Map<string, number>();
    if (semanticMatches) {
      for (const m of semanticMatches) {
        map.set(m.id, m.score);
      }
    }
    return map;
  }, [semanticMatches]);

  const matchesSubjectChip = (subject: string, chip: string): boolean => {
    if (chip === 'All') return true;
    const s = subject.toLowerCase();
    if (chip === 'Physics') return s.includes('physics');
    if (chip === 'Chemistry') return s.includes('chemistry');
    if (chip === 'Higher Math') return s.includes('math');
    if (chip === 'Biology') return s.includes('biology');
    if (chip === 'ICT') return s.includes('ict');
    if (chip === 'Commerce') return s.includes('accounting') || s.includes('finance');
    if (chip === 'Humanities') return s.includes('economics');
    if (chip === 'Bangla & English') return s.includes('bangla') || s.includes('english');
    return true;
  };

  const filteredFormulas = useMemo(() => {
    if (semanticMatches && semanticMatches.length > 0) {
      const rankMap = new Map<string, number>();
      semanticMatches.forEach((m, idx) => rankMap.set(m.id, idx));
      return HSC_FORMULAS.filter((item) => rankMap.has(item.id)).sort(
        (a, b) => (rankMap.get(a.id) ?? 999) - (rankMap.get(b.id) ?? 999)
      );
    }
    const q = queryText.trim().toLowerCase();
    return HSC_FORMULAS.filter((item) => {
      if (streamFilter !== 'All' && item.stream !== streamFilter) return false;
      if (!matchesSubjectChip(item.subject, subjectFilter)) return false;
      if (savedOnly && !savedFormulaIds.has(item.id)) return false;
      if (!q) return true;
      const bnMeta = translateFormulaEntry(item, 'bn');
      return (
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q) ||
        item.variables.toLowerCase().includes(q) ||
        (item.banglaTitle || '').toLowerCase().includes(q) ||
        bnMeta.subject.toLowerCase().includes(q) ||
        bnMeta.chapter.toLowerCase().includes(q) ||
        bnMeta.variables.toLowerCase().includes(q)
      );
    });
  }, [streamFilter, subjectFilter, queryText, savedOnly, savedFormulaIds, semanticMatches]);

  const filteredElements = useMemo(() => {
    const q = elementQuery.trim().toLowerCase();
    if (!q) return PERIODIC_ELEMENTS;
    return PERIODIC_ELEMENTS.filter(
      (el) =>
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.z) === q
    );
  }, [elementQuery]);

  // Physics Calculator Computations
  const physicsResult = useMemo(() => {
    if (physicsLaw === 'newton') {
      const f = Number.parseFloat(phyForce);
      const m = Number.parseFloat(phyMass);
      const a = Number.parseFloat(phyAccel);
      if (newtonSolveFor === 'F') {
        if (!Number.isFinite(m) || !Number.isFinite(a) || m < 0) {
          return {
            error: bn
              ? 'ভর (m ≥ 0) এবং ত্বরণ (a)-এর সঠিক মান দিন।'
              : 'Enter valid mass (m ≥ 0) and acceleration (a).',
          };
        }
        const calcF = m * a;
        return {
          headline: `F = ${calcF.toFixed(3)} N`,
          step: `F = m × a = ${m} kg × ${a} m/s² = ${calcF.toFixed(3)} N`,
          extra: bn
            ? `বলের ঘাত (১ সেকেন্ডে ভরবেগ পরিবর্তন): Δp = ${calcF.toFixed(2)} kg·m/s · ওজন (mg): ${(m * 9.8).toFixed(2)} N`
            : `Impulse per second: Δp = ${calcF.toFixed(2)} kg·m/s · Weight (mg): ${(m * 9.8).toFixed(2)} N`,
        };
      }
      if (newtonSolveFor === 'm') {
        if (!Number.isFinite(f) || !Number.isFinite(a) || Math.abs(a) < 1e-9) {
          return {
            error: bn
              ? 'ত্বরণ (a) শূন্য হতে পারবে না এবং বল (F) সঠিক হতে হবে।'
              : 'Acceleration (a) must be non-zero and Force (F) valid.',
          };
        }
        const calcM = f / a;
        if (calcM < 0) {
          return {
            error: bn
              ? 'বল ও ত্বরণের চিহ্ন বিপরীত হওয়ায় ঋণাত্মক ভর পাওয়া যাচ্ছে।'
              : 'Opposite signs for F and a produce negative mass.',
          };
        }
        return {
          headline: `m = ${calcM.toFixed(4)} kg`,
          step: `m = F / a = ${f} N / ${a} m/s² = ${calcM.toFixed(4)} kg`,
          extra: bn
            ? `গ্রাম এককে ভর: ${(calcM * 1000).toFixed(1)} g · ভূপৃষ্ঠে ওজন: ${(calcM * 9.8).toFixed(2)} N`
            : `Mass in grams: ${(calcM * 1000).toFixed(1)} g · Surface Weight: ${(calcM * 9.8).toFixed(2)} N`,
        };
      }
      if (!Number.isFinite(f) || !Number.isFinite(m) || m <= 0) {
        return {
          error: bn ? 'ভর (m > 0) এবং বল (F) সঠিকভাবে দিন।' : 'Mass (m > 0) and Force (F) must be valid.',
        };
      }
      const calcA = f / m;
      return {
        headline: `a = ${calcA.toFixed(4)} m/s²`,
        step: `a = F / m = ${f} N / ${m} kg = ${calcA.toFixed(4)} m/s²`,
        extra: bn
          ? `অভিকর্ষজ ত্বরণের তুলনায়: ${(calcA / 9.8).toFixed(3)} g`
          : `Relative to gravity: ${(calcA / 9.8).toFixed(3)} g`,
      };
    }

    if (physicsLaw === 'work') {
      const f = Number.parseFloat(workForce) || 0;
      const s = Number.parseFloat(workDist) || 0;
      const deg = Number.parseFloat(workTheta) || 0;
      const m = Math.max(0, Number.parseFloat(workMass) || 0);
      const v = Number.parseFloat(workVel) || 0;
      const t = Math.max(0.0001, Number.parseFloat(workTime) || 1);
      const rad = (deg * Math.PI) / 180;
      const workJ = f * s * Math.cos(rad);
      const ke = 0.5 * m * v * v;
      const powerW = workJ / t;
      const momentum = m * v;
      return {
        headline: `W = ${workJ.toFixed(2)} J  ·  K = ${ke.toFixed(2)} J`,
        step: `W = F·s·cos(${deg}°) = ${f} × ${s} × ${Math.cos(rad).toFixed(4)} = ${workJ.toFixed(2)} J`,
        extra: bn
          ? `ক্ষমতা P = W/t = ${powerW.toFixed(2)} W · ভরবেগ p = mv = ${momentum.toFixed(2)} kg·m/s`
          : `Power P = W/t = ${powerW.toFixed(2)} W · Momentum p = mv = ${momentum.toFixed(2)} kg·m/s`,
      };
    }

    if (physicsLaw === 'kinematics') {
      const u = Number.parseFloat(kinU) || 0;
      const a = Number.parseFloat(kinA) || 0;
      const t = Math.max(0, Number.parseFloat(kinT) || 0);
      const v = u + a * t;
      const s = u * t + 0.5 * a * t * t;
      const vAvg = (u + v) / 2;
      return {
        headline: `v = ${v.toFixed(2)} m/s  ·  s = ${s.toFixed(2)} m`,
        step: `v = ${u} + (${a})(${t}) = ${v.toFixed(2)} m/s  |  s = (${u})(${t}) + 0.5(${a})(${t})² = ${s.toFixed(2)} m`,
        extra: bn
          ? `গড় বেগ = ${vAvg.toFixed(2)} m/s · v² = ${(v * v).toFixed(2)} m²/s²`
          : `Average velocity = ${vAvg.toFixed(2)} m/s · v² = ${(v * v).toFixed(2)} m²/s²`,
      };
    }

    if (physicsLaw === 'gravitation') {
      const G = 6.6743e-11;
      const Re = 6.4e6;
      const m1 = Math.max(0, Number.parseFloat(gravM1) || 0);
      const m2 = Math.max(0, Number.parseFloat(gravM2) || 0);
      const r = Math.max(1, Number.parseFloat(gravR) || 1);
      const hMeters = Math.max(0, (Number.parseFloat(gravAltKm) || 0) * 1000);
      const force = (G * m1 * m2) / (r * r);
      const gh = 9.8 * Math.pow(Re / (Re + hMeters), 2);
      const veKmS = Math.sqrt(2 * gh * (Re + hMeters)) / 1000;
      return {
        headline: `F = ${force.toExponential(3)} N  ·  g_h = ${gh.toFixed(3)} m/s²`,
        step: `F = G·m₁·m₂ / r² = 6.674×10⁻¹¹ × ${m1.toExponential(2)} × ${m2} / (${r.toExponential(2)})²`,
        extra: bn
          ? `${gravAltKm} km উচ্চতায় অভিকর্ষজ ত্বরণ g_h = ${gh.toFixed(3)} m/s² এবং মুক্তিবেগ v_e = ${veKmS.toFixed(2)} km/s`
          : `At ${gravAltKm} km altitude: g_h = ${gh.toFixed(3)} m/s² · Escape speed v_e = ${veKmS.toFixed(2)} km/s`,
      };
    }

    // Ohm's law & Electric Power
    const v = Number.parseFloat(ohmsV);
    const i = Number.parseFloat(ohmsI);
    const r = Number.parseFloat(ohmsR);
    if (ohmsSolveFor === 'V') {
      if (!Number.isFinite(i) || !Number.isFinite(r) || r < 0) {
        return { error: bn ? 'প্রবাহ I এবং রোধ R (≥ 0) দিন।' : 'Enter valid current I and resistance R (≥ 0).' };
      }
      const calcV = i * r;
      const pW = calcV * i;
      return {
        headline: `V = ${calcV.toFixed(3)} V  ·  P = ${pW.toFixed(2)} W`,
        step: `V = I × R = ${i} A × ${r} Ω = ${calcV.toFixed(3)} V`,
        extra: bn
          ? `১ ঘণ্টায় ব্যয়িত শক্তি: ${(pW / 1000).toFixed(4)} kWh (${(pW * 3600).toFixed(0)} J)`
          : `Energy per hour: ${(pW / 1000).toFixed(4)} kWh (${(pW * 3600).toFixed(0)} J)`,
      };
    }
    if (ohmsSolveFor === 'I') {
      if (!Number.isFinite(v) || !Number.isFinite(r) || r <= 0) {
        return { error: bn ? 'বিভব V এবং রোধ R (> 0) দিন।' : 'Enter valid voltage V and resistance R (> 0).' };
      }
      const calcI = v / r;
      const pW = v * calcI;
      return {
        headline: `I = ${calcI.toFixed(4)} A  ·  P = ${pW.toFixed(2)} W`,
        step: `I = V / R = ${v} V / ${r} Ω = ${calcI.toFixed(4)} A`,
        extra: bn
          ? `১ মিনিটে প্রবাহিত চার্জ q = It = ${(calcI * 60).toFixed(2)} C`
          : `Charge transferred in 1 min: q = It = ${(calcI * 60).toFixed(2)} C`,
      };
    }
    if (!Number.isFinite(v) || !Number.isFinite(i) || Math.abs(i) < 1e-9) {
      return { error: bn ? 'বিভব V এবং অশূন্য প্রবাহ I দিন।' : 'Enter valid voltage V and non-zero current I.' };
    }
    const calcR = v / i;
    const pW = v * i;
    return {
      headline: `R = ${calcR.toFixed(3)} Ω  ·  P = ${pW.toFixed(2)} W`,
      step: `R = V / I = ${v} V / ${i} A = ${calcR.toFixed(3)} Ω`,
      extra: bn
        ? `পরিবাহিতা G = 1/R = ${(1 / Math.max(1e-9, calcR)).toFixed(4)} S`
        : `Conductance G = 1/R = ${(1 / Math.max(1e-9, calcR)).toFixed(4)} S`,
    };
  }, [
    physicsLaw,
    newtonSolveFor,
    phyForce,
    phyMass,
    phyAccel,
    workForce,
    workDist,
    workTheta,
    workMass,
    workVel,
    workTime,
    kinU,
    kinA,
    kinT,
    gravM1,
    gravM2,
    gravR,
    gravAltKm,
    ohmsSolveFor,
    ohmsV,
    ohmsI,
    ohmsR,
    bn,
  ]);

  // Chemistry Molar Mass & Concentration Computations
  const elementByZ = useMemo(() => {
    const map = new Map<number, PeriodicElement>();
    for (const el of PERIODIC_ELEMENTS) map.set(el.z, el);
    return map;
  }, []);

  const moleculeSummary = useMemo(() => {
    const parseAtomicMass = (raw: string | number): number => {
      if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
      const cleaned = raw.replace(/[()[\]\s]/g, '');
      const val = Number.parseFloat(cleaned);
      return Number.isFinite(val) ? val : 0;
    };
    const detailed = moleculeParts
      .map((part) => {
        const el = elementByZ.get(part.z);
        if (!el) return null;
        const atomicMass = parseAtomicMass(el.mass);
        const subtotal = atomicMass * part.count;
        return { ...part, el, atomicMass, subtotal };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const molarMass = detailed.reduce((sum, item) => sum + item.subtotal, 0);
    const formulaStr = detailed
      .map((item) => `${item.el.symbol}${item.count > 1 ? item.count : ''}`)
      .join('');

    const sampleG = Math.max(0, Number.parseFloat(chemSampleMassG) || 0);
    const volMl = Math.max(0.0001, Number.parseFloat(chemVolMl) || 1);
    const moles = molarMass > 0 ? sampleG / molarMass : 0;
    const molarity = molarMass > 0 ? (1000 * sampleG) / (molarMass * volMl) : 0;
    const ppm = (sampleG * 1e6) / volMl;

    return {
      detailed,
      molarMass,
      formulaStr: formulaStr || '—',
      moles,
      molarity,
      ppm,
    };
  }, [moleculeParts, elementByZ, chemSampleMassG, chemVolMl]);

  const titrationResult = useMemo(() => {
    const a = Math.max(0.001, Number.parseFloat(titA) || 1);
    const b = Math.max(0.001, Number.parseFloat(titB) || 1);
    const s1 = Number.parseFloat(titS1) || 0;
    const v1 = Number.parseFloat(titV1) || 0;
    const s2 = Number.parseFloat(titS2) || 0;
    const v2 = Number.parseFloat(titV2) || 0;

    if (titrationSolveFor === 'S2') {
      if (v2 <= 0) return { error: bn ? 'V₂ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।' : 'V₂ must be greater than 0.' };
      const ans = (b * v1 * s1) / (a * v2);
      return {
        headline: `S₂ = ${ans.toFixed(4)} M`,
        step: `S₂ = (b·V₁·S₁) / (a·V₂) = (${b}×${v1}×${s1}) / (${a}×${v2}) = ${ans.toFixed(4)} mol/L`,
        extra: bn
          ? `মিলিমোল তুল্য: ${(v1 * s1).toFixed(2)} mmol | লঘুকরণ অনুপাত (a=b=1 হলে): ${(v2 / Math.max(1e-9, v1)).toFixed(2)}x`
          : `Millimoles = ${(v1 * s1).toFixed(2)} mmol · Dilution factor (when a=b=1): ${(v2 / Math.max(1e-9, v1)).toFixed(2)}x`,
      };
    }
    if (titrationSolveFor === 'V2') {
      if (s2 <= 0) return { error: bn ? 'S₂ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।' : 'S₂ must be greater than 0.' };
      const ans = (b * v1 * s1) / (a * s2);
      const waterToAdd = ans - v1;
      return {
        headline: `V₂ = ${ans.toFixed(2)} mL`,
        step: `V₂ = (b·V₁·S₁) / (a·S₂) = (${b}×${v1}×${s1}) / (${a}×${s2}) = ${ans.toFixed(2)} mL`,
        extra:
          a === b && waterToAdd > 0
            ? bn
              ? `লঘুকরণের জন্য যোগ করতে হবে পানি: ${waterToAdd.toFixed(2)} mL`
              : `Water to add for dilution (a=b): ${waterToAdd.toFixed(2)} mL`
            : bn
              ? `টাইট্রেশন সমতুল্য আয়তন: ${ans.toFixed(2)} mL`
              : `Titration equivalence volume: ${ans.toFixed(2)} mL`,
      };
    }
    if (titrationSolveFor === 'S1') {
      if (v1 <= 0) return { error: bn ? 'V₁ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।' : 'V₁ must be greater than 0.' };
      const ans = (a * v2 * s2) / (b * v1);
      return {
        headline: `S₁ = ${ans.toFixed(4)} M`,
        step: `S₁ = (a·V₂·S₂) / (b·V₁) = (${a}×${v2}×${s2}) / (${b}×${v1}) = ${ans.toFixed(4)} mol/L`,
        extra: bn ? `মূল দ্রবণের ঘনমাত্রা = ${ans.toFixed(4)} M` : `Stock / titrant molarity = ${ans.toFixed(4)} M`,
      };
    }
    if (s1 <= 0) return { error: bn ? 'S₁ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।' : 'S₁ must be greater than 0.' };
    const ans = (a * v2 * s2) / (b * s1);
    return {
      headline: `V₁ = ${ans.toFixed(2)} mL`,
      step: `V₁ = (a·V₂·S₂) / (b·S₁) = (${a}×${v2}×${s2}) / (${b}×${s1}) = ${ans.toFixed(2)} mL`,
      extra: bn ? `প্রয়োজনীয় স্টক আয়তন V₁ = ${ans.toFixed(2)} mL` : `Required stock volume V₁ = ${ans.toFixed(2)} mL`,
    };
  }, [titrationSolveFor, titA, titB, titS1, titV1, titS2, titV2, bn]);

  const addAtomToMolecule = () => {
    const qty = Math.max(1, Math.min(99, Number.parseInt(pickerCount, 10) || 1));
    setMoleculeParts((prev) => {
      const idx = prev.findIndex((p) => p.z === pickerZ);
      if (idx >= 0) {
        return prev.map((p, i) => (i === idx ? { ...p, count: Math.min(99, p.count + qty) } : p));
      }
      return [...prev, { z: pickerZ, count: qty }];
    });
  };

  // Official BD HSC GPA calculation
  const gpaResult = useMemo(() => {
    const core = [compBangla, compEnglish, compIct, grpSub1, grpSub2, grpSub3];
    const hasFail = core.some((g) => g === 0);
    const coreSum = core.reduce((acc, v) => acc + v, 0);
    const fourthBonus = Math.max(0, fourthSub - 2.0);
    const rawGpa = hasFail ? 0 : Math.min(5.0, (coreSum + fourthBonus) / 6);
    const golden = !hasFail && core.every((g) => g === 5.0);
    const sscNum = Math.max(0, Math.min(5, Number.parseFloat(sscGpa) || 0));
    const medicalMerit = sscNum * 15 + rawGpa * 25;
    const duMerit = sscNum * 10 + rawGpa * 15;
    return {
      hasFail,
      gpa: rawGpa.toFixed(2),
      golden,
      fourthBonus: fourthBonus.toFixed(2),
      medicalMerit: medicalMerit.toFixed(1),
      duMerit: duMerit.toFixed(1),
    };
  }, [compBangla, compEnglish, compIct, grpSub1, grpSub2, grpSub3, fourthSub, sscGpa]);

  // Number System Bases
  const parsedDec = useMemo(() => {
    const n = Number.parseInt(decInput, 10);
    if (Number.isNaN(n)) return null;
    return Math.max(-2147483648, Math.min(2147483647, n));
  }, [decInput]);

  const twosComplement8Bit = useMemo(() => {
    if (parsedDec === null || parsedDec < -128 || parsedDec > 127) {
      return bn ? '৮-বিটের জন্য -১২৮ থেকে ১২৭ লিখুন' : 'Enter -128 to 127 for 8-bit';
    }
    const unsigned = parsedDec < 0 ? 256 + parsedDec : parsedDec;
    return unsigned.toString(2).padStart(8, '0');
  }, [parsedDec, bn]);

  const unitConvertedValue = useMemo(() => {
    const amt = Number.parseFloat(unitAmount);
    if (!Number.isFinite(amt)) return '—';
    const dim = UNIT_CONVERSIONS[unitDim].units;
    const fromFactor = dim[unitFrom]?.toBase ?? 1;
    const toFactor = dim[unitTo]?.toBase ?? 1;
    const result = (amt * fromFactor) / toFactor;
    if (Math.abs(result) > 1e6 || (Math.abs(result) > 0 && Math.abs(result) < 1e-4)) {
      return result.toExponential(4);
    }
    return Number(result.toPrecision(6)).toString();
  }, [unitDim, unitAmount, unitFrom, unitTo]);

  // Interactive Calculator Computations (Quadratic, Cramer, Projectile)
  const quadSolution = useMemo(() => {
    const a = Number.parseFloat(quadA);
    const b = Number.parseFloat(quadB);
    const c = Number.parseFloat(quadC);
    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || a === 0) {
      return {
        valid: false,
        message: bn
          ? 'দ্বিঘাত সমীকরণের জন্য a-এর মান শূন্য হওয়া যাবে না।'
          : 'Coefficient a must be non-zero for a quadratic equation.',
      };
    }
    const disc = b * b - 4 * a * c;
    const h = -b / (2 * a);
    const k = a * h * h + b * h + c;
    const sumRoots = (-b / a).toFixed(4);
    const prodRoots = (c / a).toFixed(4);
    if (disc >= 0) {
      const sqrtD = Math.sqrt(disc);
      const x1 = ((-b + sqrtD) / (2 * a)).toFixed(4);
      const x2 = ((-b - sqrtD) / (2 * a)).toFixed(4);
      return {
        valid: true,
        disc: disc.toFixed(3),
        nature:
          disc === 0
            ? bn
              ? 'বাস্তব ও সমান মূল'
              : 'Real & Equal Roots'
            : bn
              ? 'দুটি ভিন্ন বাস্তব মূল'
              : 'Two Distinct Real Roots',
        rootsText: disc === 0 ? `x = ${x1}` : `x1 = ${x1},  x2 = ${x2}`,
        vertex: `(${h.toFixed(2)}, ${k.toFixed(2)})`,
        sumRoots,
        prodRoots,
      };
    }
    const realPart = (-b / (2 * a)).toFixed(3);
    const imagPart = (Math.sqrt(-disc) / (2 * a)).toFixed(3);
    return {
      valid: true,
      disc: disc.toFixed(3),
      nature: bn ? 'জটিল অনুবন্ধী মূল' : 'Complex Conjugate Roots',
      rootsText: `x = ${realPart} ± ${imagPart}i`,
      vertex: `(${h.toFixed(2)}, ${k.toFixed(2)})`,
      sumRoots,
      prodRoots,
    };
  }, [quadA, quadB, quadC, bn]);

  const linearSolution = useMemo(() => {
    const a1 = Number.parseFloat(sysA1);
    const b1 = Number.parseFloat(sysB1);
    const c1 = Number.parseFloat(sysC1);
    const a2 = Number.parseFloat(sysA2);
    const b2 = Number.parseFloat(sysB2);
    const c2 = Number.parseFloat(sysC2);
    if (![a1, b1, c1, a2, b2, c2].every(Number.isFinite)) {
      return { status: bn ? 'অবৈধ মান' : 'Invalid inputs' };
    }
    const D = a1 * b2 - a2 * b1;
    const Dx = c1 * b2 - c2 * b1;
    const Dy = a1 * c2 - a2 * c1;
    if (Math.abs(D) < 1e-9) {
      return {
        D: 0,
        Dx,
        Dy,
        status:
          Math.abs(Dx) < 1e-9 && Math.abs(Dy) < 1e-9
            ? bn
              ? 'অসীম সমাধান (সমাপতিত সরলরেখা)'
              : 'Infinite Solutions (Coincident Lines)'
            : bn
              ? 'কোনো সমাধান নেই (সমান্তরাল রেখা)'
              : 'No Solution (Parallel Lines)',
      };
    }
    return {
      D: Number(D.toFixed(4)),
      Dx: Number(Dx.toFixed(4)),
      Dy: Number(Dy.toFixed(4)),
      x: (Dx / D).toFixed(4),
      y: (Dy / D).toFixed(4),
      status: bn ? 'অনন্য সমাধান' : 'Unique Solution',
    };
  }, [sysA1, sysB1, sysC1, sysA2, sysB2, sysC2, bn]);

  const projectileSolution = useMemo(() => {
    const v0 = Math.max(0, Number.parseFloat(projV0) || 0);
    const deg = Math.max(1, Math.min(89, Number.parseFloat(projAngle) || 45));
    const g = Math.max(0.1, Number.parseFloat(projG) || 9.8);
    const rad = (deg * Math.PI) / 180;
    const T = (2 * v0 * Math.sin(rad)) / g;
    const H = (v0 * v0 * Math.sin(rad) ** 2) / (2 * g);
    const R = (v0 * v0 * Math.sin(2 * rad)) / g;
    return {
      T: T.toFixed(2),
      H: H.toFixed(2),
      R: R.toFixed(2),
      vx: (v0 * Math.cos(rad)).toFixed(2),
      vy0: (v0 * Math.sin(rad)).toFixed(2),
    };
  }, [projV0, projAngle, projG]);

  const toggleSyllabusChapter = (id: string) => {
    setCompletedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(syllabusStorageKey, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const logSyllabusRevision = async (subject: string, chapter: string) => {
    if (!sqlConfigured) {
      setSyllabusLogMsg(
        bn ? `${subject} অধ্যায়ের রিভিশন চিহ্নিত হয়েছে।` : `Marked revision session for ${subject}.`
      );
      return;
    }
    try {
      await addStudyLogSql({
        subject,
        topic: chapter.slice(0, 140),
        minutes: 30,
        studyDate: new Date().toISOString().slice(0, 10),
      });
      setSyllabusLogMsg(
        bn
          ? `${subject}-এর ৩০ মিনিটের রিভিশন ক্লাউড SQL-এ লগ হয়েছে!`
          : `Logged 30 min revision for ${subject} -> Cloud SQL!`
      );
    } catch (err) {
      setSyllabusLogMsg(
        err instanceof Error
          ? err.message
          : bn
            ? 'স্টাডি সেশন লগ করা যায়নি।'
            : 'Could not log study session.'
      );
    }
  };

  // Mock Exam Engine
  const startMockTest = () => {
    const pool =
      mockSubject === 'All'
        ? HSC_MCQ_BANK
        : HSC_MCQ_BANK.filter((q) => q.subject === mockSubject);
    const chosen = [...pool].sort(() => Math.random() - 0.5).slice(0, mockCount);
    setMockQuestions(chosen);
    setMockAnswers({});
    setMockSubmitted(false);
    setMockRunning(true);
    setMockSecondsLeft(chosen.length * 45);
    setMockStartedAt(Date.now());
  };

  const finishMockTest = useCallback(async () => {
    if (mockSubmitted || mockQuestions.length === 0) return;
    setMockRunning(false);
    setMockSubmitted(true);
    const correctCount = mockQuestions.reduce(
      (acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const scorePercent = Math.round((correctCount / mockQuestions.length) * 100);
    const durationSec = Math.max(1, Math.round((Date.now() - mockStartedAt) / 1000));

    if (!sqlConfigured) return;
    setSavingExam(true);
    try {
      const res = await recordExamAttemptSql({
        subject: mockSubject === 'All' ? 'HSC Mixed Mock' : mockSubject,
        stream: currentUser.section || 'Science',
        totalQuestions: mockQuestions.length,
        correctCount,
        scorePercent,
        durationSec,
      });
      setExamHistory((prev) => [res.record, ...prev].slice(0, 30));
    } catch (err) {
      setSqlBanner(
        err instanceof Error
          ? err.message
          : bn
            ? 'মক পরীক্ষার ফলাফল সংরক্ষণ করা যায়নি।'
            : 'Could not save exam attempt.'
      );
    } finally {
      setSavingExam(false);
    }
  }, [mockSubmitted, mockQuestions, mockAnswers, mockStartedAt, sqlConfigured, mockSubject, currentUser.section, bn]);

  useEffect(() => {
    if (!mockRunning) return;
    const id = window.setInterval(() => {
      setMockSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          void finishMockTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mockRunning, finishMockTest]);

  const mockSubjectsList = useMemo(
    () => ['All', ...Array.from(new Set(HSC_MCQ_BANK.map((q) => q.subject)))],
    []
  );

  const mockSubjectBnMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const q of HSC_MCQ_BANK) {
      map.set(q.subject, translateMcqQuestion(q, 'bn').subject);
    }
    return map;
  }, []);

  const gradeOptions = bn ? GRADE_POINTS_BN : GRADE_POINTS_EN;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            {bn ? 'HSC সূত্র ভাণ্ডার, ক্যালকুলেটর ও মক ল্যাব' : 'HSC Formula Vault, Data & Mock Lab'}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {bn
              ? 'বিজ্ঞান, ব্যবসায় ও মানবিকের NCTB সূত্রাবলি, পদার্থ ও রসায়ন ক্যালকুলেটর, ১১৮ মৌলের পর্যায় সারণি, GPA 5.00 ও টাইমড MCQ মক।'
              : 'NCTB formulas across Science, Commerce & Humanities, Physics & Chemistry calculators, 118-Element Table, BD GPA 5.00, ICT logic & timed MCQ mocks.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Language Segmented Control */}
          <div
            role="group"
            aria-label={bn ? 'ভাষা নির্বাচন করুন' : 'Select language'}
            className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${
                !bn
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              className={`rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${
                bn
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              বাংলা
            </button>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 px-1 tabular-nums">
            {(isOffline || offlineSwReady) && (
              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                  isOffline
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300'
                    : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                }`}
              >
                {isOffline
                  ? bn
                    ? 'অফলাইন ক্যাশ সক্রিয়'
                    : 'Offline Mode (Cached)'
                  : bn
                    ? 'অফলাইন রেডি'
                    : 'Offline Ready'}
              </span>
            )}
            <span>
              {bn ? 'সংরক্ষিত সূত্র:' : 'Saved Formulas:'}{' '}
              <strong className="text-violet-600 dark:text-violet-400">{savedFormulaIds.size}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {bn ? 'মক পরীক্ষা:' : 'Mocks Logged:'}{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">{examHistory.length}</strong>
            </span>
          </div>
        </div>
      </div>

      {sqlBanner && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-200">
          {sqlBanner}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        {[
          {
            id: 'formulas' as VaultTab,
            label: bn ? 'সূত্র ও ধ্রুবক' : 'Formulas & Constants',
            icon: Bookmark,
          },
          {
            id: 'calculators' as VaultTab,
            label: bn ? 'বিজ্ঞান ও গণিত ক্যালকুলেটর' : 'Physics, Chem & Math Lab',
            icon: Compass,
          },
          {
            id: 'syllabus' as VaultTab,
            label: bn ? 'বোর্ড সিলেবাস ট্র্যাকার' : 'Board Syllabus Tracker',
            icon: ClipboardCheck,
          },
          {
            id: 'periodic' as VaultTab,
            label: bn ? 'পর্যায় সারণি (১১৮)' : 'Periodic Table (118)',
            icon: Atom,
          },
          {
            id: 'gpa' as VaultTab,
            label: bn ? 'GPA 5.00 ও ভর্তি' : 'GPA 5.00 & Admission',
            icon: GraduationCap,
          },
          {
            id: 'converters' as VaultTab,
            label: bn ? 'ICT লজিক ও কনভার্টার' : 'ICT Logic & Converters',
            icon: Cpu,
          },
          {
            id: 'mock' as VaultTab,
            label: bn ? 'টাইমড MCQ মক' : 'Timed MCQ Mock',
            icon: Timer,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-violet-600 text-white'
                  : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: FORMULAS & CONSTANTS */}
      {activeTab === 'formulas' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => {
                  setQueryText(e.target.value);
                  if (semanticMatches) setSemanticMatches(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && queryText.trim().length > 3 && !isOffline) {
                    void runSemanticFormulaFinder();
                  }
                }}
                placeholder={
                  bn
                    ? 'সূত্র খুঁজুন বা মাইকে বলুন (Alt+V) — যেমন: "কৈশিক নল"...'
                    : 'Search formula or speak (Alt+V) — e.g. "projectile height"...'
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-28 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {queryText && (
                  <button
                    type="button"
                    onClick={() => {
                      setQueryText('');
                      setSemanticMatches(null);
                      setSemanticPhotoLabel('');
                      setSemanticError('');
                      setLastVoiceNotice('');
                    }}
                    aria-label={bn ? 'সার্চ মুছুন' : 'Clear search'}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <VoiceSearchButton
                  appLang={lang}
                  showLangChip
                  normalizeMath
                  triggerTick={voiceTriggerTick}
                  onTranscript={(txt) => {
                    setQueryText(txt);
                    if (semanticMatches) setSemanticMatches(null);
                  }}
                  onFinalTranscript={(spoken) => {
                    setQueryText(spoken);
                    const q = spoken.trim().toLowerCase();
                    if (!q) return;
                    const localHits = HSC_FORMULAS.filter((item) => {
                      if (streamFilter !== 'All' && item.stream !== streamFilter) return false;
                      if (!matchesSubjectChip(item.subject, subjectFilter)) return false;
                      const bnMeta = translateFormulaEntry(item, 'bn');
                      return (
                        item.title.toLowerCase().includes(q) ||
                        item.subject.toLowerCase().includes(q) ||
                        item.chapter.toLowerCase().includes(q) ||
                        item.formula.toLowerCase().includes(q) ||
                        item.variables.toLowerCase().includes(q) ||
                        (item.banglaTitle || '').toLowerCase().includes(q) ||
                        bnMeta.subject.toLowerCase().includes(q) ||
                        bnMeta.chapter.toLowerCase().includes(q) ||
                        bnMeta.variables.toLowerCase().includes(q)
                      );
                    });
                    if (localHits.length > 0) {
                      showVoiceNotice(
                        bn
                          ? `ভয়েস সার্চ “${spoken}” — ${localHits.length}টি সূত্র সাথে সাথে পাওয়া গেছে।`
                          : `Voice matched ${localHits.length} formula${localHits.length === 1 ? '' : 's'} for “${spoken}”.`
                      );
                    } else if (!isOffline && spoken.trim().length > 2) {
                      showVoiceNotice(
                        bn
                          ? `“${spoken}”-এর সরাসরি মিল নেই — AI নিজেই নতুন সূত্র তৈরি করছে...`
                          : `No exact hit for “${spoken}” — generating a custom formula with AI...`
                      );
                      openAiGeneratorWith(spoken);
                      void runSemanticFormulaFinder(undefined, spoken);
                    } else {
                      showVoiceNotice(
                        bn
                          ? `“${spoken}” খুঁজে পাওয়া যায়নি। অন্য শব্দে চেষ্টা করুন।`
                          : `No formula found for “${spoken}”. Try another term.`
                      );
                    }
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAiGenerator((v) => !v)}
              className={`btn-press inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAiGenerator
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-600/12 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/20'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{bn ? 'AI সূত্র তৈরি' : 'Generate Formula'}</span>
            </button>

            <button
              type="button"
              disabled={semanticLoading || isOffline}
              onClick={() => void runSemanticFormulaFinder()}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {semanticLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              <span>{bn ? 'AI স্মার্ট ম্যাচ' : 'AI Concept Match'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAiSolver((v) => !v)}
              className={`btn-press inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAiSolver
                  ? 'border-violet-600 bg-violet-600/10 text-violet-700 dark:text-violet-300'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-200 hover:border-violet-500'
              }`}
            >
              <Zap className="h-3.5 w-3.5 text-violet-500" />
              <span>{bn ? 'AI সমাধান' : 'Quick AI Solver'}</span>
            </button>

            <input
              ref={semanticFileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (file) void runSemanticFormulaFinder(file);
              }}
            />
            <button
              type="button"
              disabled={semanticLoading || isOffline}
              onClick={() => semanticFileRef.current?.click()}
              title={bn ? 'অঙ্কের ছবি দিয়ে সূত্র খুঁজুন' : 'Match formula from equation photo'}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-500 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5 text-violet-500" />
              <span className="hidden sm:inline">{bn ? 'ছবি দিয়ে খুঁজুন' : 'Photo Match'}</span>
            </button>

            <button
              type="button"
              disabled={filteredFormulas.length === 0}
              onClick={() => setShowRevisionDrill(true)}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-500 disabled:opacity-45 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 text-emerald-500" />
              <span className="hidden sm:inline">{bn ? 'রিভিশন ড্রিল' : 'Flashcard Drill'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSemanticMatches(null);
                setSavedOnly((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                savedOnly
                  ? 'border-violet-600 bg-violet-600/10 text-violet-600 dark:text-violet-400'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              {bn ? `সংরক্ষিত (${savedFormulaIds.size})` : `Saved (${savedFormulaIds.size})`}
            </button>
          </div>

          <FormulaAiGeneratorDrawer
            open={showAiGenerator}
            onClose={() => setShowAiGenerator(false)}
            lang={lang}
            isOffline={isOffline}
            defaultSubject={subjectFilter !== 'All' ? subjectFilter : 'All'}
            externalPrompt={aiGeneratorPrompt}
            externalTriggerTick={aiGeneratorTriggerTick}
            onSolveWithFormula={(formulaPrompt: string) => {
              setSolverPrefill(
                bn
                  ? `${formulaPrompt} ব্যবহার করে একটি বোর্ড স্ট্যান্ডার্ড অঙ্ক সমাধান করো।`
                  : `Solve a short HSC board-style numerical example using ${formulaPrompt}.`
              );
              setSolverPrefillTick((t) => t + 1);
              setShowAiSolver(true);
            }}
          />

          <FormulaAiSolverDrawer
            open={showAiSolver}
            onClose={() => setShowAiSolver(false)}
            lang={lang}
            isOffline={isOffline}
            defaultSubject={subjectFilter !== 'All' ? subjectFilter : 'Physics'}
            initialQuestion={solverPrefill}
            initialQuestionTick={solverPrefillTick}
          />

          {lastVoiceNotice && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/25 px-3.5 py-1.5 text-[11px] font-medium text-emerald-800 dark:text-emerald-200">
              <span>{lastVoiceNotice}</span>
              <div className="flex items-center gap-2 shrink-0">
                {queryText.trim().length > 1 && !showAiGenerator && !isOffline && (
                  <button
                    type="button"
                    onClick={() => openAiGeneratorWith(queryText)}
                    className="font-semibold underline hover:opacity-80 cursor-pointer whitespace-nowrap"
                  >
                    {bn ? 'AI দিয়ে নতুন সূত্র তৈরি করুন' : 'Generate with AI'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLastVoiceNotice('')}
                aria-label={bn ? 'বন্ধ করুন' : 'Dismiss'}
                className="text-emerald-700/70 hover:text-emerald-900 dark:text-emerald-300 cursor-pointer"
              >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {semanticError && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-300">
              {semanticError}
            </div>
          )}

          {semanticMatches && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-xs">
              <div className="flex items-center gap-2 text-violet-800 dark:text-violet-200">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {bn
                    ? `AI সেমান্টিক ম্যাচ সক্রিয় (${filteredFormulas.length}টি সূত্র প্রাসঙ্গিকতার ক্রমানুসারে)${semanticPhotoLabel ? ` · ${semanticPhotoLabel}` : ''}`
                    : `AI Semantic Ranking Active (${filteredFormulas.length} formulas matched by meaning)${semanticPhotoLabel ? ` · ${semanticPhotoLabel}` : ''}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSemanticMatches(null);
                  setSemanticPhotoLabel('');
                }}
                className="font-semibold text-violet-700 dark:text-violet-300 hover:underline whitespace-nowrap"
              >
                {bn ? 'সব সূত্র দেখুন' : 'Reset to All'}
              </button>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {STREAM_FILTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSemanticMatches(null);
                      setStreamFilter(s);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      streamFilter === s && !semanticMatches
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {translateStreamLabel(s, lang)}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                {bn
                  ? `দেখানো হচ্ছে ${filteredFormulas.length} / ${HSC_FORMULAS.length} সূত্র`
                  : `Showing ${filteredFormulas.length} of ${HSC_FORMULAS.length} formulas`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {[
                { id: 'All', en: 'All Subjects', bn: 'সব বিষয়' },
                { id: 'Physics', en: 'Physics', bn: 'পদার্থবিজ্ঞান' },
                { id: 'Chemistry', en: 'Chemistry', bn: 'রসায়ন' },
                { id: 'Higher Math', en: 'Higher Math', bn: 'উচ্চতর গণিত' },
                { id: 'Biology', en: 'Biology', bn: 'জীববিজ্ঞান' },
                { id: 'ICT', en: 'HSC ICT', bn: 'ICT' },
                { id: 'Commerce', en: 'Accounting & Finance', bn: 'হিসাব ও ফিন্যান্স' },
                { id: 'Humanities', en: 'Economics', bn: 'অর্থনীতি' },
                { id: 'Bangla & English', en: 'Bangla & English', bn: 'বাংলা ও ইংরেজি' },
              ].map((chip) => {
                const selected = subjectFilter === chip.id && !semanticMatches;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      setSemanticMatches(null);
                      setSubjectFilter(chip.id);
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-violet-600 bg-violet-600/15 text-violet-700 dark:text-violet-300'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:border-violet-400'
                    }`}
                  >
                    {bn ? chip.bn : chip.en}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredFormulas.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-3">
              <p className="text-xs text-zinc-500">
                {bn
                  ? 'এই ফিল্টারে কোনো সূত্র পাওয়া যায়নি। সার্চ বক্স খালি করুন বা AI দিয়ে সাথে সাথে তৈরি করুন।'
                  : 'No local formulas match your search yet. You can generate this formula directly with AI.'}
              </p>
              {queryText.trim().length > 1 && (
                <button
                  type="button"
                  disabled={isOffline}
                  onClick={() => openAiGeneratorWith(queryText)}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {bn
                      ? `AI দিয়ে “${queryText.trim().slice(0, 32)}” সূত্র তৈরি করুন`
                      : `Generate Formula for “${queryText.trim().slice(0, 32)}”`}
                  </span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFormulas.map((entry) => {
                const isSaved = savedFormulaIds.has(entry.id);
                const isCopied = copiedFormulaId === entry.id;
                const matchScore = semanticScoreById.get(entry.id);
                const t = translateFormulaEntry(entry, lang);
                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                            <span>
                              {t.subject} · {t.chapter}
                            </span>
                            {typeof matchScore === 'number' && (
                              <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums">
                                {Math.max(1, Math.round(matchScore * 100))}% match
                              </span>
                            )}
                          </div>
                          <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                            {t.title}
                          </h3>
                          {t.secondaryTitle && (
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                              {t.secondaryTitle}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleCopyFormula(entry.id, entry.formula)}
                            title={bn ? 'সূত্র কপি করুন' : 'Copy formula'}
                            className={`h-8 w-8 rounded-xl border flex items-center justify-center transition-colors ${
                              isCopied
                                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                                : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-violet-600'
                            }`}
                          >
                            {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleToggleFormula(entry)}
                            title={
                              isSaved
                                ? bn
                                  ? 'সংরক্ষণ তালিকা থেকে সরান'
                                  : 'Remove from Saved Formulas'
                                : bn
                                  ? 'ক্লাউড SQL-এ সূত্র সংরক্ষণ করুন'
                                  : 'Save formula to Cloud SQL'
                            }
                            className={`h-8 w-8 rounded-xl border flex items-center justify-center transition-colors ${
                              isSaved
                                ? 'border-violet-600 bg-violet-600 text-white'
                                : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-violet-600'
                            }`}
                          >
                            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {(() => {
                        const derivKey = `${entry.id}:${lang}`;
                        return (
                          <FormulaDerivationToggle
                            entry={entry}
                            lang={lang}
                            isOffline={isOffline}
                            aiDerivation={aiDerivationCache[derivKey]}
                            aiDerivationLoading={Boolean(aiDerivationLoading[derivKey])}
                            aiDerivationError={aiDerivationError[derivKey] || ''}
                            onRequestAiDerivation={(forceRetry) =>
                              void fetchFormulaDerivation(entry, forceRetry)
                            }
                            onCancelAiDerivation={() => cancelFormulaDerivation(entry.id)}
                          />
                        );
                      })()}

                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-900 dark:text-zinc-100">
                          {bn ? 'বিস্তারিত:' : 'Details:'}
                        </strong>{' '}
                        {t.variables}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-[11px]">
                      <div className="space-y-1">
                        <p className="text-zinc-500 dark:text-zinc-400">
                          <strong className="text-zinc-700 dark:text-zinc-300">
                            {bn ? 'একক / স্কেল:' : 'Unit / Scale:'}
                          </strong>{' '}
                          {t.siUnit}
                        </p>
                        <p className="text-amber-700 dark:text-amber-300 leading-relaxed">
                          <strong>{bn ? 'বোর্ড পরীক্ষার টিপস:' : 'Board Exam Tip:'}</strong>{' '}
                          {t.boardTip}
                        </p>
                      </div>

                      {(() => {
                        const cacheKey = `${entry.id}:${lang}`;
                        const isOpen = openAiFormulaIds.has(entry.id);
                        const cachedText = aiExplainCache[cacheKey];
                        const isLoading = Boolean(aiExplainLoading[cacheKey]);
                        const errText = aiExplainError[cacheKey];
                        return (
                          <div className="space-y-2">
                            <button
                              type="button"
                              onClick={() => toggleFormulaIntuition(entry)}
                              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                                isOpen
                                  ? 'border-violet-500/60 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                                  : 'border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300'
                              }`}
                            >
                              {isLoading ? (
                                <Loader2 className="h-3 w-3 animate-spin text-violet-500" />
                              ) : (
                                <Sparkles className="h-3 w-3 text-violet-500" />
                              )}
                              <span>
                                {isOpen
                                  ? bn
                                    ? 'AI ব্যাখ্যা লুকান'
                                    : 'Hide AI Intuition'
                                  : cachedText
                                    ? bn
                                      ? 'AI সহজ ব্যাখ্যা ও উদাহরণ (ক্যাশড)'
                                      : 'AI Intuition & Example (Saved)'
                                    : bn
                                      ? 'AI সহজ ব্যাখ্যা ও উদাহরণ'
                                      : 'AI Intuition & Example'}
                              </span>
                            </button>

                            {isOpen && (
                              <div className="rounded-xl border border-violet-500/25 bg-white dark:bg-zinc-950 p-3 space-y-2">
                                {isLoading && !cachedText && (
                                  <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                                    <Loader2 className="h-3 w-3 animate-spin text-violet-500" />
                                    <span>
                                      {bn
                                        ? 'সহজ ব্যাখ্যা ও উদাহরণ তৈরি হচ্ছে...'
                                        : 'Preparing a calm HSC intuition & example...'}
                                    </span>
                                  </div>
                                )}
                                {errText && !cachedText && (
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-700 dark:text-amber-300">
                                    <span>{errText}</span>
                                    {!isOffline && (
                                      <button
                                        type="button"
                                        onClick={() => void fetchFormulaIntuition(entry, true)}
                                        className="font-semibold underline cursor-pointer"
                                      >
                                        {bn ? 'আবার চেষ্টা' : 'Retry'}
                                      </button>
                                    )}
                                  </div>
                                )}
                                {cachedText && (
                                  <SimpleFormattedText
                                    text={cachedText}
                                    interactiveSteps
                                    lang={lang}
                                  />
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <FormulaRevisionDrillModal
            open={showRevisionDrill}
            onClose={() => setShowRevisionDrill(false)}
            formulas={filteredFormulas}
            lang={lang}
          />

          {/* Physical & Mathematical Constants Table */}
          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="font-display text-sm font-bold">
                {bn
                  ? 'HSC-এর প্রয়োজনীয় পদার্থ ও গাণিতিক ধ্রুবকসমূহ'
                  : 'Essential HSC Physical & Mathematical Constants'}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100/70 dark:bg-zinc-900 text-zinc-500 uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-2.5">{bn ? 'প্রতীক' : 'Symbol'}</th>
                    <th className="px-4 py-2.5">{bn ? 'ধ্রুবক' : 'Constant'}</th>
                    <th className="px-4 py-2.5">{bn ? 'মান' : 'Value'}</th>
                    <th className="px-4 py-2.5">{bn ? 'SI একক' : 'SI Unit'}</th>
                    <th className="px-4 py-2.5">{bn ? 'ব্যবহার' : 'Used In'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {HSC_CONSTANTS.map((c) => {
                    const cb = translateConstantEntry(c, lang);
                    return (
                      <tr key={c.symbol} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/40">
                        <td className="px-4 py-2.5 font-mono font-bold text-violet-600 dark:text-violet-400">
                          {c.symbol}
                        </td>
                        <td className="px-4 py-2.5 font-medium">{cb.name}</td>
                        <td className="px-4 py-2.5 font-mono tabular-nums">{c.value}</td>
                        <td className="px-4 py-2.5 font-mono text-zinc-500">{c.unit}</td>
                        <td className="px-4 py-2.5 text-zinc-500 dark:text-zinc-400">
                          {cb.usage}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: INTERACTIVE HSC PHYSICS, CHEMISTRY & EQUATION CALCULATORS */}
      {activeTab === 'calculators' && (
        <div className="space-y-6">
          {/* Interactive Physics Formula Calculator (Full Width Feature Card) */}
          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-violet-500" />
                <div>
                  <h3 className="font-display text-sm font-bold">
                    {bn
                      ? 'পদার্থবিজ্ঞান সূত্র ক্যালকুলেটর (HSC কারিকুলাম)'
                      : 'Interactive Physics Formula Calculator (HSC Curriculum)'}
                  </h3>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {bn
                      ? 'ভর, ত্বরণ, বল, কাজ-শক্তি, গতিবিদ্যা, মহাকর্ষ ও ওহমের সূত্রের মান বসিয়ে তাৎক্ষণিক সমাধান দেখুন।'
                      : 'Input mass, acceleration, force, kinematics, gravitation, or Ohm’s Law variables for instant step-by-step calculation.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'newton' as PhysicsLawId, label: bn ? 'নিউটনের ২য় সূত্র (F=ma)' : "Newton's 2nd (F=ma)" },
                  { id: 'work' as PhysicsLawId, label: bn ? 'কাজ ও গতিশক্তি' : 'Work & Energy' },
                  { id: 'kinematics' as PhysicsLawId, label: bn ? 'সরলরৈখিক গতিবিদ্যা' : 'Kinematics' },
                  { id: 'gravitation' as PhysicsLawId, label: bn ? 'মহাকর্ষ ও g_h' : 'Gravitation & g_h' },
                  { id: 'ohms' as PhysicsLawId, label: bn ? 'ওহমের সূত্র ও ক্ষমতা' : "Ohm's Law & Power" },
                ].map((law) => (
                  <button
                    key={law.id}
                    type="button"
                    onClick={() => setPhysicsLaw(law.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      physicsLaw === law.id
                        ? 'bg-violet-600 text-white'
                        : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {law.label}
                  </button>
                ))}
              </div>
            </div>

            {physicsLaw === 'newton' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-zinc-500 font-medium">
                    {bn ? 'নির্ণয় করতে চাই:' : 'Solve for:'}
                  </span>
                  {(['F', 'm', 'a'] as SolveNewtonVar[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setNewtonSolveFor(v)}
                      className={`rounded-lg px-2.5 py-1 font-mono font-semibold transition-colors ${
                        newtonSolveFor === v
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {v === 'F'
                        ? bn
                          ? 'বল F (N)'
                          : 'Force F (N)'
                        : v === 'm'
                          ? bn
                            ? 'ভর m (kg)'
                            : 'Mass m (kg)'
                          : bn
                            ? 'ত্বরণ a (m/s²)'
                            : 'Accel a (m/s²)'}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'বল F (নিউটন N)' : 'Force F (N)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={newtonSolveFor === 'F'}
                      value={phyForce}
                      onChange={(e) => setPhyForce(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'ভর m (কেজি kg)' : 'Mass m (kg)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={newtonSolveFor === 'm'}
                      value={phyMass}
                      onChange={(e) => setPhyMass(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'ত্বরণ a (m/s²)' : 'Acceleration a (m/s²)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={newtonSolveFor === 'a'}
                      value={phyAccel}
                      onChange={(e) => setPhyAccel(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                </div>
              </div>
            )}

            {physicsLaw === 'work' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'বল F (N)' : 'Force F (N)'}</span>
                  <input
                    type="number"
                    value={workForce}
                    onChange={(e) => setWorkForce(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'সরণ s (m)' : 'Disp. s (m)'}</span>
                  <input
                    type="number"
                    value={workDist}
                    onChange={(e) => setWorkDist(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'কোণ θ (°)' : 'Angle θ (°)'}</span>
                  <input
                    type="number"
                    value={workTheta}
                    onChange={(e) => setWorkTheta(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'ভর m (kg)' : 'Mass m (kg)'}</span>
                  <input
                    type="number"
                    value={workMass}
                    onChange={(e) => setWorkMass(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'বেগ v (m/s)' : 'Speed v (m/s)'}</span>
                  <input
                    type="number"
                    value={workVel}
                    onChange={(e) => setWorkVel(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'সময় t (s)' : 'Time t (s)'}</span>
                  <input
                    type="number"
                    value={workTime}
                    onChange={(e) => setWorkTime(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
              </div>
            )}

            {physicsLaw === 'kinematics' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'আদিবেগ u (m/s)' : 'Initial Velocity u (m/s)'}</span>
                  <input
                    type="number"
                    value={kinU}
                    onChange={(e) => setKinU(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'ত্বরণ a (m/s²)' : 'Acceleration a (m/s²)'}</span>
                  <input
                    type="number"
                    value={kinA}
                    onChange={(e) => setKinA(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'সময় t (s)' : 'Time t (s)'}</span>
                  <input
                    type="number"
                    value={kinT}
                    onChange={(e) => setKinT(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
              </div>
            )}

            {physicsLaw === 'gravitation' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'ভর m₁ (kg)' : 'Mass m₁ (kg)'}</span>
                  <input
                    type="text"
                    value={gravM1}
                    onChange={(e) => setGravM1(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'ভর m₂ (kg)' : 'Mass m₂ (kg)'}</span>
                  <input
                    type="number"
                    value={gravM2}
                    onChange={(e) => setGravM2(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'দূরত্ব r (m)' : 'Distance r (m)'}</span>
                  <input
                    type="text"
                    value={gravR}
                    onChange={(e) => setGravR(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'উচ্চতা h (km)' : 'Altitude h (km)'}</span>
                  <input
                    type="number"
                    value={gravAltKm}
                    onChange={(e) => setGravAltKm(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
              </div>
            )}

            {physicsLaw === 'ohms' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-zinc-500 font-medium">
                    {bn ? 'নির্ণয় করতে চাই:' : 'Solve for:'}
                  </span>
                  {(['V', 'I', 'R'] as SolveOhmsVar[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setOhmsSolveFor(v)}
                      className={`rounded-lg px-2.5 py-1 font-mono font-semibold transition-colors ${
                        ohmsSolveFor === v
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {v === 'V'
                        ? bn
                          ? 'বিভব V (Volt)'
                          : 'Voltage V'
                        : v === 'I'
                          ? bn
                            ? 'প্রবাহ I (Amp)'
                            : 'Current I'
                          : bn
                            ? 'রোধ R (Ohm)'
                            : 'Resistance R'}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'বিভব পার্থক্য V (V)' : 'Voltage V (V)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={ohmsSolveFor === 'V'}
                      value={ohmsV}
                      onChange={(e) => setOhmsV(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'তড়িৎ প্রবাহ I (A)' : 'Current I (A)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={ohmsSolveFor === 'I'}
                      value={ohmsI}
                      onChange={(e) => setOhmsI(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'রোধ R (Ω)' : 'Resistance R (Ω)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={ohmsSolveFor === 'R'}
                      value={ohmsR}
                      onChange={(e) => setOhmsR(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                </div>
              </div>
            )}

            <div className="rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1.5 border border-zinc-800 tabular-nums">
              {'error' in physicsResult ? (
                <p className="text-rose-400">{physicsResult.error}</p>
              ) : (
                <>
                  <p className="text-emerald-400 font-bold text-sm">{physicsResult.headline}</p>
                  <p className="text-zinc-300">{physicsResult.step}</p>
                  <p className="text-zinc-400">{physicsResult.extra}</p>
                </>
              )}
            </div>
          </section>

          {/* Interactive Chemistry Molar Mass, Molarity & Titration/Dilution Lab */}
          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-emerald-500" />
                <div>
                  <h3 className="font-display text-sm font-bold">
                    {bn
                      ? 'রসায়ন মোলার ভর, মোলারিটি ও টাইট্রেশন ক্যালকুলেটর'
                      : 'Chemistry Molar Mass, Concentration & Titration Calculator'}
                  </h3>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {bn
                      ? 'যেকোনো মৌল যোগ করে যৌগের আণবিক ভর (M), মোলারিটি (S) এবং টাইট্রেশন/লঘুকরণ (aV₁S₁ = bV₂S₂) নির্ণয় করুন।'
                      : 'Select elements from the 118-element table to compute Molar Mass, Molarity S, and Titration/Dilution concentrations.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {PRESET_COMPOUNDS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setMoleculeParts(preset.parts)}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-semibold hover:border-emerald-500/60 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: Element Selector + Composition Breakdown + Molarity */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-end gap-2 text-xs">
                  <label className="flex-1 min-w-[180px] space-y-1">
                    <span className="text-zinc-500">
                      {bn ? 'মৌল নির্বাচন করুন (১–১১৮)' : 'Select Chemical Element (1–118)'}
                    </span>
                    <select
                      value={pickerZ}
                      onChange={(e) => setPickerZ(Number(e.target.value))}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
                    >
                      {PERIODIC_ELEMENTS.map((el) => (
                        <option key={el.z} value={el.z}>
                          {el.z}. {el.symbol} — {el.name} ({el.mass} g/mol)
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="w-20 space-y-1">
                    <span className="text-zinc-500">{bn ? 'পরমাণু' : 'Atoms'}</span>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={pickerCount}
                      onChange={(e) => setPickerCount(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={addAtomToMolecule}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 font-semibold text-white whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {bn ? 'যোগ করুন' : 'Add Element'}
                  </button>
                  {moleculeParts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setMoleculeParts([])}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-zinc-500 hover:text-rose-500"
                    >
                      {bn ? 'মুছুন' : 'Clear'}
                    </button>
                  )}
                </div>

                {moleculeSummary.detailed.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-center text-xs text-zinc-500">
                    {bn
                      ? 'উপর থেকে মৌল বা প্রিসেট যৌগ নির্বাচন করে মোলার ভর হিসাব শুরু করুন।'
                      : 'Add elements above or click a preset compound to calculate Molar Mass.'}
                  </div>
                ) : (
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
                    {moleculeSummary.detailed.map((item) => {
                      const pct =
                        moleculeSummary.molarMass > 0
                          ? (item.subtotal / moleculeSummary.molarMass) * 100
                          : 0;
                      return (
                        <div
                          key={item.z}
                          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono font-bold text-violet-600 dark:text-violet-400 w-7">
                              {item.el.symbol}
                            </span>
                            <span className="truncate text-zinc-700 dark:text-zinc-300">
                              {item.el.name} ({item.el.mass} u)
                            </span>
                          </div>
                          <div className="flex items-center gap-2 font-mono tabular-nums">
                            <button
                              type="button"
                              aria-label="Decrease atom count"
                              onClick={() =>
                                setMoleculeParts((prev) =>
                                  prev
                                    .map((p) => (p.z === item.z ? { ...p, count: p.count - 1 } : p))
                                    .filter((p) => p.count > 0)
                                )
                              }
                              className="h-6 w-6 rounded-md border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-bold">{item.count}</span>
                            <button
                              type="button"
                              aria-label="Increase atom count"
                              onClick={() =>
                                setMoleculeParts((prev) =>
                                  prev.map((p) =>
                                    p.z === item.z ? { ...p, count: Math.min(99, p.count + 1) } : p
                                  )
                                )
                              }
                              className="h-6 w-6 rounded-md border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900"
                            >
                              +
                            </button>
                            <span className="text-zinc-500 w-24 text-right">
                              {item.subtotal.toFixed(2)} ({pct.toFixed(1)}%)
                            </span>
                            <button
                              type="button"
                              aria-label={`Remove ${item.el.symbol}`}
                              onClick={() =>
                                setMoleculeParts((prev) => prev.filter((p) => p.z !== item.z))
                              }
                              className="text-zinc-400 hover:text-rose-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <label className="space-y-1">
                    <span className="text-zinc-500">
                      {bn ? 'দ্রবের ভর w (গ্রাম g)' : 'Solute Mass w (g)'}
                    </span>
                    <input
                      type="number"
                      step="any"
                      value={chemSampleMassG}
                      onChange={(e) => setChemSampleMassG(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">
                      {bn ? 'দ্রবণের আয়তন V (mL)' : 'Solution Volume V (mL)'}
                    </span>
                    <input
                      type="number"
                      step="any"
                      value={chemVolMl}
                      onChange={(e) => setChemVolMl(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
                    />
                  </label>
                </div>

                <div className="rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1 border border-zinc-800 tabular-nums">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-emerald-400 font-bold text-sm">
                      {moleculeSummary.formulaStr} · M = {moleculeSummary.molarMass.toFixed(3)} g/mol
                    </span>
                    <button
                      type="button"
                      disabled={moleculeSummary.molarity <= 0}
                      onClick={() => setTitS1(moleculeSummary.molarity.toFixed(4))}
                      className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 px-2.5 py-1 font-sans text-[11px] font-semibold text-white"
                    >
                      {bn ? 'S₁ হিসেবে ব্যবহার করুন' : 'Use S as S₁'}
                    </button>
                  </div>
                  <p className="text-cyan-300">
                    {bn ? 'মোলার ঘনমাত্রা S = 1000w / (MV) = ' : 'Molarity S = 1000w / (MV) = '}
                    <strong>{moleculeSummary.molarity.toFixed(4)} M</strong>
                  </p>
                  <p className="text-zinc-400">
                    {bn ? 'মোল সংখ্যা n = ' : 'Moles n = '}
                    {moleculeSummary.moles.toFixed(4)} mol · ppm ≈ {moleculeSummary.ppm.toFixed(1)} mg/L
                  </p>
                </div>
              </div>

              {/* Right: Titration & Dilution Calculator (a V1 S1 = b V2 S2) */}
              <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3">
                <div className="space-y-1">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                    {bn ? 'টাইট্রেশন ও লঘুকরণ (aV₁S₁ = bV₂S₂)' : 'Titration & Dilution (aV₁S₁ = bV₂S₂)'}
                  </h4>
                  <p className="text-[11px] text-zinc-500">
                    {bn
                      ? 'প্রশমন অনুপাত (a, b) এবং জানা মান বসিয়ে অজানা ঘনমাত্রা বা আয়তন বের করুন।'
                      : 'Enter stoichiometric ratio (a, b) and known quantities; pure dilution uses a = 1, b = 1.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 text-xs">
                  {(['S2', 'V2', 'S1', 'V1'] as SolveTitrationVar[]).map((target) => (
                    <button
                      key={target}
                      type="button"
                      onClick={() => setTitrationSolveFor(target)}
                      className={`rounded-lg px-2.5 py-1 font-mono font-semibold ${
                        titrationSolveFor === target
                          ? 'bg-violet-600 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {bn ? `নির্ণয়: ${target}` : `Solve ${target}`}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'সহগ a (বিকারক ১)' : 'Coeff a (Solution 1)'}</span>
                    <input
                      type="number"
                      step="any"
                      value={titA}
                      onChange={(e) => setTitA(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'সহগ b (বিকারক ২)' : 'Coeff b (Solution 2)'}</span>
                    <input
                      type="number"
                      step="any"
                      value={titB}
                      onChange={(e) => setTitB(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'মোলারিটি S₁ (M)' : 'Molarity S₁ (M)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={titrationSolveFor === 'S1'}
                      value={titS1}
                      onChange={(e) => setTitS1(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'আয়তন V₁ (mL)' : 'Volume V₁ (mL)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={titrationSolveFor === 'V1'}
                      value={titV1}
                      onChange={(e) => setTitV1(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'মোলারিটি S₂ (M)' : 'Molarity S₂ (M)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={titrationSolveFor === 'S2'}
                      value={titS2}
                      onChange={(e) => setTitS2(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'আয়তন V₂ (mL)' : 'Volume V₂ (mL)'}</span>
                    <input
                      type="number"
                      step="any"
                      disabled={titrationSolveFor === 'V2'}
                      value={titV2}
                      onChange={(e) => setTitV2(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
                    />
                  </label>
                </div>

                <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3.5 font-mono text-xs space-y-1 border border-zinc-800 tabular-nums">
                  {'error' in titrationResult ? (
                    <p className="text-rose-400">{titrationResult.error}</p>
                  ) : (
                    <>
                      <p className="text-emerald-400 font-bold text-sm">{titrationResult.headline}</p>
                      <p className="text-zinc-300 break-all">{titrationResult.step}</p>
                      <p className="text-zinc-400">{titrationResult.extra}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Existing Math, Projectile, Gas & Commerce Calculators Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Quadratic Solver */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
              <h3 className="font-display text-sm font-bold">
                {bn
                  ? 'উচ্চতর গণিত: দ্বিঘাত সমীকরণ সমাধান (ax² + bx + c = 0)'
                  : 'Higher Math: Quadratic Solver (ax² + bx + c = 0)'}
              </h3>
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <label className="space-y-1">
                  <span className="text-zinc-500">a</span>
                  <input
                    type="number"
                    value={quadA}
                    onChange={(e) => setQuadA(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">b</span>
                  <input
                    type="number"
                    value={quadB}
                    onChange={(e) => setQuadB(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">c</span>
                  <input
                    type="number"
                    value={quadC}
                    onChange={(e) => setQuadC(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1.5 border border-zinc-800 tabular-nums">
                {quadSolution.valid ? (
                  <>
                    <p className="text-emerald-400 font-bold text-sm">{quadSolution.rootsText}</p>
                    <p className="text-zinc-400">
                      {bn ? 'মুলের প্রকৃতি:' : 'Nature:'} {quadSolution.nature} ·{' '}
                      {bn ? 'নিশ্চায়ক' : 'Discriminant'} Δ = {quadSolution.disc}
                    </p>
                    <p className="text-zinc-400">
                      {bn ? 'শীর্ষ:' : 'Vertex:'} {quadSolution.vertex} · α+β = {quadSolution.sumRoots} · αβ ={' '}
                      {quadSolution.prodRoots}
                    </p>
                  </>
                ) : (
                  <p className="text-rose-400">{quadSolution.message}</p>
                )}
              </div>
            </div>

            {/* 2x2 Linear System & Cramer's Rule */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
              <h3 className="font-display text-sm font-bold">
                {bn
                  ? 'ম্যাট্রিক্স ও ক্রেমারের নিয়ম (a₁x + b₁y = c₁, a₂x + b₂y = c₂)'
                  : "Matrix & Cramer's Rule (a₁x + b₁y = c₁, a₂x + b₂y = c₂)"}
              </h3>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <input
                  type="number"
                  aria-label="a1"
                  value={sysA1}
                  onChange={(e) => setSysA1(e.target.value)}
                  placeholder="a1"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
                <input
                  type="number"
                  aria-label="b1"
                  value={sysB1}
                  onChange={(e) => setSysB1(e.target.value)}
                  placeholder="b1"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
                <input
                  type="number"
                  aria-label="c1"
                  value={sysC1}
                  onChange={(e) => setSysC1(e.target.value)}
                  placeholder="c1"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
                <input
                  type="number"
                  aria-label="a2"
                  value={sysA2}
                  onChange={(e) => setSysA2(e.target.value)}
                  placeholder="a2"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
                <input
                  type="number"
                  aria-label="b2"
                  value={sysB2}
                  onChange={(e) => setSysB2(e.target.value)}
                  placeholder="b2"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
                <input
                  type="number"
                  aria-label="c2"
                  value={sysC2}
                  onChange={(e) => setSysC2(e.target.value)}
                  placeholder="c2"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1.5 border border-zinc-800 tabular-nums">
                <p className="text-violet-400 font-bold text-sm">
                  {'x' in linearSolution
                    ? `x = ${linearSolution.x},   y = ${linearSolution.y}`
                    : linearSolution.status}
                </p>
                {'D' in linearSolution && (
                  <p className="text-zinc-400">
                    D = {linearSolution.D} · Dx = {linearSolution.Dx} · Dy = {linearSolution.Dy}
                  </p>
                )}
              </div>
            </div>

            {/* Projectile Motion Interactive Simulator */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
              <h3 className="font-display text-sm font-bold">
                {bn ? 'পদার্থবিজ্ঞান প্রাসের গতি ল্যাব' : 'Physics Projectile Motion Lab (প্রাসের গতি)'}
              </h3>
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'বেগ v₀ (m/s)' : 'v₀ (m/s)'}</span>
                  <input
                    type="number"
                    value={projV0}
                    onChange={(e) => setProjV0(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">{bn ? 'কোণ θ (°)' : 'Angle θ (°)'}</span>
                  <input
                    type="number"
                    min={1}
                    max={89}
                    value={projAngle}
                    onChange={(e) => setProjAngle(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-zinc-500">g (m/s²)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={projG}
                    onChange={(e) => setProjG(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
                <div className="rounded-xl bg-zinc-950 p-3 border border-zinc-800">
                  <span className="block text-[10px] text-zinc-400">
                    {bn ? 'বিচরণকাল T' : 'Time of Flight T'}
                  </span>
                  <strong className="text-cyan-400 text-sm">{projectileSolution.T} s</strong>
                </div>
                <div className="rounded-xl bg-zinc-950 p-3 border border-zinc-800">
                  <span className="block text-[10px] text-zinc-400">
                    {bn ? 'সর্বাধিক উচ্চতা H' : 'Max Height H'}
                  </span>
                  <strong className="text-amber-400 text-sm">{projectileSolution.H} m</strong>
                </div>
                <div className="rounded-xl bg-zinc-950 p-3 border border-zinc-800">
                  <span className="block text-[10px] text-zinc-400">
                    {bn ? 'অনুভূমিক পাল্লা R' : 'Range R'}
                  </span>
                  <strong className="text-emerald-400 text-sm">{projectileSolution.R} m</strong>
                </div>
              </div>
              <p className="text-[11px] font-mono text-zinc-500 tabular-nums">
                {bn ? 'আদি উপাংশ:' : 'Initial components:'} v_x = {projectileSolution.vx} m/s · v_y0 ={' '}
                {projectileSolution.vy0} m/s
              </p>
            </div>

            {/* Chemistry Ideal Gas & Commerce Break-Even Quick Lab */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-5">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold">
                  {bn ? 'রসায়ন: আদর্শ গ্যাস চাপ (PV = nRT)' : 'Chemistry: Ideal Gas Pressure (PV = nRT)'}
                </h3>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'মোল (n)' : 'Moles (n)'}</span>
                    <input
                      type="number"
                      value={gasN}
                      onChange={(e) => setGasN(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'তাপমাত্রা (K)' : 'Temp (K)'}</span>
                    <input
                      type="number"
                      value={gasT}
                      onChange={(e) => setGasT(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'আয়তন (L)' : 'Volume (L)'}</span>
                    <input
                      type="number"
                      value={gasV}
                      onChange={(e) => setGasV(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
                <p className="rounded-xl bg-zinc-950 text-cyan-300 font-mono text-xs px-3.5 py-2.5 border border-zinc-800 tabular-nums">
                  {bn ? 'চাপ P = ' : 'Pressure P = '}
                  {(
                    ((Number.parseFloat(gasN) || 0) * 0.0821 * (Number.parseFloat(gasT) || 0)) /
                    Math.max(0.0001, Number.parseFloat(gasV) || 1)
                  ).toFixed(4)}{' '}
                  atm
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                <h3 className="font-display text-sm font-bold">
                  {bn ? 'ব্যবসায় শিক্ষা: সমচ্ছেদ বিন্দু (BEP)' : 'Commerce: Break-Even Point (BEP)'}
                </h3>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'স্থির ব্যয়' : 'Fixed Cost'}</span>
                    <input
                      type="number"
                      value={bepFixed}
                      onChange={(e) => setBepFixed(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'বিক্রয়মূল্য' : 'Price / Unit'}</span>
                    <input
                      type="number"
                      value={bepPrice}
                      onChange={(e) => setBepPrice(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-zinc-500">{bn ? 'পরিবর্তনশীল ব্যয়' : 'Variable Cost'}</span>
                    <input
                      type="number"
                      value={bepVarCost}
                      onChange={(e) => setBepVarCost(e.target.value)}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
                {(() => {
                  const fc = Number.parseFloat(bepFixed) || 0;
                  const sp = Number.parseFloat(bepPrice) || 0;
                  const vc = Number.parseFloat(bepVarCost) || 0;
                  const cm = sp - vc;
                  if (cm <= 0) {
                    return (
                      <p className="rounded-xl bg-zinc-950 text-rose-400 font-mono text-xs px-3.5 py-2.5 border border-zinc-800">
                        {bn
                          ? 'এককপ্রতি বিক্রয়মূল্য অবশ্যই পরিবর্তনশীল ব্যয়ের চেয়ে বেশি হতে হবে।'
                          : 'Price must exceed Variable Cost per unit.'}
                      </p>
                    );
                  }
                  const units = Math.ceil(fc / cm);
                  const sales = units * sp;
                  return (
                    <p className="rounded-xl bg-zinc-950 text-emerald-300 font-mono text-xs px-3.5 py-2.5 border border-zinc-800 tabular-nums">
                      BEP = {units.toLocaleString()} {bn ? 'একক' : 'units'} ({sales.toLocaleString()} BDT) · CM ={' '}
                      {cm} BDT/{bn ? 'একক' : 'unit'}
                    </p>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NCTB HSC BOARD SYLLABUS TRACKER */}
      {activeTab === 'syllabus' && (
        <div className="space-y-5">
          {(() => {
            const visibleChapters = HSC_SYLLABUS_CHAPTERS.filter(
              (ch) => syllabusStream === 'All' || ch.stream === syllabusStream
            );
            const doneCount = visibleChapters.filter((ch) => completedChapters.has(ch.id)).length;
            const pct =
              visibleChapters.length > 0
                ? Math.round((doneCount / visibleChapters.length) * 100)
                : 0;
            return (
              <>
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-wrap items-center justify-between gap-4 bg-zinc-50/70 dark:bg-zinc-900/40">
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold">
                      {bn ? 'NCTB HSC অধ্যায় প্রস্তুতি ট্র্যাকার' : 'NCTB HSC Chapter Readiness Tracker'}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {bn
                        ? 'সম্পন্ন অধ্যায়ে টিক চিহ্ন দিন এবং সরাসরি ক্লাউড SQL-এ ৩০ মিনিটের রিভিশন সেশন লগ করুন।'
                        : 'Check off mastered chapters to measure board prep and log 30-minute study sessions directly to Cloud SQL.'}
                    </p>
                  </div>
                  <div className="min-w-[200px] space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                      <span className="text-zinc-500">{bn ? 'সম্পন্ন' : 'Completed'}</span>
                      <strong className="text-emerald-600 dark:text-emerald-400">
                        {doneCount}/{visibleChapters.length} ({pct}%)
                      </strong>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <div
                        className="h-full bg-emerald-500 transition-transform duration-200 origin-left"
                        style={{ transform: `scaleX(${pct / 100})` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {STREAM_FILTERS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSyllabusStream(s)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          syllabusStream === s
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {translateStreamLabel(s, lang)}
                      </button>
                    ))}
                  </div>
                  {syllabusLogMsg && (
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {syllabusLogMsg}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {visibleChapters.map((ch) => {
                    const checked = completedChapters.has(ch.id);
                    const chT = translateSyllabusChapter(ch, lang);
                    return (
                      <div
                        key={ch.id}
                        className={`rounded-2xl border p-4 flex items-center justify-between gap-3 transition-colors ${
                          checked
                            ? 'border-emerald-500/40 bg-emerald-500/5'
                            : 'border-zinc-200 dark:border-zinc-800'
                        }`}
                      >
                        <label className="flex items-start gap-3 cursor-pointer min-w-0 flex-1">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSyllabusChapter(ch.id)}
                            className="mt-1 h-4 w-4 rounded accent-emerald-600 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-violet-600 dark:text-violet-400">
                              {chT.subject} · {chT.weightage}
                            </p>
                            <p
                              className={`text-xs font-semibold ${
                                checked ? 'line-through opacity-70' : 'text-zinc-900 dark:text-zinc-100'
                              }`}
                            >
                              {chT.chapter}
                            </p>
                            {chT.explanation && (
                              <p className="mt-1 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {chT.explanation}
                              </p>
                            )}
                          </div>
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            void logSyllabusRevision(chT.subject, chT.chapter)
                          }
                          className="shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap"
                        >
                          {bn ? '+৩০মি লগ' : '+30m Log'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* TAB 4: FULL 118 ELEMENT PERIODIC TABLE */}
      {activeTab === 'periodic' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={elementQuery}
                onChange={(e) => setElementQuery(e.target.value)}
                placeholder={
                  bn
                    ? 'মৌলের নাম, প্রতীক (Fe) বা সংখ্যা বলুন বা লিখুন...'
                    : 'Search or speak element name, symbol (Fe), or Z...'
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-20 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {elementQuery && (
                  <button
                    type="button"
                    onClick={() => setElementQuery('')}
                    aria-label={bn ? 'মুছুন' : 'Clear'}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <VoiceSearchButton
                  appLang={lang}
                  onTranscript={(txt) => setElementQuery(txt)}
                />
              </div>
            </div>

            {/* Selected Element Inspector */}
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-violet-500/40 bg-violet-500/10 px-4 py-2.5">
              <div className="h-11 w-11 rounded-xl bg-violet-600 text-white flex flex-col items-center justify-center font-mono">
                <span className="text-[10px] leading-none">{selectedElement.z}</span>
                <span className="text-base font-bold leading-tight">{selectedElement.symbol}</span>
              </div>
              <div className="text-xs">
                <p className="font-display font-bold text-sm">
                  {selectedElement.name} ({selectedElement.symbol})
                </p>
                <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300 tabular-nums">
                  {bn
                    ? `ভর: ${selectedElement.mass} u · গ্রুপ ${selectedElement.group} · বিন্যাস: ${selectedElement.config}`
                    : `Mass: ${selectedElement.mass} u · Group ${selectedElement.group} · Config: ${selectedElement.config}`}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            {elementQuery.trim() ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {filteredElements.map((el) => (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    className={`rounded-xl border p-2.5 text-left transition-transform hover:scale-[1.02] ${
                      CATEGORY_COLORS[el.category]
                    } ${selectedElement.z === el.z ? 'ring-2 ring-violet-500' : ''}`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono tabular-nums">
                      <span>{el.z}</span>
                      <span>{el.mass}</span>
                    </div>
                    <p className="font-display text-base font-bold mt-0.5">{el.symbol}</p>
                    <p className="text-[11px] truncate">{el.name}</p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="min-w-[820px] grid grid-cols-18 gap-1">
                {PERIODIC_ELEMENTS.map((el) => (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    style={{ gridColumnStart: el.group, gridRowStart: el.period }}
                    className={`rounded-lg border p-1 text-left transition-transform hover:scale-105 ${
                      CATEGORY_COLORS[el.category]
                    } ${selectedElement.z === el.z ? 'ring-2 ring-violet-500' : ''}`}
                  >
                    <span className="block text-[9px] font-mono leading-none opacity-80">{el.z}</span>
                    <span className="block font-display text-xs font-bold leading-tight">{el.symbol}</span>
                    <span className="block text-[8px] truncate opacity-80">{el.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: BD HSC GPA 5.00 & ADMISSION MERIT PREDICTOR */}
      {activeTab === 'gpa' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-base font-bold">
                {bn ? 'বাংলাদেশ HSC অফিশিয়াল GPA ক্যালকুলেটর' : 'Bangladesh HSC Official GPA Calculator'}
              </h3>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {bn
                ? 'NCTB-এর ৪র্থ বিষয়ের বোনাস নিয়ম অনুসরণ করে: ৪র্থ বিষয়ে ২.০০-এর অতিরিক্ত পয়েন্ট মূল GPA-তে যুক্ত হয় (সর্বোচ্চ ৫.০০)।'
                : 'Follows NCTB 4th-subject bonus rule: excess points above GP 2.00 in your 4th (optional) subject boost your total GPA (max 5.00).'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                {
                  label: bn ? 'বাংলা (১ম ও ২য় গড়)' : 'Bangla (1st & 2nd Avg)',
                  val: compBangla,
                  set: setCompBangla,
                },
                {
                  label: bn ? 'ইংরেজি (১ম ও ২য় গড়)' : 'English (1st & 2nd Avg)',
                  val: compEnglish,
                  set: setCompEnglish,
                },
                {
                  label: bn ? 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)' : 'ICT (Compulsory)',
                  val: compIct,
                  set: setCompIct,
                },
                {
                  label: bn
                    ? 'বিভাগীয় বিষয় ১ (পদার্থ / হিসাববিজ্ঞান / ইতিহাস)'
                    : 'Group Subject 1 (e.g. Physics / Acc / Hist)',
                  val: grpSub1,
                  set: setGrpSub1,
                },
                {
                  label: bn
                    ? 'বিভাগীয় বিষয় ২ (রসায়ন / ফিন্যান্স / অর্থনীতি)'
                    : 'Group Subject 2 (e.g. Chemistry / Fin / Econ)',
                  val: grpSub2,
                  set: setGrpSub2,
                },
                {
                  label: bn
                    ? 'বিভাগীয় বিষয় ৩ (উচ্চতর গণিত / জীববিজ্ঞান / ব্যবস্থাপনা)'
                    : 'Group Subject 3 (e.g. Math / Bio / Mgmt)',
                  val: grpSub3,
                  set: setGrpSub3,
                },
                {
                  label: bn ? '৪র্থ / ঐচ্ছিক বিষয়' : '4th / Optional Subject',
                  val: fourthSub,
                  set: setFourthSub,
                },
              ].map((row) => (
                <label key={row.label} className="space-y-1 block">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">{row.label}</span>
                  <select
                    value={row.val}
                    onChange={(e) => row.set(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
                  >
                    {gradeOptions.map((gp) => (
                      <option key={gp.label} value={gp.gp}>
                        {gp.label}
                      </option>
                    ))}
                  </select>
                </label>
              ))}

              <label className="space-y-1 block">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  {bn ? 'আপনার SSC GPA (ভর্তি স্কোরের জন্য)' : 'Your SSC GPA (for Admission Estimate)'}
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  max="5"
                  value={sscGpa}
                  onChange={(e) => setSscGpa(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono tabular-nums"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-4">
            <div className="text-center py-4 rounded-2xl bg-zinc-950 text-white border border-zinc-800">
              <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                {bn ? 'সম্ভাব্য HSC GPA' : 'Projected HSC GPA'}
              </p>
              <p className="font-mono text-4xl font-extrabold text-violet-400 mt-1 tabular-nums">
                {gpaResult.hasFail ? '0.00 (F)' : gpaResult.gpa}
              </p>
              <p className="text-xs text-emerald-400 mt-1 font-medium">
                {gpaResult.hasFail
                  ? bn
                    ? 'এক বা একাধিক আবশ্যিক/বিভাগীয় বিষয়ে অকৃতকার্য'
                    : 'Failed in one or more compulsory/group subjects'
                  : gpaResult.golden
                    ? bn
                      ? 'গোল্ডেন A+ (সকল মূল ও বিভাগীয় বিষয়ে ৫.০০)'
                      : 'Golden A+ (5.00 in every compulsory & group subject)'
                    : bn
                      ? `৪র্থ বিষয় বোনাস যুক্ত হয়েছে: +${gpaResult.fourthBonus} পয়েন্ট`
                      : `4th Subject Bonus Added: +${gpaResult.fourthBonus} pts`}
              </p>
            </div>

            <div className="space-y-2 text-xs tabular-nums">
              <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5">
                <span className="text-zinc-500">
                  {bn
                    ? 'মেডিকেল GPA স্কোর (SSC×১৫ + HSC×২৫ / ২০০)'
                    : 'Medical GPA Score (SSC×15 + HSC×25 / 200)'}
                </span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {gpaResult.medicalMerit} / 200
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5">
                <span className="text-zinc-500">
                  {bn ? 'ঢাবি (DU) GPA স্কোর (SSC×১০ + HSC×১৫)' : 'DU Written + MCQ GPA Weight (SSC×10 + HSC×15)'}
                </span>
                <span className="font-mono font-bold text-violet-600 dark:text-violet-400">
                  {gpaResult.duMerit} / 125
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed pt-1">
                {bn
                  ? 'দ্রষ্টব্য: BUET, CKRUET, ঢাবি ক/খ/গ, GST এবং মেডিকেলের আবেদনের ন্যূনতম যোগ্যতা প্রতিবছর ভর্তি সার্কুলার অনুযায়ী নির্ধারিত হয়।'
                  : 'Note: University eligibility thresholds (BUET, CKRUET, DU Ka/Kha/Ga, GST, Medical) are set annually by admission circulars; keep SSC + HSC total ≥ 8.0–9.0 with strong Physics/Chemistry/Math/Biology/English GP.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ICT LOGIC & CONVERTERS */}
      {activeTab === 'converters' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ICT Number System Converter */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <h3 className="font-display text-sm font-bold">
              {bn ? 'ICT অধ্যায় ৩: সংখ্যা পদ্ধতি ও ২-এর পরিপূরক' : "ICT Ch 3: Number System & 2's Complement"}
            </h3>
            <label className="block space-y-1 text-xs">
              <span className="text-zinc-500">
                {bn ? 'দশমিক পূর্ণসংখ্যা লিখুন (ঋণাত্মক সংখ্যাও সমর্থিত)' : 'Enter Decimal Integer (supports negative values)'}
              </span>
              <input
                type="number"
                value={decInput}
                onChange={(e) => setDecInput(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-sm tabular-nums"
              />
            </label>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">
                  {bn ? 'বাইনারি (ভিত্তি ২)' : 'Binary (Base 2)'}
                </span>
                <span className="break-all font-bold text-cyan-300">
                  {parsedDec === null ? '—' : (parsedDec < 0 ? '-' : '') + Math.abs(parsedDec).toString(2)}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">
                  {bn ? 'অক্টাল (ভিত্তি ৮)' : 'Octal (Base 8)'}
                </span>
                <span className="font-bold text-amber-300">
                  {parsedDec === null ? '—' : (parsedDec < 0 ? '-' : '') + Math.abs(parsedDec).toString(8)}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">
                  {bn ? 'হেক্সাডেসিমেল (ভিত্তি ১৬)' : 'Hexadecimal (Base 16)'}
                </span>
                <span className="font-bold text-violet-300">
                  {parsedDec === null
                    ? '—'
                    : (parsedDec < 0 ? '-' : '') + Math.abs(parsedDec).toString(16).toUpperCase()}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">
                  {bn ? '৮-বিট ২-এর পরিপূরক' : "8-Bit 2's Complement"}
                </span>
                <span className="font-bold text-emerald-300">{twosComplement8Bit}</span>
              </div>
            </div>

            {/* Interactive Logic Gate Simulator */}
            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                  {bn ? 'ডিজিটাল লজিক গেট সিমুলেটর' : 'Digital Logic Gate Simulator'}
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGateA((v) => !v)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                      gateA
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    A = {gateA ? 1 : 0}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGateB((v) => !v)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                      gateB
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    B = {gateB ? 1 : 0}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono text-xs tabular-nums">
                {[
                  { name: 'AND', val: gateA && gateB },
                  { name: 'OR', val: gateA || gateB },
                  { name: 'NAND', val: !(gateA && gateB) },
                  { name: 'NOR', val: !(gateA || gateB) },
                  { name: 'XOR', val: gateA !== gateB },
                  { name: 'XNOR', val: gateA === gateB },
                ].map((g) => (
                  <div
                    key={g.name}
                    className={`rounded-xl border p-2 ${
                      g.val
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-500'
                    }`}
                  >
                    <span className="block text-[10px]">{g.name}</span>
                    <span className="text-sm font-bold">{g.val ? 1 : 0}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scientific Unit Converter */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <h3 className="font-display text-sm font-bold">
              {bn ? 'বৈজ্ঞানিক SI একক ও তাপমাত্রা কনভার্টার' : 'Scientific SI Unit & Temperature Converter'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(UNIT_CONVERSIONS) as UnitDimension[]).map((dim) => (
                <button
                  key={dim}
                  type="button"
                  onClick={() => {
                    const keys = Object.keys(UNIT_CONVERSIONS[dim].units);
                    setUnitDim(dim);
                    setUnitFrom(keys[0]);
                    setUnitTo(keys[1] || keys[0]);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    unitDim === dim
                      ? 'bg-violet-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {bn ? UNIT_CONVERSIONS[dim].labelBn : UNIT_CONVERSIONS[dim].labelEn}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <label className="space-y-1">
                <span className="text-zinc-500">{bn ? 'মান' : 'Value'}</span>
                <input
                  type="number"
                  value={unitAmount}
                  onChange={(e) => setUnitAmount(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-zinc-500">{bn ? 'হতে' : 'From'}</span>
                <select
                  value={unitFrom}
                  onChange={(e) => setUnitFrom(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
                >
                  {Object.entries(UNIT_CONVERSIONS[unitDim].units).map(([k, u]) => (
                    <option key={k} value={k}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-zinc-500">{bn ? 'থেকে / এককে' : 'To'}</span>
                <select
                  value={unitTo}
                  onChange={(e) => setUnitTo(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
                >
                  {Object.entries(UNIT_CONVERSIONS[unitDim].units).map(([k, u]) => (
                    <option key={k} value={k}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-xl bg-zinc-950 text-white p-3.5 font-mono text-sm border border-zinc-800 tabular-nums">
              {unitAmount || '0'} {unitFrom} = <strong className="text-violet-400">{unitConvertedValue}</strong>{' '}
              {unitTo}
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
              <label className="flex items-center justify-between gap-3">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                  {bn ? 'তাপমাত্রা (°C)' : 'Temperature (°C)'}
                </span>
                <input
                  type="number"
                  value={tempC}
                  onChange={(e) => setTempC(e.target.value)}
                  className="w-32 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
                />
              </label>
              <div className="flex items-center justify-between font-mono text-zinc-500 tabular-nums">
                <span>
                  {bn ? 'কেলভিন:' : 'Kelvin:'} {((Number.parseFloat(tempC) || 0) + 273.15).toFixed(2)} K
                </span>
                <span>
                  {bn ? 'ফারেনহাইট:' : 'Fahrenheit:'}{' '}
                  {(((Number.parseFloat(tempC) || 0) * 9) / 5 + 32).toFixed(2)} °F
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: TIMED HSC MCQ MOCK TEST + CLOUD SQL HISTORY */}
      {activeTab === 'mock' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2.5 flex-wrap">
                <select
                  value={mockSubject}
                  onChange={(e) => setMockSubject(e.target.value)}
                  disabled={mockRunning}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium"
                >
                  {mockSubjectsList.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj === 'All'
                        ? bn
                          ? 'সকল HSC বিষয় (মিশ্র)'
                          : 'All HSC Subjects (Mixed)'
                        : bn
                          ? mockSubjectBnMap.get(subj) || subj
                          : subj}
                    </option>
                  ))}
                </select>
                <select
                  value={mockCount}
                  onChange={(e) => setMockCount(Number(e.target.value) === 15 ? 15 : 10)}
                  disabled={mockRunning}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium font-mono"
                >
                  <option value={10}>{bn ? '১০টি MCQ' : '10 MCQs'}</option>
                  <option value={15}>{bn ? '১৫টি MCQ' : '15 MCQs'}</option>
                </select>
                <button
                  type="button"
                  onClick={startMockTest}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
                >
                  {mockQuestions.length > 0 ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {mockQuestions.length > 0
                    ? bn
                      ? 'নতুন মক সেট'
                      : 'New Mock Set'
                    : bn
                      ? 'টাইমড মক শুরু করুন'
                      : 'Start Timed Mock'}
                </button>
              </div>

              {mockQuestions.length > 0 && (
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                  <span className={mockSecondsLeft <= 30 && mockRunning ? 'text-rose-500 font-bold' : 'text-zinc-500'}>
                    {bn ? 'সময়:' : 'Time:'} {Math.floor(mockSecondsLeft / 60)}:
                    {String(mockSecondsLeft % 60).padStart(2, '0')}
                  </span>
                  {mockRunning && (
                    <button
                      type="button"
                      onClick={() => void finishMockTest()}
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 font-sans font-semibold text-white"
                    >
                      {bn ? 'উত্তর জমা দিন' : 'Submit Answers'}
                    </button>
                  )}
                </div>
              )}
            </div>

            {mockQuestions.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2">
                <Timer className="h-8 w-8 mx-auto text-violet-500" />
                <p className="font-display text-sm font-bold">
                  {bn ? 'HSC বোর্ড MCQ অনুশীলনের জন্য প্রস্তুত' : 'Ready for HSC Board MCQ Practice'}
                </p>
                <p className="text-xs text-zinc-500 max-w-md mx-auto">
                  {bn
                    ? 'উপরে বিষয় নির্বাচন করে টাইমড মক টেস্ট শুরু করুন। আপনার স্কোর ও নির্ভুলতা স্থায়ীভাবে ক্লাউড SQL-এ সংরক্ষিত হবে।'
                    : 'Choose a subject above and start a timed mock test. Your score and accuracy are permanently saved to Cloud SQL PostgreSQL analytics.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {mockSubmitted && (
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                        {bn ? 'ফলাফল:' : 'Result:'}{' '}
                        {mockQuestions.reduce(
                          (acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0),
                          0
                        )}{' '}
                        / {mockQuestions.length} {bn ? 'সঠিক' : 'Correct'} (
                        {Math.round(
                          (mockQuestions.reduce(
                            (acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0),
                            0
                          ) /
                            mockQuestions.length) *
                            100
                        )}
                        %)
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300">
                        {savingExam
                          ? bn
                            ? 'ক্লাউড SQL-এ ফলাফল সংরক্ষণ করা হচ্ছে...'
                            : 'Saving attempt to Cloud SQL...'
                          : sqlConfigured
                            ? bn
                              ? 'ফলাফল আপনার ক্লাউড SQL পরীক্ষার ইতিহাসে সংরক্ষিত হয়েছে।'
                              : 'Attempt synced to your Cloud SQL Exam History.'
                            : bn
                              ? 'লোকাল প্রিভিউ সম্পন্ন।'
                              : 'Local preview completed.'}
                      </p>
                    </div>
                  </div>
                )}

                {mockQuestions.map((q, idx) => {
                  const chosen = mockAnswers[q.id];
                  const qb = translateMcqQuestion(q, lang);
                  const options = qb.options;
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold leading-relaxed">
                          <span className="font-mono text-violet-600 dark:text-violet-400 mr-1.5">
                            {bn ? `প্রশ্ন ${idx + 1}.` : `Q${idx + 1}.`}
                          </span>
                          {qb.question}
                        </p>
                        <span className="shrink-0 text-[10px] font-mono text-zinc-500">
                          {qb.subject}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrect = q.correctIndex === optIdx;
                          let cls =
                            'border-zinc-200 dark:border-zinc-800 hover:border-violet-500/60 text-zinc-700 dark:text-zinc-300';
                          if (mockSubmitted) {
                            if (isCorrect) {
                              cls =
                                'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold';
                            } else if (isSelected) {
                              cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                            }
                          } else if (isSelected) {
                            cls = 'border-violet-600 bg-violet-600 text-white font-semibold';
                          }
                          return (
                            <button
                              key={`${q.id}-${optIdx}`}
                              type="button"
                              disabled={mockSubmitted}
                              onClick={() =>
                                setMockAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${cls}`}
                            >
                              <span>{opt}</span>
                              {mockSubmitted && isCorrect && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                              {mockSubmitted && isSelected && !isCorrect && (
                                <XCircle className="h-3.5 w-3.5 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {mockSubmitted && (
                        <div className="space-y-2">
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-xl p-2.5">
                            <strong>{bn ? 'ব্যাখ্যা:' : 'Explanation:'}</strong>{' '}
                            {qb.explanation}
                          </p>
                          {chosen !== q.correctIndex && (() => {
                            const links = findRelatedFormulas({
                              subject: q.subject,
                              question: `${q.question} ${qb.question}`,
                              explanation: `${q.explanation} ${qb.explanation}`,
                              limit: 2,
                            });
                            if (links.length === 0) return null;
                            return (
                              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                <span className="text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                                  {bn ? 'সংশ্লিষ্ট সূত্র দেখুন:' : 'Review Formula:'}
                                </span>
                                {links.map((f) => (
                                  <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => {
                                      setActiveTab('formulas');
                                      setStreamFilter('All');
                                      setSubjectFilter('All');
                                      setSavedOnly(false);
                                      setSemanticMatches(null);
                                      setQueryText(f.title);
                                    }}
                                    className="inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 transition-colors cursor-pointer"
                                  >
                                    <Atom className="h-3 w-3 shrink-0" />
                                    <span className="truncate max-w-[200px]">
                                      {bn && f.banglaTitle ? f.banglaTitle : f.title}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            );
                          })()}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Cloud SQL Mock Exam History */}
          <aside className="lg:col-span-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">
                {bn ? 'ক্লাউড SQL পরীক্ষার ইতিহাস' : 'Cloud SQL Exam History'}
              </h3>
            </div>
            {examHistory.length === 0 ? (
              <p className="p-6 text-center text-xs text-zinc-500">
                {bn
                  ? 'আপনার পরীক্ষার নির্ভুলতা দেখতে একটি মক টেস্ট সম্পন্ন করুন।'
                  : 'Complete a mock test to track your HSC exam accuracy here.'}
              </p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-96 overflow-y-auto">
                {examHistory.map((attempt) => (
                  <div key={attempt.id} className="px-4 py-3 flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{attempt.subject}</p>
                      <p className="text-[11px] text-zinc-500 font-mono tabular-nums">
                        {attempt.correctCount}/{attempt.totalQuestions} · {attempt.durationSec}s
                      </p>
                    </div>
                    <span
                      className={`font-mono font-bold px-2 py-0.5 rounded-lg tabular-nums ${
                        attempt.scorePercent >= 80
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-violet-500/15 text-violet-600 dark:text-violet-400'
                      }`}
                    >
                      {attempt.scorePercent}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
