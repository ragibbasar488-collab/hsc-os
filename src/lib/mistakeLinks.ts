import { HSC_FORMULAS, type HscFormulaEntry } from '../data/hscFormulas';
import { HSC_CURATED_PDF_PACKS } from '../data/hscPdfPacks';
import { HSC_PRACTICAL_PDFS } from '../data/hscPracticalPdfs';

export interface MistakeFormulaLink {
  id: string;
  title: string;
  banglaTitle?: string;
  subject: string;
  chapter: string;
  formula: string;
}

export interface MistakeResourceLink {
  id: string;
  kind: 'pdf_pack' | 'practical' | 'notes';
  title: string;
  subtitle: string;
}

export interface LastStudyActivity {
  tab:
    | 'hub'
    | 'formulas'
    | 'resources'
    | 'ai-studio'
    | 'lab3d'
    | 'results'
    | 'campus-map';
  labelEn: string;
  labelBn: string;
  detailEn?: string;
  detailBn?: string;
  updatedAt: number;
}

export const LAST_ACTIVITY_KEY = 'hsc_os_last_activity_v1';
export const FOCUS_FORMULA_QUERY_KEY = 'hsc_os_focus_formula_q';

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'from',
  'that',
  'this',
  'what',
  'which',
  'when',
  'where',
  'does',
  'will',
  'have',
  'into',
  'about',
  'than',
  'then',
  'been',
  'both',
  'such',
  'only',
  'also',
  'equal',
  'value',
  'given',
  'find',
  'unit',
  'rate',
  'hsc',
  'paper',
  'chapter',
  'following',
  'correct',
  'between',
  'called',
  'known',
  'used',
]);

function normalizeSubjectHint(raw: string): string {
  const s = raw.toLowerCase();
  if (s.includes('phys')) return 'physics';
  if (s.includes('chem')) return 'chemistry';
  if (s.includes('math')) return 'math';
  if (s.includes('bio')) return 'biology';
  if (s.includes('ict')) return 'ict';
  if (s.includes('econ')) return 'economics';
  if (s.includes('acc')) return 'accounting';
  if (s.includes('fin')) return 'finance';
  if (s.includes('bangla') || s.includes('বাংলা')) return 'bangla';
  if (s.includes('eng')) return 'english';
  return s;
}

function tokenizeText(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff\s]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 3 && !STOP_WORDS.has(tok));
}

export function findRelatedFormulas(params: {
  subject: string;
  question: string;
  explanation?: string;
  limit?: number;
}): MistakeFormulaLink[] {
  const { subject, question, explanation = '', limit = 2 } = params;
  const subHint = normalizeSubjectHint(subject);
  const queryTokens = Array.from(new Set(tokenizeText(`${question} ${explanation}`)));
  const qLower = `${question} ${explanation}`.toLowerCase();

  const scored: Array<{ entry: HscFormulaEntry; score: number }> = [];

  for (const entry of HSC_FORMULAS) {
    const entrySub = normalizeSubjectHint(entry.subject);
    const sameSubject =
      subHint &&
      entrySub &&
      (entrySub.includes(subHint) || subHint.includes(entrySub));

    // Only allow cross-subject match when keyword match is very strong.
    let score = sameSubject ? 4 : 0;
    const hay = `${entry.title} ${entry.banglaTitle || ''} ${entry.chapter} ${entry.variables} ${entry.formula} ${entry.boardTip}`.toLowerCase();
    const titleLower = entry.title.toLowerCase();

    for (const tok of queryTokens) {
      if (titleLower.includes(tok)) {
        score += 5;
      } else if (entry.chapter.toLowerCase().includes(tok)) {
        score += 3;
      } else if (hay.includes(tok)) {
        score += 1.5;
      }
    }

    // Bonus for iconic HSC formula phrases
    const bonusPairs: Array<[string, string]> = [
      ['projectile', 'phy-proj-range'],
      ['প্রাস', 'phy-proj-range'],
      ['vector', 'phy-vec-resultant'],
      ['ভেক্টর', 'phy-vec-resultant'],
      ['torque', 'phy-rot-inertia'],
      ['moment of inertia', 'phy-rot-inertia'],
      ['টর্ক', 'phy-rot-inertia'],
      ['work', 'phy-work-energy'],
      ['power', 'phy-work-energy'],
      ['কাজ', 'phy-work-energy'],
      ['escape velocity', 'phy-grav-escape'],
      ['মুক্তিবেগ', 'phy-grav-escape'],
      ['pendulum', 'phy-shm'],
      ['সরল দোলক', 'phy-shm'],
      ['carnot', 'phy-carnot'],
      ['কার্নো', 'phy-carnot'],
      ['ohm', 'phy-ohm'],
      ['kirchhoff', 'phy-kirchhoff'],
      ['ph ', 'chem-ph'],
      ['henderson', 'chem-buffer'],
      ['buffer', 'chem-buffer'],
      ['boyle', 'chem-ideal-gas'],
      ['charles', 'chem-ideal-gas'],
      ['faraday', 'chem-faraday'],
      ['nernst', 'chem-nernst'],
      ['molarity', 'chem-molarity'],
      ['matrix', 'math-matrix'],
      ['quadratic', 'math-quadratic'],
      ['derivative', 'math-diff'],
      ['integral', 'math-int'],
      ['de morgan', 'ict-demorgan'],
      ['boolean', 'ict-boolean'],
      ['binary', 'ict-number'],
      ['logic gate', 'ict-boolean'],
      ['gdp', 'hum-gdp'],
      ['elasticity', 'hum-elasticity'],
      ['break-even', 'com-breakeven'],
      ['depreciation', 'com-depreciation'],
    ];

    for (const [kw, idHint] of bonusPairs) {
      if (qLower.includes(kw) && entry.id.includes(idHint)) {
        score += 9;
      }
    }

    if (score >= 7 || (sameSubject && score >= 5.5)) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ entry }) => ({
    id: entry.id,
    title: entry.title,
    banglaTitle: entry.banglaTitle,
    subject: entry.subject,
    chapter: entry.chapter,
    formula: entry.formula,
  }));
}

export function findRelatedResources(params: {
  subject: string;
  question: string;
  limit?: number;
}): MistakeResourceLink[] {
  const { subject, question, limit = 1 } = params;
  const subHint = normalizeSubjectHint(subject);
  const qTokens = tokenizeText(`${subject} ${question}`);
  const results: Array<{ link: MistakeResourceLink; score: number }> = [];

  for (const pack of HSC_CURATED_PDF_PACKS) {
    const packText = `${pack.title} ${pack.titleBn} ${pack.subject} ${pack.paper} ${pack.highlights.join(' ')} ${pack.sections.map((s) => s.heading).join(' ')}`.toLowerCase();
    let score = pack.subject.toLowerCase().includes(subHint) ? 4 : 0;
    for (const tok of qTokens) {
      if (packText.includes(tok)) score += 2;
    }
    if (score >= 4) {
      results.push({
        score,
        link: {
          id: pack.id,
          kind: 'pdf_pack',
          title: pack.title,
          subtitle: pack.subject,
        },
      });
    }
  }

  for (const prac of HSC_PRACTICAL_PDFS) {
    const pText = `${prac.title} ${prac.titleBn} ${prac.subject} ${prac.theory} ${prac.formula}`.toLowerCase();
    let score = prac.subject.toLowerCase().includes(subHint) ? 3 : 0;
    for (const tok of qTokens) {
      if (pText.includes(tok)) score += 2;
    }
    if (score >= 4) {
      results.push({
        score,
        link: {
          id: prac.id,
          kind: 'practical',
          title: prac.title,
          subtitle: prac.subject,
        },
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit).map((r) => r.link);
}

export function navigateToFormula(query: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(FOCUS_FORMULA_QUERY_KEY, query);
  } catch {
    // ignore sessionStorage restrictions
  }
  window.dispatchEvent(
    new CustomEvent('hsc-os-open-formula', {
      detail: { query },
    })
  );
}

export const FOCUS_RESOURCE_KIND_KEY = 'hsc_os_focus_resource_kind';

export function navigateToResourceSection(kind: 'pdf_pack' | 'practical' | 'notes'): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(FOCUS_RESOURCE_KIND_KEY, kind);
  } catch {
    // ignore sessionStorage restrictions
  }
  window.dispatchEvent(
    new CustomEvent('hsc-os-open-resources', {
      detail: { kind },
    })
  );
}

export function recordLastStudyActivity(activity: Omit<LastStudyActivity, 'updatedAt'>): void {
  if (typeof window === 'undefined') return;
  const payload: LastStudyActivity = {
    ...activity,
    updatedAt: Date.now(),
  };
  try {
    window.localStorage.setItem(LAST_ACTIVITY_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage restrictions
  }
}

export function readLastStudyActivity(): LastStudyActivity | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_ACTIVITY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LastStudyActivity>;
    if (!parsed || typeof parsed.tab !== 'string' || typeof parsed.labelEn !== 'string') {
      return null;
    }
    return parsed as LastStudyActivity;
  } catch {
    return null;
  }
}

/**
 * Best-effort conversion of plain HSC formula strings to KaTeX LaTeX so students
 * see textbook-crisp equations in Formula Vault without risking broken rendering.
 */
export function formulaStringToLatex(raw: string): string {
  let out = raw.trim();
  // Replace common symbols & operators safely
  out = out
    .replace(/Δ/g, '\\Delta ')
    .replace(/Delta\s+/g, '\\Delta ')
    .replace(/\balpha\b/g, '\\alpha ')
    .replace(/\bbeta\b/g, '\\beta ')
    .replace(/\bgamma\b/g, '\\gamma ')
    .replace(/\btheta\b/g, '\\theta ')
    .replace(/\bomega\b/g, '\\omega ')
    .replace(/\blambda\b/g, '\\lambda ')
    .replace(/\bsigma\b/g, '\\sigma ')
    .replace(/\bmu\b/g, '\\mu ')
    .replace(/\btau\b/g, '\\tau ')
    .replace(/\bpi\b/g, '\\pi ')
    .replace(/\brho\b/g, '\\rho ')
    .replace(/\bphi\b/g, '\\phi ')
    .replace(/·/g, '\\cdot ')
    .replace(/×/g, '\\times ')
    .replace(/\s\*\s/g, ' \\cdot ')
    .replace(/\s x \s/g, ' \\times ')
    .replace(/\s±\s/g, ' \\pm ')
    .replace(/≥/g, '\\ge ')
    .replace(/≤/g, '\\le ')
    .replace(/≠/g, '\\ne ')
    .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
    .replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}')
    .replace(/sin\^2\(([^)]+)\)/g, '\\sin^2($1)')
    .replace(/cos\^2\(([^)]+)\)/g, '\\cos^2($1)')
    .replace(/\bsin\(/g, '\\sin(')
    .replace(/\bcos\(/g, '\\cos(')
    .replace(/\btan\(/g, '\\tan(')
    .replace(/\blog\(/g, '\\log(')
    .replace(/\bln\(/g, '\\ln(')
    .replace(/\(1\/2\)/g, '\\frac{1}{2}')
    .replace(/\(([a-zA-Z0-9^_+\-*/\s\\]+)\)\s*\/\s*\(([a-zA-Z0-9^_+\-*/\s\\]+)\)/g, '\\frac{$1}{$2}');
  return out;
}

export interface AcademicBackupPayload {
  schema: 'hsc_os_academic_backup_v1';
  exportedAt: string;
  userId: string;
  chapters: Array<{ id: string; subject: string; title: string; done: boolean }>;
  tasks: Array<{ id: string; title: string; done: boolean; createdAt: number }>;
}

export function triggerAcademicBackupDownload(payload: AcademicBackupPayload): void {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `hsc-ultimate-os-backup-${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseAcademicBackupJson(raw: string): AcademicBackupPayload {
  const parsed = JSON.parse(raw) as Partial<AcademicBackupPayload>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid backup file format.');
  }
  const chapters = Array.isArray(parsed.chapters)
    ? parsed.chapters.filter(
        (c): c is AcademicBackupPayload['chapters'][number] =>
          Boolean(c) &&
          typeof c.id === 'string' &&
          typeof c.subject === 'string' &&
          typeof c.title === 'string' &&
          typeof c.done === 'boolean'
      )
    : [];
  const tasks = Array.isArray(parsed.tasks)
    ? parsed.tasks.filter(
        (t): t is AcademicBackupPayload['tasks'][number] =>
          Boolean(t) &&
          typeof t.id === 'string' &&
          typeof t.title === 'string' &&
          typeof t.done === 'boolean'
      )
    : [];
  if (chapters.length === 0 && tasks.length === 0) {
    throw new Error('Backup file contains no valid chapters or tasks.');
  }
  return {
    schema: 'hsc_os_academic_backup_v1',
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
    userId: typeof parsed.userId === 'string' ? parsed.userId : '',
    chapters,
    tasks,
  };
}
