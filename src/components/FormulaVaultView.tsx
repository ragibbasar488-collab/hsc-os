import {
  Atom,
  Bookmark,
  BookmarkCheck,
  Calculator,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Play,
  RotateCcw,
  Search,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HSC_CONSTANTS,
  HSC_FORMULAS,
  HSC_MCQ_BANK,
  PERIODIC_ELEMENTS,
  type HscMcqQuestion,
  type HscStreamFilter,
  type PeriodicElement,
} from '../data/hscFormulas';
import {
  fetchStudySummary,
  recordExamAttemptSql,
  toggleSavedFormulaSql,
  type SqlExamAttempt,
} from '../lib/studyApi';
import type { User } from '../types';

interface FormulaVaultViewProps {
  currentUser: User;
}

type VaultTab = 'formulas' | 'periodic' | 'gpa' | 'converters' | 'mock';

const STREAM_FILTERS: readonly HscStreamFilter[] = [
  'All',
  'Science',
  'Commerce',
  'Humanities',
  'Common (Bangla/Eng/ICT)',
];

const GRADE_POINTS: Array<{ label: string; gp: number }> = [
  { label: 'A+ (80-100)', gp: 5.0 },
  { label: 'A (70-79)', gp: 4.0 },
  { label: 'A- (60-69)', gp: 3.5 },
  { label: 'B (50-59)', gp: 3.0 },
  { label: 'C (40-49)', gp: 2.0 },
  { label: 'D (33-39)', gp: 1.0 },
  { label: 'F (0-32)', gp: 0.0 },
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

type UnitDimension = 'energy' | 'pressure' | 'length' | 'mass';

const UNIT_CONVERSIONS: Record<
  UnitDimension,
  { label: string; units: Record<string, { label: string; toBase: number }> }
> = {
  energy: {
    label: 'Energy (J, eV, cal, kWh)',
    units: {
      J: { label: 'Joule (J)', toBase: 1 },
      kJ: { label: 'Kilojoule (kJ)', toBase: 1000 },
      cal: { label: 'Calorie (cal)', toBase: 4.184 },
      eV: { label: 'Electron-volt (eV)', toBase: 1.602176634e-19 },
      kWh: { label: 'Kilowatt-hour (kWh)', toBase: 3.6e6 },
    },
  },
  pressure: {
    label: 'Pressure (Pa, atm, mmHg, bar)',
    units: {
      Pa: { label: 'Pascal (Pa)', toBase: 1 },
      kPa: { label: 'Kilopascal (kPa)', toBase: 1000 },
      atm: { label: 'Atmosphere (atm)', toBase: 101325 },
      mmHg: { label: 'Torr / mmHg', toBase: 133.322 },
      bar: { label: 'Bar', toBase: 100000 },
    },
  },
  length: {
    label: 'Length (m, cm, Angstrom, km)',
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
    label: 'Mass (kg, g, amu)',
    units: {
      kg: { label: 'Kilogram (kg)', toBase: 1 },
      g: { label: 'Gram (g)', toBase: 0.001 },
      mg: { label: 'Milligram (mg)', toBase: 1e-6 },
      amu: { label: 'Atomic Mass Unit (u)', toBase: 1.660539e-27 },
    },
  },
};

export function FormulaVaultView({ currentUser }: FormulaVaultViewProps) {
  const [activeTab, setActiveTab] = useState<VaultTab>('formulas');
  const [sqlConfigured, setSqlConfigured] = useState(true);
  const [savedFormulaIds, setSavedFormulaIds] = useState<Set<string>>(new Set());
  const [examHistory, setExamHistory] = useState<SqlExamAttempt[]>([]);
  const [sqlBanner, setSqlBanner] = useState('');

  // Formula Vault Filters
  const [streamFilter, setStreamFilter] = useState<HscStreamFilter>('All');
  const [queryText, setQueryText] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  // Periodic Table state
  const [elementQuery, setElementQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<PeriodicElement>(PERIODIC_ELEMENTS[5]); // Carbon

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
  const [mockQuestions, setMockQuestions] = useState<HscMcqQuestion[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockRunning, setMockRunning] = useState(false);
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [mockSecondsLeft, setMockSecondsLeft] = useState(0);
  const [mockStartedAt, setMockStartedAt] = useState(0);
  const [savingExam, setSavingExam] = useState(false);

  const loadSqlSummary = useCallback(async () => {
    try {
      const summary = await fetchStudySummary();
      setSqlConfigured(summary.sqlConfigured);
      setSavedFormulaIds(new Set(summary.savedFormulas.map((f) => f.formulaId)));
      setExamHistory(summary.examAttempts);
    } catch (err) {
      setSqlBanner(err instanceof Error ? err.message : 'Unable to sync Cloud SQL analytics.');
    }
  }, []);

  useEffect(() => {
    void loadSqlSummary();
  }, [loadSqlSummary]);

  const handleToggleFormula = async (entry: (typeof HSC_FORMULAS)[number]) => {
    setSqlBanner('');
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
        return next;
      });
    } catch (err) {
      setSqlBanner(err instanceof Error ? err.message : 'Could not update saved formula.');
    }
  };

  const filteredFormulas = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return HSC_FORMULAS.filter((item) => {
      if (streamFilter !== 'All' && item.stream !== streamFilter) return false;
      if (savedOnly && !savedFormulaIds.has(item.id)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q) ||
        (item.banglaTitle || '').toLowerCase().includes(q)
      );
    });
  }, [streamFilter, queryText, savedOnly, savedFormulaIds]);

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

  // Official BD HSC GPA calculation
  const gpaResult = useMemo(() => {
    const core = [compBangla, compEnglish, compIct, grpSub1, grpSub2, grpSub3];
    const hasFail = core.some((g) => g === 0);
    const coreSum = core.reduce((acc, v) => acc + v, 0);
    const fourthBonus = Math.max(0, fourthSub - 2.0);
    const rawGpa = hasFail ? 0 : Math.min(5.0, (coreSum + fourthBonus) / 6);
    const golden = !hasFail && core.every((g) => g === 5.0);
    const sscNum = Math.max(0, Math.min(5, Number.parseFloat(sscGpa) || 0));
    const medicalMerit = sscNum * 15 + rawGpa * 25; // Official 200-mark base (SSC*15 + HSC*25 = 200) -> Wait: BD MBBS uses SSC*20 + HSC*25 = 225 or 200 scale (SSC*15+HSC*25=200 in 2024/25)
    const duMerit = sscNum * 10 + rawGpa * 15; // 125/20 scale estimation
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
      return 'Enter -128 to 127 for 8-bit';
    }
    const unsigned = parsedDec < 0 ? 256 + parsedDec : parsedDec;
    return unsigned.toString(2).padStart(8, '0');
  }, [parsedDec]);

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

  // Mock Exam Engine
  const startMockTest = () => {
    const pool =
      mockSubject === 'All'
        ? HSC_MCQ_BANK
        : HSC_MCQ_BANK.filter((q) => q.subject === mockSubject);
    const chosen = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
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
      setSqlBanner(err instanceof Error ? err.message : 'Could not save exam attempt.');
    } finally {
      setSavingExam(false);
    }
  }, [mockSubmitted, mockQuestions, mockAnswers, mockStartedAt, sqlConfigured, mockSubject, currentUser.section]);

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

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            HSC Formula Vault, Data & Mock Lab
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            NCTB formulas across Science, Commerce & Humanities, 118-Element Table, BD GPA 5.00 calculator, ICT logic & timed MCQ mocks.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          <span className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1">
            Saved Formulas: <strong className="text-violet-600 dark:text-violet-400">{savedFormulaIds.size}</strong>
          </span>
          <span className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1">
            Mocks Logged: <strong className="text-emerald-600 dark:text-emerald-400">{examHistory.length}</strong>
          </span>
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
          { id: 'formulas' as VaultTab, label: 'Formulas & Constants', icon: Bookmark },
          { id: 'periodic' as VaultTab, label: 'Periodic Table (118)', icon: Atom },
          { id: 'gpa' as VaultTab, label: 'GPA 5.00 & Admission', icon: GraduationCap },
          { id: 'converters' as VaultTab, label: 'ICT Logic & Converters', icon: Cpu },
          { id: 'mock' as VaultTab, label: 'Timed MCQ Mock', icon: Timer },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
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
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Search Physics, Chemistry, Math, Accounting, ICT, Bangla, English..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-colors ${
                savedOnly
                  ? 'border-violet-600 bg-violet-600/10 text-violet-600 dark:text-violet-400'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              Saved Only ({savedFormulaIds.size})
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STREAM_FILTERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStreamFilter(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  streamFilter === s
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {filteredFormulas.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
              No formulas match your filter. Try clearing the search box or switching stream filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFormulas.map((entry) => {
                const isSaved = savedFormulaIds.has(entry.id);
                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                            {entry.subject} · {entry.chapter}
                          </span>
                          <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                            {entry.title}
                          </h3>
                          {entry.banglaTitle && (
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                              {entry.banglaTitle}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleToggleFormula(entry)}
                          title={isSaved ? 'Remove from Saved Formulas' : 'Save formula to Cloud SQL'}
                          className={`shrink-0 h-8 w-8 rounded-xl border flex items-center justify-center transition-colors ${
                            isSaved
                              ? 'border-violet-600 bg-violet-600 text-white'
                              : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-violet-600'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                        </button>
                      </div>

                      <div className="rounded-xl bg-zinc-950 text-emerald-300 font-mono text-xs p-3 overflow-x-auto leading-relaxed border border-zinc-800">
                        {entry.formula}
                      </div>

                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-900 dark:text-zinc-100">Details:</strong> {entry.variables}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-1 text-[11px]">
                      <p className="text-zinc-500">
                        <strong className="text-zinc-700 dark:text-zinc-300">Unit / Scale:</strong> {entry.siUnit}
                      </p>
                      <p className="text-amber-700 dark:text-amber-300">
                        <strong>Board Exam Tip:</strong> {entry.boardTip}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Physical & Mathematical Constants Table */}
          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="font-display text-sm font-bold">Essential HSC Physical & Mathematical Constants</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100/70 dark:bg-zinc-900 text-zinc-500 uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-2.5">Symbol</th>
                    <th className="px-4 py-2.5">Constant</th>
                    <th className="px-4 py-2.5">Value</th>
                    <th className="px-4 py-2.5">SI Unit</th>
                    <th className="px-4 py-2.5">Used In</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {HSC_CONSTANTS.map((c) => (
                    <tr key={c.symbol} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/40">
                      <td className="px-4 py-2.5 font-mono font-bold text-violet-600 dark:text-violet-400">
                        {c.symbol}
                      </td>
                      <td className="px-4 py-2.5 font-medium">{c.name}</td>
                      <td className="px-4 py-2.5 font-mono">{c.value}</td>
                      <td className="px-4 py-2.5 font-mono text-zinc-500">{c.unit}</td>
                      <td className="px-4 py-2.5 text-zinc-500 dark:text-zinc-400">{c.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: FULL 118 ELEMENT PERIODIC TABLE */}
      {activeTab === 'periodic' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={elementQuery}
                onChange={(e) => setElementQuery(e.target.value)}
                placeholder="Search element name, symbol (e.g. Fe), or atomic number..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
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
                <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                  Mass: {selectedElement.mass} u · Group {selectedElement.group} · Config: {selectedElement.config}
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
                    <div className="flex items-center justify-between text-[10px] font-mono">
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

      {/* TAB 3: BD HSC GPA 5.00 & ADMISSION MERIT PREDICTOR */}
      {activeTab === 'gpa' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-base font-bold">Bangladesh HSC Official GPA Calculator</h3>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Follows NCTB 4th-subject bonus rule: excess points above GP 2.00 in your 4th (optional) subject boost your total GPA (max 5.00).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { label: 'Bangla (1st & 2nd Avg)', val: compBangla, set: setCompBangla },
                { label: 'English (1st & 2nd Avg)', val: compEnglish, set: setCompEnglish },
                { label: 'ICT (Compulsory)', val: compIct, set: setCompIct },
                { label: 'Group Subject 1 (e.g. Physics / Acc / Hist)', val: grpSub1, set: setGrpSub1 },
                { label: 'Group Subject 2 (e.g. Chemistry / Fin / Econ)', val: grpSub2, set: setGrpSub2 },
                { label: 'Group Subject 3 (e.g. Math / Bio / Mgmt)', val: grpSub3, set: setGrpSub3 },
                { label: '4th / Optional Subject', val: fourthSub, set: setFourthSub },
              ].map((row) => (
                <label key={row.label} className="space-y-1 block">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">{row.label}</span>
                  <select
                    value={row.val}
                    onChange={(e) => row.set(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
                  >
                    {GRADE_POINTS.map((gp) => (
                      <option key={gp.label} value={gp.gp}>
                        {gp.label}
                      </option>
                    ))}
                  </select>
                </label>
              ))}

              <label className="space-y-1 block">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">Your SSC GPA (for Admission Estimate)</span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  max="5"
                  value={sscGpa}
                  onChange={(e) => setSscGpa(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-4">
            <div className="text-center py-4 rounded-2xl bg-zinc-950 text-white border border-zinc-800">
              <p className="text-[11px] uppercase tracking-wider text-zinc-400">Projected HSC GPA</p>
              <p className="font-mono text-4xl font-extrabold text-violet-400 mt-1">
                {gpaResult.hasFail ? '0.00 (F)' : gpaResult.gpa}
              </p>
              <p className="text-xs text-emerald-400 mt-1 font-medium">
                {gpaResult.hasFail
                  ? 'Failed in one or more compulsory/group subjects'
                  : gpaResult.golden
                    ? 'Golden A+ (5.00 in every compulsory & group subject)'
                    : `4th Subject Bonus Added: +${gpaResult.fourthBonus} pts`}
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5">
                <span className="text-zinc-500">Medical GPA Score (SSC×15 + HSC×25 / 200)</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {gpaResult.medicalMerit} / 200
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5">
                <span className="text-zinc-500">DU Written + MCQ GPA Weight (SSC×10 + HSC×15)</span>
                <span className="font-mono font-bold text-violet-600 dark:text-violet-400">
                  {gpaResult.duMerit} / 125
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed pt-1">
                Note: University eligibility thresholds (BUET, CKRUET, DU Ka/Kha/Ga, GST, Medical) are set annually by admission circulars; keep SSC + HSC total ≥ 8.0–9.0 with strong Physics/Chemistry/Math/Biology/English GP.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ICT LOGIC & CONVERTERS */}
      {activeTab === 'converters' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ICT Number System Converter */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <h3 className="font-display text-sm font-bold">ICT Ch 3: Number System & 2&apos;s Complement</h3>
            <label className="block space-y-1 text-xs">
              <span className="text-zinc-500">Enter Decimal Integer (supports negative values)</span>
              <input
                type="number"
                value={decInput}
                onChange={(e) => setDecInput(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-sm"
              />
            </label>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">Binary (Base 2)</span>
                <span className="break-all font-bold text-cyan-300">
                  {parsedDec === null ? '—' : (parsedDec < 0 ? '-' : '') + Math.abs(parsedDec).toString(2)}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">Octal (Base 8)</span>
                <span className="font-bold text-amber-300">
                  {parsedDec === null ? '—' : (parsedDec < 0 ? '-' : '') + Math.abs(parsedDec).toString(8)}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">Hexadecimal (Base 16)</span>
                <span className="font-bold text-violet-300">
                  {parsedDec === null
                    ? '—'
                    : (parsedDec < 0 ? '-' : '') + Math.abs(parsedDec).toString(16).toUpperCase()}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800">
                <span className="block text-[10px] text-zinc-400">8-Bit 2&apos;s Complement</span>
                <span className="font-bold text-emerald-300">{twosComplement8Bit}</span>
              </div>
            </div>

            {/* Interactive Logic Gate Simulator */}
            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                  Digital Logic Gate Simulator
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGateA((v) => !v)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                      gateA ? 'bg-emerald-600 text-white' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    A = {gateA ? 1 : 0}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGateB((v) => !v)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                      gateB ? 'bg-emerald-600 text-white' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    B = {gateB ? 1 : 0}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono text-xs">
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
            <h3 className="font-display text-sm font-bold">Scientific SI Unit & Temperature Converter</h3>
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
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                    unitDim === dim
                      ? 'bg-violet-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {dim}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <label className="space-y-1">
                <span className="text-zinc-500">Value</span>
                <input
                  type="number"
                  value={unitAmount}
                  onChange={(e) => setUnitAmount(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="text-zinc-500">From</span>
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
                <span className="text-zinc-500">To</span>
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

            <div className="rounded-xl bg-zinc-950 text-white p-3.5 font-mono text-sm border border-zinc-800">
              {unitAmount || '0'} {unitFrom} = <strong className="text-violet-400">{unitConvertedValue}</strong> {unitTo}
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
              <label className="flex items-center justify-between gap-3">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Temperature (°C)</span>
                <input
                  type="number"
                  value={tempC}
                  onChange={(e) => setTempC(e.target.value)}
                  className="w-32 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono"
                />
              </label>
              <div className="flex items-center justify-between font-mono text-zinc-500">
                <span>Kelvin: {((Number.parseFloat(tempC) || 0) + 273.15).toFixed(2)} K</span>
                <span>Fahrenheit: {(((Number.parseFloat(tempC) || 0) * 9) / 5 + 32).toFixed(2)} °F</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: TIMED HSC MCQ MOCK TEST + CLOUD SQL HISTORY */}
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
                      {subj === 'All' ? 'All HSC Subjects (Mixed)' : subj}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={startMockTest}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  {mockQuestions.length > 0 ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {mockQuestions.length > 0 ? 'New Mock Set' : 'Start Timed Mock'}
                </button>
              </div>

              {mockQuestions.length > 0 && (
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className={mockSecondsLeft <= 30 && mockRunning ? 'text-rose-500 font-bold' : 'text-zinc-500'}>
                    Time: {Math.floor(mockSecondsLeft / 60)}:{String(mockSecondsLeft % 60).padStart(2, '0')}
                  </span>
                  {mockRunning && (
                    <button
                      type="button"
                      onClick={() => void finishMockTest()}
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 font-sans font-semibold text-white"
                    >
                      Submit Answers
                    </button>
                  )}
                </div>
              )}
            </div>

            {mockQuestions.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2">
                <Timer className="h-8 w-8 mx-auto text-violet-500" />
                <p className="font-display text-sm font-bold">Ready for HSC Board MCQ Practice</p>
                <p className="text-xs text-zinc-500 max-w-md mx-auto">
                  Choose a subject above and start a timed mock test. Your score and accuracy are permanently saved to Cloud SQL PostgreSQL analytics.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {mockSubmitted && (
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-emerald-700 dark:text-emerald-300">
                        Result:{' '}
                        {mockQuestions.reduce(
                          (acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0),
                          0
                        )}{' '}
                        / {mockQuestions.length} Correct (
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
                          ? 'Saving attempt to Cloud SQL...'
                          : sqlConfigured
                            ? 'Attempt synced to your Cloud SQL Exam History.'
                            : 'Local preview completed.'}
                      </p>
                    </div>
                  </div>
                )}

                {mockQuestions.map((q, idx) => {
                  const chosen = mockAnswers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold leading-relaxed">
                          <span className="font-mono text-violet-600 dark:text-violet-400 mr-1.5">
                            Q{idx + 1}.
                          </span>
                          {q.question}
                        </p>
                        <span className="shrink-0 text-[10px] font-mono text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-md px-2 py-0.5">
                          {q.subject}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrect = q.correctIndex === optIdx;
                          let cls =
                            'border-zinc-200 dark:border-zinc-800 hover:border-violet-500/60 text-zinc-700 dark:text-zinc-300';
                          if (mockSubmitted) {
                            if (isCorrect) {
                              cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold';
                            } else if (isSelected) {
                              cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                            }
                          } else if (isSelected) {
                            cls = 'border-violet-600 bg-violet-600 text-white font-semibold';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={mockSubmitted}
                              onClick={() =>
                                setMockAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${cls}`}
                            >
                              <span>{opt}</span>
                              {mockSubmitted && isCorrect && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                              {mockSubmitted && isSelected && !isCorrect && <XCircle className="h-3.5 w-3.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      {mockSubmitted && (
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-xl p-2.5">
                          <strong>Explanation:</strong> {q.explanation}
                        </p>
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
              <h3 className="font-display text-sm font-bold">Cloud SQL Exam History</h3>
            </div>
            {examHistory.length === 0 ? (
              <p className="p-6 text-center text-xs text-zinc-500">
                Complete a mock test to track your HSC exam accuracy here.
              </p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-96 overflow-y-auto">
                {examHistory.map((attempt) => (
                  <div key={attempt.id} className="px-4 py-3 flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{attempt.subject}</p>
                      <p className="text-[11px] text-zinc-500 font-mono">
                        {attempt.correctCount}/{attempt.totalQuestions} · {attempt.durationSec}s
                      </p>
                    </div>
                    <span
                      className={`font-mono font-bold px-2 py-0.5 rounded-lg ${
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
