import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Download,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
  HelpCircle,
  LogIn,
  Moon,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  UserPlus,
  X,
  XCircle,
} from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppLanguage } from '../data/hscBanglaTranslations';
import {
  CANONICAL_ORIGIN,
  HOME_FAQS,
  PUBLIC_CHAPTERS,
  PUBLIC_GUIDES,
  PUBLIC_HSC_HUBS,
  PUBLIC_MCQ_SETS,
  PUBLIC_RESOURCES,
  PUBLIC_SUBJECTS,
  buildJsonLdGraph,
  getNotFoundSeoRoute,
  matchPublicSeoRoute,
  type PublicMcqSet,
  type ResolvedSeoRoute,
} from '../data/publicSeoCatalog';
import { DEFAULT_MONETIZATION_SETTINGS } from '../lib/publicDefaults';
import { isNativeCapacitor } from '../lib/runtimeOrigin';
import { SponsorAdBanner } from './SponsorAdBanner';

const BoardResultPortal = lazy(() =>
  import('./BoardResultPortal').then((m) => ({ default: m.BoardResultPortal }))
);
const DownloadAppModal = lazy(() =>
  import('./DownloadAppModal').then((m) => ({ default: m.DownloadAppModal }))
);

interface PublicSeoPortalProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenAuth: (initialMode?: 'login' | 'register') => void;
}

interface SearchResultEntry {
  id: string;
  path: string;
  kindEn: string;
  kindBn: string;
  stream: 'All' | 'Science' | 'Humanities' | 'Business Studies' | 'Common';
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  tokens: string;
}

const STREAM_FILTER_ITEMS: Array<{
  id: SearchResultEntry['stream'];
  labelEn: string;
  labelBn: string;
}> = [
  { id: 'All', labelEn: 'All Streams', labelBn: 'সকল বিভাগ' },
  { id: 'Science', labelEn: 'Science', labelBn: 'বিজ্ঞান' },
  { id: 'Humanities', labelEn: 'Humanities', labelBn: 'মানবিক' },
  { id: 'Business Studies', labelEn: 'Business Studies', labelBn: 'ব্যবসায় শিক্ষা' },
  { id: 'Common', labelEn: 'Bangla / Eng / ICT', labelBn: 'বাংলা / ইংরেজি / ICT' },
];

const SYNONYM_MAP: Record<string, string[]> = {
  phy: ['physics', 'পদার্থবিজ্ঞান', 'vector', 'thermo'],
  chem: ['chemistry', 'রসায়ন', 'organic', 'buffer'],
  math: ['mathematics', 'higher math', 'উচ্চতর গণিত', 'calculus', 'conics'],
  bio: ['biology', 'জীববিজ্ঞান', 'botany', 'zoology', 'genetics'],
  ict: ['তথ্য ও যোগাযোগ প্রযুক্তি', 'html', 'sql', 'logic', 'binary'],
  ban: ['bangla', 'বাংলা', 'সমাস', 'ব্যাকরণ'],
  eng: ['english', 'ইংরেজি', 'grammar', 'modifier'],
  hum: ['humanities', 'arts', 'মানবিক', 'economics', 'civics'],
  com: ['commerce', 'business studies', 'ব্যবসায় শিক্ষা', 'accounting', 'finance'],
  prac: ['practical', 'ব্যবহারিক', 'viva', 'lab'],
};

function matchesQueryTokens(entry: SearchResultEntry, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const hay = `${entry.titleEn} ${entry.titleBn} ${entry.descEn} ${entry.descBn} ${entry.tokens} ${entry.path}`.toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  return words.every((word) => {
    if (hay.includes(word)) return true;
    const expanded = SYNONYM_MAP[word];
    if (expanded && expanded.some((alt) => hay.includes(alt.toLowerCase()))) {
      return true;
    }
    // Lightweight 1-character typo tolerance for Latin queries >= 4 chars
    if (word.length >= 4 && /^[a-z0-9]+$/.test(word)) {
      const prefix = word.slice(0, word.length - 1);
      if (hay.includes(prefix)) return true;
    }
    return false;
  });
}

function updateClientHeadTags(route: ResolvedSeoRoute, lang: AppLanguage) {
  if (typeof document === 'undefined') return;
  const isBn = lang === 'bn';
  const activeTitle = isBn ? route.titleBn : route.title;
  const activeDescription = isBn ? route.descriptionBn : route.description;

  document.documentElement.lang = isBn ? 'bn' : 'en';
  document.title = activeTitle;

  const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  upsertMeta('name', 'description', activeDescription);
  upsertMeta('name', 'keywords', route.keywords.join(', '));
  upsertMeta('name', 'robots', route.kind === 'not_found' ? 'noindex, follow' : 'index, follow');
  upsertMeta('property', 'og:title', activeTitle);
  upsertMeta('property', 'og:description', activeDescription);
  upsertMeta('property', 'og:url', route.canonicalUrl);
  upsertMeta('property', 'og:image', `${CANONICAL_ORIGIN}/hsc-students-study.png`);
  upsertMeta('name', 'twitter:title', activeTitle);
  upsertMeta('name', 'twitter:description', activeDescription);
  upsertMeta('name', 'twitter:image', `${CANONICAL_ORIGIN}/hsc-students-study.png`);

  const upsertLink = (rel: string, href: string, hreflang?: string) => {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]:not([hreflang])`;
    let el = document.querySelector<HTMLLinkElement>(selector);
    if (!el) {
      el = document.createElement('link');
      el.rel = rel;
      if (hreflang) el.hreflang = hreflang;
      document.head.appendChild(el);
    }
    el.href = href;
  };

  document
    .querySelectorAll('link[rel="alternate"][hreflang="en"], link[rel="alternate"][hreflang="bn"]')
    .forEach((node) => node.remove());

  upsertLink('canonical', route.canonicalUrl);
  if (route.kind !== 'not_found') {
    upsertLink('alternate', route.canonicalUrl, 'x-default');
  } else {
    document
      .querySelectorAll('link[rel="alternate"][hreflang="x-default"]')
      .forEach((node) => node.remove());
  }

  let jsonLd = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (!jsonLd) {
    jsonLd = document.createElement('script');
    jsonLd.type = 'application/ld+json';
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(buildJsonLdGraph(route));
}

function InteractiveMcqRunner({ mcq, isBn }: { mcq: PublicMcqSet; isBn: boolean }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [bestRecord, setBestRecord] = useState<{
    score: number;
    totalQuestions: number;
    accuracyPct: number;
  } | null>(null);
  const [savedOfflineNotice, setSavedOfflineNotice] = useState(false);
  const savedRunKeyRef = useRef<string | null>(null);
  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    setAnswers({});
    setSavedOfflineNotice(false);
    savedRunKeyRef.current = null;
    startedAtRef.current = Date.now();
    let active = true;
    void import('../lib/offlineQuizDb').then(async ({ loadOfflineAttemptsForUser, summarizeOfflineQuizStats }) => {
      const attempts = await loadOfflineAttemptsForUser('guest_public');
      if (!active) return;
      const stats = summarizeOfflineQuizStats(attempts);
      setBestRecord(stats.bestBySubject[mcq.slug] || null);
    });
    return () => {
      active = false;
    };
  }, [mcq.slug]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = mcq.questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );

  useEffect(() => {
    if (mcq.questions.length === 0 || answeredCount < mcq.questions.length) return;
    const runSignature = `${mcq.slug}:${answeredCount}:${correctCount}`;
    if (savedRunKeyRef.current === runSignature) return;
    savedRunKeyRef.current = runSignature;

    const total = mcq.questions.length;
    const accuracyPct = Math.round((correctCount / total) * 100);
    const timeTakenSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));

    void import('../lib/offlineQuizDb').then(async ({ saveOfflineAttempt }) => {
      await saveOfflineAttempt({
        id: `guest_${mcq.slug}_${Date.now()}`,
        userId: 'guest_public',
        subjectId: mcq.slug,
        subjectName: mcq.subjectName,
        mode: 'practice',
        score: correctCount,
        totalQuestions: total,
        accuracyPct,
        timeTakenSec,
        completedAt: new Date().toISOString(),
        wasOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
        syncStatus: 'local_only',
      });
      setSavedOfflineNotice(true);
      setBestRecord((prev) => {
        if (!prev || accuracyPct > prev.accuracyPct || (accuracyPct === prev.accuracyPct && correctCount > prev.score)) {
          return { score: correctCount, totalQuestions: total, accuracyPct };
        }
        return prev;
      });
    });
  }, [answeredCount, correctCount, mcq.questions.length, mcq.slug, mcq.subjectName]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-3">
        <div className="text-xs text-zinc-700 dark:text-zinc-300 space-y-0.5">
          <div>
            {isBn ? 'উত্তর দিয়েছেন' : 'Answered'}{' '}
            <strong className="font-mono tabular-nums text-zinc-950 dark:text-zinc-50">
              {answeredCount}/{mcq.questions.length}
            </strong>{' '}
            · {isBn ? 'সঠিক:' : 'Score:'}{' '}
            <strong className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
              {correctCount}/{mcq.questions.length}
            </strong>
            {bestRecord && (
              <>
                {' '}· {isBn ? 'সর্বোচ্চ (IndexedDB):' : 'Best (IndexedDB):'}{' '}
                <strong className="font-mono tabular-nums text-violet-600 dark:text-violet-400">
                  {bestRecord.score}/{bestRecord.totalQuestions} ({bestRecord.accuracyPct}%)
                </strong>
              </>
            )}
          </div>
          {savedOfflineNotice && (
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
              {isBn
                ? 'ফলাফল অফলাইন IndexedDB-তে সংরক্ষিত হয়েছে।'
                : 'Score cached locally in IndexedDB for offline review.'}
            </p>
          )}
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSavedOfflineNotice(false);
              savedRunKeyRef.current = null;
              startedAtRef.current = Date.now();
            }}
            className="min-h-[44px] btn-press rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {isBn ? 'পুনরায় শুরু করুন' : 'Reset Quiz'}
          </button>
        )}
      </div>

      <div className="space-y-4">
        {mcq.questions.map((item, qIdx) => {
          const picked = answers[item.id];
          const hasAnswered = typeof picked === 'number';
          const opts = isBn ? item.optionsBn : item.options;
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-3"
            >
              <h2 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
                {qIdx + 1}. {isBn ? item.questionBn : item.question}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {opts.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isCorrect = item.correctIndex === optIdx;
                  let styleClass =
                    'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 text-zinc-800 dark:text-zinc-200 hover:border-violet-400';
                  if (hasAnswered) {
                    if (isCorrect) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200';
                    } else if (isPicked) {
                      styleClass =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={`${item.id}-${optIdx}`}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: optIdx }))}
                      className={`btn-press flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                      {hasAnswered && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {hasAnswered && (
                <p className="rounded-xl bg-zinc-100 dark:bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <strong>{isBn ? 'ব্যাখ্যা:' : 'Explanation:'}</strong>{' '}
                  {isBn ? item.explanationBn : item.explanation}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function PublicSeoPortal({
  darkMode,
  onToggleDark,
  onOpenAuth,
}: PublicSeoPortalProps) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [lang, setLang] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      return window.localStorage.getItem('hsc_os_lang') === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    try {
      return new URLSearchParams(window.location.search).get('q') || '';
    } catch {
      return '';
    }
  });
  const [streamFilter, setStreamFilter] = useState<SearchResultEntry['stream']>('All');
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const isBn = lang === 'bn';
  const showWebApkDownload = !isNativeCapacitor();

  const toggleLanguage = () => {
    const next: AppLanguage = isBn ? 'en' : 'bn';
    setLang(next);
    try {
      window.localStorage.setItem('hsc_os_lang', next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      try {
        setSearchQuery(new URLSearchParams(window.location.search).get('q') || '');
      } catch {
        // ignore
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = useMemo<ResolvedSeoRoute>(() => {
    return matchPublicSeoRoute(pathname) || getNotFoundSeoRoute(pathname);
  }, [pathname]);

  useEffect(() => {
    updateClientHeadTags(route, lang);
  }, [route, lang]);

  const navigate = useCallback((nextPath: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setPathname(nextPath);
    setSearchQuery('');
  }, []);

  const searchIndex = useMemo<SearchResultEntry[]>(() => {
    const list: SearchResultEntry[] = [];

    for (const h of PUBLIC_HSC_HUBS) {
      const lowerStream = h.stream.toLowerCase();
      let stream: SearchResultEntry['stream'] = 'All';
      if (lowerStream.includes('science')) stream = 'Science';
      else if (lowerStream.includes('humanities')) stream = 'Humanities';
      else if (lowerStream.includes('business')) stream = 'Business Studies';
      else if (lowerStream.includes('compulsory')) stream = 'Common';

      list.push({
        id: `hub-${h.path}`,
        path: h.path,
        kindEn: h.category,
        kindBn: h.categoryBn,
        stream,
        titleEn: h.heading,
        titleBn: h.headingBn,
        descEn: h.seoDescription,
        descBn: h.seoDescriptionBn,
        tokens: `${h.keywords.join(' ')} ${h.syllabusCoverage.join(' ')} ${h.syllabusCoverageBn.join(' ')}`,
      });
    }

    for (const s of PUBLIC_SUBJECTS) {
      const stream: SearchResultEntry['stream'] =
        s.stream === 'Science'
          ? 'Science'
          : s.stream === 'Humanities'
            ? 'Humanities'
            : s.stream === 'Business Studies'
              ? 'Business Studies'
              : 'Common';
      list.push({
        id: `subj-${s.slug}`,
        path: `/subjects/${s.slug}`,
        kindEn: 'Subject Guide',
        kindBn: 'বিষয় গাইড',
        stream,
        titleEn: s.name,
        titleBn: s.nameBn,
        descEn: s.headline,
        descBn: s.headlineBn,
        tokens: `${s.code} ${s.papers.join(' ')} ${s.papersBn.join(' ')}`,
      });
    }

    for (const c of PUBLIC_CHAPTERS) {
      const stream: SearchResultEntry['stream'] =
        c.subjectSlug === 'hsc-ict' ? 'Common' : 'Science';
      list.push({
        id: `chap-${c.slug}`,
        path: `/chapters/${c.slug}`,
        kindEn: c.paper,
        kindBn: c.paperBn,
        stream,
        titleEn: c.title,
        titleBn: c.titleBn,
        descEn: c.summary,
        descBn: c.summaryBn,
        tokens: `${c.subjectName} ${c.subjectNameBn} ${c.keyTopics.join(' ')} ${c.formulas.map((f) => f.label).join(' ')}`,
      });
    }

    for (const m of PUBLIC_MCQ_SETS) {
      list.push({
        id: `mcq-${m.slug}`,
        path: `/mcq/${m.slug}`,
        kindEn: 'MCQ Practice',
        kindBn: 'MCQ অনুশীলন',
        stream: m.slug === 'ict' ? 'Common' : 'Science',
        titleEn: m.title,
        titleBn: m.titleBn,
        descEn: m.intro,
        descBn: m.introBn,
        tokens: `${m.subjectName} ${m.subjectNameBn} mcq quiz test`,
      });
    }

    for (const g of PUBLIC_GUIDES) {
      list.push({
        id: `guide-${g.slug}`,
        path: `/guides/${g.slug}`,
        kindEn: 'Study Guide',
        kindBn: 'প্রস্তুতি গাইড',
        stream: 'All',
        titleEn: g.title,
        titleBn: g.titleBn,
        descEn: g.intro,
        descBn: g.introBn,
        tokens: `${g.sections.map((s) => s.heading).join(' ')} roadmap cq`,
      });
    }

    for (const r of PUBLIC_RESOURCES) {
      list.push({
        id: `res-${r.slug}`,
        path: `/resources/${r.slug}`,
        kindEn: 'Resource',
        kindBn: 'রিসোর্স',
        stream: 'All',
        titleEn: r.title,
        titleBn: r.titleBn,
        descEn: r.intro,
        descBn: r.introBn,
        tokens: `${r.highlights.map((x) => `${x.title} ${x.titleBn}`).join(' ')} practical pdf`,
      });
    }

    return list;
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (!q && streamFilter === 'All') return [];
    return searchIndex
      .filter((entry) => {
        if (streamFilter !== 'All' && entry.stream !== 'All' && entry.stream !== streamFilter) {
          return false;
        }
        return matchesQueryTokens(entry, q);
      })
      .slice(0, 12);
  }, [searchIndex, searchQuery, streamFilter]);

  const showSearchPanel = searchQuery.trim().length > 0 || streamFilter !== 'All';

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-lg"
      >
        {isBn ? 'মূল বিষয়বস্তুতে যান' : 'Skip to main content'}
      </a>
      {/* Top Semantic Navigation */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="flex items-center gap-2.5 shrink-0"
            >
              <img
                src="/hsc-logo.svg"
                alt="HSC Ultimate OS logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <div>
                <span className="font-display text-base font-bold tracking-tight block leading-none whitespace-nowrap">
                  HSC ULTIMATE OS
                </span>
                <span className="text-[11px] text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                  {isBn ? 'বাংলাদেশ HSC শিক্ষা প্ল্যাটফর্ম' : 'Bangladesh HSC Study Platform'}
                </span>
              </div>
            </a>

            <nav aria-label="Primary HSC sections" className="hidden lg:flex items-center gap-1 ml-2">
              {[
                { label: isBn ? 'HSC কেন্দ্র' : 'HSC Hub', path: '/hsc' },
                { label: isBn ? 'HSC ২০২৭' : 'HSC 2027', path: '/hsc-2027' },
                { label: isBn ? 'সিলেবাস' : 'Syllabus', path: '/hsc-syllabus' },
                { label: isBn ? 'MCQ অনুশীলন' : 'MCQ Practice', path: '/hsc/mcq' },
                { label: isBn ? 'বোর্ড রেজাল্ট' : 'Board Results', path: '/hsc/board-result' },
                { label: isBn ? 'নোটস ও ব্যবহারিক' : 'Notes & Practicals', path: '/hsc/notes' },
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(link.path);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    route.path === link.path
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {showWebApkDownload && (
              <button
                type="button"
                onClick={() => setDownloadModalOpen(true)}
                aria-label={isBn ? 'Android অ্যাপ ডাউনলোড' : 'Download Android App'}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{isBn ? 'অ্যাপ APK' : 'Get App'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={isBn ? 'Switch to English' : 'বাংলায় দেখুন'}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <span>{isBn ? 'EN' : 'বাংলা'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isBn ? 'থিম পরিবর্তন করুন' : 'Toggle color mode'}
              className="btn-press h-9 w-9 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {darkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              aria-label={isBn ? 'অ্যাকাউন্টে প্রবেশ করুন' : 'Sign In'}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500 whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isBn ? 'প্রবেশ' : 'Sign In'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              aria-label={isBn ? 'অ্যাপে যোগ দিন' : 'Join App'}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm whitespace-nowrap"
            >
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isBn ? 'যোগ দিন' : 'Join App'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-10 space-y-10 focus:outline-none">
        {/* Fast Internal Bilingual Search & Stream Bar */}
        <section
          aria-label={isBn ? 'HSC বিষয় ও নোট অনুসন্ধান' : 'Search HSC subjects, chapters and MCQs'}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-3.5 sm:p-4 space-y-3"
        >
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isBn
                    ? 'খুঁজুন: পদার্থ, রসায়ন, ভেক্টর, ICT, বাংলা, মানবিক, ব্যবহারিক, MCQ...'
                    : 'Search Physics, Chemistry, Bangla, Humanities, Practical, CQ, MCQ...'
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {STREAM_FILTER_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={streamFilter === item.id}
                  onClick={() => setStreamFilter(item.id)}
                  className={`rounded-xl px-2.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    streamFilter === item.id
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-violet-400'
                  }`}
                >
                  {isBn ? item.labelBn : item.labelEn}
                </button>
              ))}
            </div>
          </div>

          {showSearchPanel && (
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3">
              {searchResults.length === 0 ? (
                <p className="text-xs text-zinc-600 dark:text-zinc-400 py-2">
                  {isBn
                    ? 'কোনো ফলাফল পাওয়া যায়নি। অন্য শব্দ বা সকল বিভাগ ফিল্টার চেষ্টা করুন।'
                    : 'No matching HSC guides found. Try clearing filters or searching another subject keyword.'}
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {searchResults.map((res) => (
                    <a
                      key={res.id}
                      href={res.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(res.path);
                      }}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 hover:border-violet-500 transition-colors flex flex-col justify-between gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-violet-600 dark:text-violet-400">
                        <span className="truncate">{isBn ? res.kindBn : res.kindEn}</span>
                        <span className="text-zinc-500 shrink-0">{res.path}</span>
                      </div>
                      <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 line-clamp-1">
                        {isBn ? res.titleBn : res.titleEn}
                      </p>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {isBn ? res.descBn : res.descEn}
                      </p>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* HOMEPAGE */}
        {route.kind === 'home' && (
          <>
            {/* Editorial Hero */}
            <section className="panel-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-10">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-400">
                  {isBn
                    ? 'HSC ২০২৭ বাংলাদেশ · অনলাইন প্রস্তুতি ও একাডেমিক প্ল্যাটফর্ম'
                    : 'HSC 2027 Bangladesh · Online Preparation & Academic OS'}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50">
                  {isBn
                    ? 'বাংলাদেশ HSC-এর পূর্ণাঙ্গ নোট, সিলেবাস ও MCQ অনুশীলন।'
                    : 'Complete Bangladesh HSC Notes, Chapter Guides & MCQ Practice.'}
                </h1>
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
                  {isBn ? (
                    <>
                      বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগের HSC ২০২৬ ও ২০২৭ শিক্ষার্থীদের জন্য নির্মিত। বাংলা-ইংরেজি নোট, ব্যবহারিক শিট ও মক কুইজের মাধ্যমে পড়ুন{' '}
                      <strong>পদার্থবিজ্ঞান ১ম ও ২য় পত্র</strong>, <strong>রসায়ন</strong>,{' '}
                      <strong>উচ্চতর গণিত</strong>, <strong>জীববিজ্ঞান</strong> ও <strong>HSC ICT</strong>।
                    </>
                  ) : (
                    <>
                      Built for Bangladesh Education Board students preparing for HSC 2026 &amp; HSC 2027 across Science, Humanities, and Business Studies. Study{' '}
                      <strong>HSC Physics 1st and 2nd Paper</strong>, <strong>HSC Chemistry</strong>,{' '}
                      <strong>HSC Biology</strong>, <strong>HSC Higher Mathematics</strong>, and{' '}
                      <strong>HSC ICT</strong> with bilingual notes, formula sheets, and interactive mock drills.
                    </>
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className="btn-press inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20"
                  >
                    <span>{isBn ? 'ফ্রি স্টুডেন্ট অ্যাকাউন্ট খুলুন' : 'Start Free HSC Workspace'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="/hsc-syllabus"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/hsc-syllabus');
                    }}
                    className="btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500"
                  >
                    <BookOpen className="h-4 w-4 text-violet-500" />
                    <span>{isBn ? 'HSC সিলেবাস দেখুন' : 'Explore HSC Syllabus'}</span>
                  </a>
                  <a
                    href="/hsc/board-result"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/hsc/board-result');
                    }}
                    className="btn-press inline-flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>{isBn ? 'বোর্ড রেজাল্ট চেক ও PDF' : 'Official Board Results'}</span>
                  </a>
                  {showWebApkDownload && (
                    <button
                      type="button"
                      onClick={() => setDownloadModalOpen(true)}
                      className="btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500"
                    >
                      <Smartphone className="h-4 w-4 text-violet-500" />
                      <span>{isBn ? 'Android অ্যাপ ডাউনলোড (.apk)' : 'Download Android App (.apk)'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 aspect-[16/9] bg-zinc-900">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet="/hsc-students-study-480.webp 480w, /hsc-students-study-768.webp 768w, /hsc-students-study-1080.webp 1080w"
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 480px"
                    />
                    <img
                      src="/hsc-students-study.png"
                      srcSet="/hsc-students-study-480.webp 480w, /hsc-students-study-768.webp 768w, /hsc-students-study-1080.webp 1080w"
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 480px"
                      alt="Bangladeshi HSC students collaborating in a study library"
                      width={1080}
                      height={608}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-sm font-bold">
                      {isBn
                        ? 'NCTB সিলেবাস · ফ্ল্যাশকার্ড ও ৩ডি বিজ্ঞান ল্যাব'
                        : 'NCTB Syllabus · Interactive Flashcards & 3D Science Lab'}
                    </p>
                    <p className="text-xs text-zinc-200 mt-0.5">
                      {isBn
                        ? 'লাইভ স্টাডি রুম, ১৫ MB PDF শেয়ারিং ও AI স্টুডিও ব্যবহার করতে সাইন ইন করুন।'
                        : 'Sign in for live study rooms, 15 MB PDF sharing, and AI Study Studio.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Stream & Exam-Format Hub Matrix (/hsc/* links) */}
            <section className="cv-auto space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight">
                    {isBn ? 'HSC বিভাগ, ১ম-২য় পত্র ও পরীক্ষা কেন্দ্র' : 'HSC Streams, 1st/2nd Paper & Exam Hubs'}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    {isBn
                      ? 'বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা এবং আবশ্যিক বাংলা, ইংরেজি ও ICT-এর ডেডিকেটেড পাতা।'
                      : 'Direct landing pages covering Science, Humanities, Business Studies, CQ rubrics, Practicals, and HSC 2027 planning.'}
                  </p>
                </div>
                <a
                  href="/hsc"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/hsc');
                  }}
                  className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>{isBn ? 'মূল HSC কেন্দ্র খুলুন' : 'Open Central HSC Hub'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {PUBLIC_HSC_HUBS.filter((h) => !h.path.endsWith('/1st-paper') && !h.path.endsWith('/2nd-paper')).map(
                  (hub) => (
                    <a
                      key={hub.path}
                      href={hub.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(hub.path);
                      }}
                      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 hover:border-violet-500 transition-colors flex flex-col justify-between gap-2"
                    >
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400">
                          {isBn ? hub.categoryBn : hub.category}
                        </p>
                        <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-1">
                          {isBn ? hub.badgeBn : hub.badge}
                        </h3>
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                          {isBn ? hub.streamBn : hub.stream}
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 inline-flex items-center gap-1">
                        {isBn ? 'পাতা দেখুন' : 'Open Guide'}
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </a>
                  )
                )}
              </div>

              {/* Dedicated 1st & 2nd Paper Directory (Bangla, English, Physics, Chemistry, Biology, Higher Math) */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {isBn
                      ? '১ম ও ২য় পত্র ডেডিকেটেড পাতা (বাংলা, ইংরেজি ও বিজ্ঞান)'
                      : 'Dedicated 1st & 2nd Paper Hubs (Bangla, English & Science)'}
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                    {isBn ? 'NCTB ১ম ও ২য় পত্র' : 'NCTB Paper-by-Paper'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {PUBLIC_HSC_HUBS.filter((h) => h.path.endsWith('/1st-paper') || h.path.endsWith('/2nd-paper')).map(
                    (paperHub) => (
                      <a
                        key={paperHub.path}
                        href={paperHub.path}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(paperHub.path);
                        }}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 hover:border-violet-500 transition-colors flex items-center justify-between gap-2 text-xs font-medium text-zinc-900 dark:text-zinc-100"
                      >
                        <span className="truncate">{isBn ? paperHub.badgeBn : paperHub.badge}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-violet-500" />
                      </a>
                    )
                  )}
                </div>
              </div>
            </section>

            {/* Public Subject Catalog */}
            <section className="cv-auto space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight">
                    {isBn ? 'HSC বিষয়ভিত্তিক গাইড (বাংলাদেশ শিক্ষাবোর্ড)' : 'HSC Subject Guides (Bangladesh Boards)'}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    {isBn
                      ? 'বিজ্ঞান, ICT, মানবিক ও ব্যবসায় শিক্ষার বিস্তারিত বিষয় নির্দেশিকা।'
                      : 'Explore open study guides across Science, ICT, Humanities, and Business Studies.'}
                  </p>
                </div>
                <a
                  href="/resources/hsc-notes-bangladesh"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resources/hsc-notes-bangladesh');
                  }}
                  className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>{isBn ? 'সকল HSC নোটস দেখুন' : 'Browse all HSC Notes Bangladesh'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PUBLIC_SUBJECTS.map((subj) => (
                  <a
                    key={subj.slug}
                    href={`/subjects/${subj.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/subjects/${subj.slug}`);
                    }}
                    className="card-lift group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 flex flex-col justify-between gap-4 hover:border-violet-500/70"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600 dark:text-zinc-300">
                        <span>{isBn ? subj.streamBn : subj.stream}</span>
                        <span>Code {subj.code}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {isBn ? subj.nameBn : subj.name}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                        {isBn ? subj.overviewBn : subj.overview}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
                      <span>{isBn ? 'বিষয় গাইড খুলুন' : 'Open Subject Guide'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </section>

            {/* Featured Chapters */}
            <section className="cv-auto space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  {isBn ? 'গুরুত্বপূর্ণ HSC অধ্যায় নোট ও সূত্র' : 'High-Yield HSC Chapter Notes & Formulas'}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  {isBn
                    ? 'টপিক বিশ্লেষণ, নির্ভুল সমীকরণ ও বোর্ড সৃজনশীল উত্তর কৌশল।'
                    : 'Topic breakdowns, exact equations, and board exam solving strategies.'}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PUBLIC_CHAPTERS.map((chap) => (
                  <a
                    key={chap.slug}
                    href={`/chapters/${chap.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/chapters/${chap.slug}`);
                    }}
                    className="card-lift group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2.5 hover:border-violet-500/70"
                  >
                    <p className="font-mono text-[11px] font-medium text-violet-600 dark:text-violet-400">
                      {isBn ? chap.paperBn : chap.paper}
                    </p>
                    <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400">
                      {isBn ? chap.titleBn : chap.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {isBn ? chap.summaryBn : chap.summary}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            {/* Public MCQ Practice & Preparation Guides */}
            <section className="cv-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Atom className="h-5 w-5 text-violet-500" />
                  <h2 className="font-display text-lg font-bold">
                    {isBn ? 'পাবলিক HSC MCQ অনুশীলন' : 'Public HSC MCQ Practice'}
                  </h2>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {isBn
                    ? 'তাৎক্ষণিক সমাধান ও ব্যাখ্যাসহ বিজ্ঞান ও ICT বোর্ড-মানের প্রশ্ন।'
                    : 'Interactive board-style questions with instant solutions and scoring across Science and ICT.'}
                </p>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {PUBLIC_MCQ_SETS.map((m) => (
                    <a
                      key={m.slug}
                      href={`/mcq/${m.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/mcq/${m.slug}`);
                      }}
                      className="py-3 flex items-center justify-between gap-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      <span>{isBn ? m.titleBn : m.title}</span>
                      <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300 shrink-0">
                        {m.questions.length} MCQs →
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-emerald-500" />
                  <h2 className="font-display text-lg font-bold">
                    {isBn ? 'প্রস্তুতি গাইড ও রিসোর্স' : 'Study Guides & Resources'}
                  </h2>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {isBn
                    ? 'HSC ২০২৭ রোডম্যাপ, ব্যবহারিক চেকলিস্ট এবং সৃজনশীল (CQ) কৌশল।'
                    : 'Actionable HSC 2027 planning roadmaps, practical checklists, and formula revision workflows.'}
                </p>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {PUBLIC_GUIDES.map((g) => (
                    <a
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/guides/${g.slug}`);
                      }}
                      className="py-3 flex items-center justify-between gap-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      <span className="truncate">{isBn ? g.titleBn : g.title}</span>
                      <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300 shrink-0">
                        {isBn ? g.readingTimeBn : g.readingTime}
                      </span>
                    </a>
                  ))}
                  {PUBLIC_RESOURCES.map((r) => (
                    <a
                      key={r.slug}
                      href={`/resources/${r.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/resources/${r.slug}`);
                      }}
                      className="py-3 flex items-center justify-between gap-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      <span className="truncate">{isBn ? r.titleBn : r.title}</span>
                      <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300 shrink-0">
                        {isBn ? 'রিসোর্স →' : 'Resource →'}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* All 11 Bangladesh Education Boards & Core HSC Tools Directory */}
            <section className="cv-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 p-6 space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold">
                    {isBn
                      ? 'সকল ১১টি বাংলাদেশ শিক্ষা বোর্ড ও গুরুত্বপূর্ণ HSC টুলস'
                      : 'All 11 Bangladesh Education Boards & Core HSC Exam Tools'}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                    {isBn
                      ? 'ঢাকা, চট্টগ্রাম, রাজশাহী, কুমিল্লা, যশোর, সিলেট, বরিশাল, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা ও কারিগরি (BTEB) বোর্ডের HSC ২০২৬ ও ২০২৭ প্রস্তুতি।'
                      : 'Built for HSC 2026 & HSC 2027 candidates under Dhaka, Chattogram, Rajshahi, Cumilla, Jashore, Sylhet, Barishal, Dinajpur, Mymensingh, Madrasah & BTEB.'}
                  </p>
                </div>
                <a
                  href="/hsc/board-result"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/hsc/board-result');
                  }}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>{isBn ? 'লাইভ বোর্ড রেজাল্ট ও মার্কশিট' : 'Live Board Results & Marksheet'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {[
                  {
                    href: '/hsc-2026',
                    labelEn: 'HSC 2026 Final Revision',
                    labelBn: 'HSC ২০২৬ চূড়ান্ত রিভিশন',
                    descEn: 'High-yield CQ clusters, suggestions roadmap & offline revision drills.',
                    descBn: 'সর্বোচ্চ গুরুত্বপূর্ণ CQ অধ্যায়, রুটিন কৌশল ও অফলাইন রিভিশন।',
                  },
                  {
                    href: '/hsc/gpa-calculator',
                    labelEn: 'HSC GPA & Golden A+ Guide',
                    labelBn: 'HSC GPA ও গোল্ডেন A+ নিয়ম',
                    descEn: 'Official 4th-subject bonus formula and separate CQ/MCQ pass rules.',
                    descBn: '৪র্থ বিষয়সহ GPA ৫.০০ হিসাব ও CQ-MCQ-ব্যবহারিক আলাদা পাশ নম্বর।',
                  },
                  {
                    href: '/hsc/cq',
                    labelEn: 'Creative Question (CQ) Blueprint',
                    labelBn: 'সৃজনশীল (CQ) উত্তর কৌশল',
                    descEn: 'Marking rubric for Knowledge, Comprehension, Application & Higher Order.',
                    descBn: 'জ্ঞান, অনুধাবন, প্রয়োগ ও উচ্চতর দক্ষতা প্রশ্নে পূর্ণ নম্বর পাওয়ার কৌশল।',
                  },
                  {
                    href: '/hsc/practical',
                    labelEn: 'HSC Practical Khata & Viva',
                    labelBn: 'ব্যবহারিক খাতা ও ভাইভা গাইড',
                    descEn: '25-mark practical experiment lists, equations & viva prep.',
                    descBn: 'পদার্থ, রসায়ন, জীববিজ্ঞান, উচ্চতর গণিত ও ICT ২৫ নম্বরের ব্যবহারিক।',
                  },
                ].map((card) => (
                  <a
                    key={card.href}
                    href={card.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(card.href);
                    }}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 hover:border-violet-500 transition-colors space-y-1.5"
                  >
                    <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {isBn ? card.labelBn : card.labelEn}
                    </h3>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {isBn ? card.descBn : card.descEn}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            {/* Bilingual Frequently Asked Questions (synced with FAQPage Schema) */}
            <section className="cv-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-violet-500" />
                <h2 className="font-display text-lg font-bold">
                  {isBn
                    ? 'HSC শিক্ষার্থী ও অভিভাবকদের সাধারণ প্রশ্নোত্তর'
                    : 'HSC Bangladesh Platform — Frequently Asked Questions'}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {HOME_FAQS.map((faq) => (
                  <article
                    key={faq.q}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-1.5"
                  >
                    <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {isBn ? faq.qBn : faq.q}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {isBn ? faq.aBn : faq.a}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* /hsc/* DEDICATED HUB & PAPER PAGES */}
        {route.kind === 'hsc_hub' && route.hscHub && (
          <article className="panel-enter space-y-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              {route.breadcrumbs.map((crumb, idx) => {
                const crumbPath = crumb.url.replace(CANONICAL_ORIGIN, '') || '/';
                const isLast = idx === route.breadcrumbs.length - 1;
                return (
                  <span key={crumb.url} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">/</span>}
                    {isLast ? (
                      <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                        {isBn ? crumb.nameBn : crumb.name}
                      </span>
                    ) : (
                      <a
                        href={crumbPath}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(crumbPath);
                        }}
                        className="hover:text-violet-600"
                      >
                        {isBn ? crumb.nameBn : crumb.name}
                      </a>
                    )}
                  </span>
                );
              })}
            </nav>

            <header className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-8 space-y-4">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {isBn ? `${route.hscHub.categoryBn} · ${route.hscHub.streamBn}` : `${route.hscHub.category} · ${route.hscHub.stream}`}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {isBn ? route.hscHub.headingBn : route.hscHub.heading}
              </h1>
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl">
                {isBn ? route.hscHub.leadBn : route.hscHub.lead}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{isBn ? 'ওয়ার্কস্পেসে অনুশীলন করুন' : 'Open Interactive Workspace'}</span>
                </button>
                <a
                  href="/hsc/mcq"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/hsc/mcq');
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold hover:border-violet-500"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-violet-500" />
                  <span>{isBn ? 'পাবলিক MCQ দিন' : 'Try Open MCQ Practice'}</span>
                </a>
              </div>
            </header>

            {route.hscHub.path === '/hsc/board-result' && (
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
                    {isBn ? 'বোর্ড রেজাল্ট পোর্টাল লোড হচ্ছে...' : 'Loading Official Board Result Checker...'}
                  </div>
                }
              >
                <BoardResultPortal isBn={isBn} defaultExam="hsc" />
              </Suspense>
            )}

            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3">
              <h2 className="font-display text-xl font-bold">
                {isBn ? 'সিলেবাস ও নম্বর কাঠামো' : 'NCTB Syllabus & Exam Scope'}
              </h2>
              <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                {(isBn ? route.hscHub.syllabusCoverageBn : route.hscHub.syllabusCoverage).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {route.hscHub.studyHighlights.length > 0 && (
              <section className="grid sm:grid-cols-2 gap-4">
                {route.hscHub.studyHighlights.map((hl) => (
                  <div
                    key={hl.title}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2"
                  >
                    <h2 className="font-display text-base font-bold">
                      {isBn ? hl.titleBn : hl.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {isBn ? hl.detailBn : hl.detail}
                    </p>
                  </div>
                ))}
              </section>
            )}

            <section className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 p-5 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                {isBn ? 'তথ্য ও প্রাপ্যতা নির্দেশিকা' : 'Resource Availability & Official Scope'}
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {isBn ? route.hscHub.availabilityNoteBn : route.hscHub.availabilityNote}
              </p>
            </section>

            {route.hscHub.faqs.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold">
                  {isBn ? 'সাধারণ জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
                </h2>
                <div className="space-y-3">
                  {route.hscHub.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-1.5"
                    >
                      <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                        {isBn ? faq.qBn : faq.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {isBn ? faq.aBn : faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {route.hscHub.relatedLinks.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-lg font-bold">
                  {isBn ? 'সম্পর্কিত HSC গাইডসমূহ' : 'Related HSC Pages'}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {route.hscHub.relatedLinks.map((rl) => (
                    <a
                      key={rl.path}
                      href={rl.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(rl.path);
                      }}
                      className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-semibold hover:border-violet-500"
                    >
                      <span>{isBn ? rl.labelBn : rl.label}</span>
                      <ArrowRight className="h-3 w-3 text-violet-500" />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </article>
        )}

        {/* SUBJECT PAGE */}
        {route.kind === 'subject' && route.subject && (
          <article className="panel-enter space-y-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="hover:text-violet-600"
              >
                {isBn ? 'হোম' : 'Home'}
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {isBn ? route.subject.nameBn : route.subject.name}
              </span>
            </nav>

            <header className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {isBn ? route.subject.streamBn : route.subject.stream} · NCTB Subject Code {route.subject.code}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {isBn ? route.subject.nameBn : route.subject.name}
              </h1>
              <p className="text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200">
                {isBn ? route.subject.headlineBn : route.subject.headline}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                {isBn ? route.subject.overviewBn : route.subject.overview}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={`/mcq/${route.subject.mcqSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/mcq/${route.subject!.mcqSlug}`);
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>{isBn ? 'MCQ অনুশীলন' : 'Practice MCQs'}</span>
                </a>
                <a
                  href={route.subject.hscPath}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(route.subject!.hscPath);
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold hover:border-violet-500"
                >
                  <BookOpen className="h-3.5 w-3.5 text-violet-500" />
                  <span>{isBn ? 'HSC বিস্তারিত কেন্দ্র' : 'Open HSC Subject Hub'}</span>
                </a>
              </div>
            </header>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold">
                {isBn ? 'অন্তর্ভুক্ত বোর্ড পত্রসমূহ' : 'Included Board Papers'}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {(isBn ? route.subject.papersBn : route.subject.papers).map((p) => (
                  <div
                    key={p}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3"
                  >
                    <GraduationCap className="h-5 w-5 text-violet-500 shrink-0" />
                    <span className="text-sm font-semibold">{p}</span>
                  </div>
                ))}
              </div>
            </section>

            {route.subject.featuredChapterSlugs.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold">
                  {isBn ? 'অধ্যায়ভিত্তিক স্টাডি গাইড' : 'Chapter Study Guides'}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {route.subject.featuredChapterSlugs
                    .map((slug) => PUBLIC_CHAPTERS.find((c) => c.slug === slug))
                    .filter((c): c is NonNullable<typeof c> => Boolean(c))
                    .map((c) => (
                      <a
                        key={c.slug}
                        href={`/chapters/${c.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/chapters/${c.slug}`);
                        }}
                        className="card-lift rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2 hover:border-violet-500"
                      >
                        <p className="font-mono text-xs text-violet-600 dark:text-violet-400">
                          {isBn ? c.paperBn : c.paper}
                        </p>
                        <h3 className="font-display text-base font-bold">{isBn ? c.titleBn : c.title}</h3>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">{isBn ? c.summaryBn : c.summary}</p>
                      </a>
                    ))}
                </div>
              </section>
            )}
          </article>
        )}

        {/* CHAPTER PAGE */}
        {route.kind === 'chapter' && route.chapter && (
          <article className="panel-enter space-y-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="hover:text-violet-600"
              >
                {isBn ? 'হোম' : 'Home'}
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={`/subjects/${route.chapter.subjectSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/subjects/${route.chapter!.subjectSlug}`);
                }}
                className="hover:text-violet-600"
              >
                {isBn ? route.chapter.subjectNameBn : route.chapter.subjectName}
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {isBn ? route.chapter.paperBn : route.chapter.paper}
              </span>
            </nav>

            <header className="space-y-3">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {isBn ? route.chapter.paperBn : route.chapter.paper}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {isBn ? route.chapter.titleBn : route.chapter.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
                {isBn ? route.chapter.summaryBn : route.chapter.summary}
              </p>
            </header>

            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold">
                {isBn ? 'সিলেবাসের মূল টপিকসমূহ' : 'Core Syllabus Topics'}
              </h2>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                {(isBn ? route.chapter.keyTopicsBn : route.chapter.keyTopics).map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold">
                {isBn ? 'প্রয়োজনীয় সূত্র ও নিয়মাবলি' : 'Essential Formulas & Laws'}
              </h2>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                {route.chapter.formulas.map((f) => (
                  <div key={f.label} className="p-4 sm:p-5 bg-white dark:bg-zinc-950 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{f.label}</h3>
                      <code className="rounded-lg bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 font-mono text-xs text-violet-700 dark:text-violet-300">
                        {f.expression}
                      </code>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">{f.note}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold">
                {isBn ? 'বোর্ড পরীক্ষার CQ ও MCQ টিপস' : 'Board Exam CQ & MCQ Tips'}
              </h2>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
                {(isBn ? route.chapter.examTipsBn : route.chapter.examTips).map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={`/mcq/${route.chapter.mcqSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/mcq/${route.chapter!.mcqSlug}`);
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  <span>{isBn ? 'অধ্যায়ের MCQ কুইজ দিন' : 'Take Chapter MCQ Quiz'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`/subjects/${route.chapter.subjectSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/subjects/${route.chapter!.subjectSlug}`);
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{isBn ? `${route.chapter.subjectNameBn}-এ ফিরুন` : `Back to ${route.chapter.subjectName}`}</span>
                </a>
              </div>
            </section>
          </article>
        )}

        {/* GUIDE PAGE */}
        {route.kind === 'guide' && route.guide && (
          <article className="panel-enter space-y-6 max-w-3xl">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isBn ? 'সকল HSC স্টাডি গাইড' : 'All HSC Study Guides'}</span>
            </a>

            <header className="space-y-3">
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-300">
                {isBn ? route.guide.readingTimeBn : route.guide.readingTime} · Updated {route.guide.updatedAt}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {isBn ? route.guide.titleBn : route.guide.title}
              </h1>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {isBn ? route.guide.introBn : route.guide.intro}
              </p>
            </header>

            <div className="space-y-6">
              {route.guide.sections.map((sec) => (
                <section
                  key={sec.heading}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3"
                >
                  <h2 className="font-display text-xl font-bold">
                    {isBn ? sec.headingBn : sec.heading}
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {isBn ? sec.bodyBn : sec.body}
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
                    {(isBn ? sec.bulletsBn : sec.bullets).map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        )}

        {/* RESOURCE PAGE */}
        {route.kind === 'resource' && route.resource && (
          <article className="panel-enter space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isBn ? 'হোমে ফিরে যান' : 'Back to Home'}</span>
            </a>

            <header className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {isBn ? route.resource.titleBn : route.resource.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed">
                {isBn ? route.resource.introBn : route.resource.intro}
              </p>
            </header>

            <div className="grid sm:grid-cols-2 gap-4">
              {route.resource.highlights.map((item) => (
                <section
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2"
                >
                  <p className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    {isBn ? item.categoryBn : item.category}
                  </p>
                  <h2 className="font-display text-base font-bold">
                    {isBn ? item.titleBn : item.title}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {isBn ? item.detailBn : item.detail}
                  </p>
                </section>
              ))}
            </div>
          </article>
        )}

        {/* MCQ PAGE */}
        {route.kind === 'mcq' && route.mcq && (
          <section className="panel-enter space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="/hsc/mcq"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/hsc/mcq');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{isBn ? 'সকল MCQ সেট' : 'All HSC MCQ Sets'}</span>
              </a>

              <div className="flex flex-wrap items-center gap-1.5">
                {PUBLIC_MCQ_SETS.map((set) => (
                  <a
                    key={set.slug}
                    href={`/mcq/${set.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/mcq/${set.slug}`);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      set.slug === route.mcq?.slug
                        ? 'bg-violet-600 text-white'
                        : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-400'
                    }`}
                  >
                    {(isBn ? set.subjectNameBn : set.subjectName).replace('HSC ', '')}
                  </a>
                ))}
              </div>
            </div>

            <header className="space-y-2">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {isBn ? `${route.mcq.subjectNameBn} · তাৎক্ষণিক ব্যাখ্যা` : `${route.mcq.subjectName} · Instant Solution Explanations`}
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight">
                {isBn ? route.mcq.titleBn : route.mcq.title}
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {isBn ? route.mcq.introBn : route.mcq.intro}
              </p>
            </header>

            <InteractiveMcqRunner mcq={route.mcq} isBn={isBn} />
          </section>
        )}

        {/* CUSTOM 404 PAGE */}
        {route.kind === 'not_found' && (
          <section className="panel-enter rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-8 sm:p-12 text-center space-y-5 max-w-2xl mx-auto">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              HTTP 404 · {route.path}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {isBn ? 'দুঃখিত, এই HSC পাতাটি পাওয়া যায়নি' : 'HSC Page Not Found (404)'}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isBn
                ? 'আপনি যে ঠিকানাটি খোলার চেষ্টা করছেন তা সরানো হয়েছে বা সঠিক নয়। নিচের লিংক থেকে HSC সিলেবাস, বিষয় গাইড বা MCQ অনুশীলনে ফিরে যান।'
                : 'The study link you requested does not match an active HSC page. Jump straight back into verified HSC subjects, syllabus, or MCQ drills below.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="btn-press rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white"
              >
                {isBn ? 'হোমপেজে যান' : 'Return Home'}
              </a>
              <a
                href="/hsc-syllabus"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/hsc-syllabus');
                }}
                className="btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-semibold"
              >
                {isBn ? 'HSC সিলেবাস' : 'HSC Syllabus'}
              </a>
              <a
                href="/hsc/mcq"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/hsc/mcq');
                }}
                className="btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-semibold"
              >
                {isBn ? 'MCQ অনুশীলন' : 'MCQ Practice'}
              </a>
            </div>
          </section>
        )}

        {/* Public AdSense / Sponsor Placement */}
        <SponsorAdBanner
          placement="feed"
          settings={DEFAULT_MONETIZATION_SETTINGS}
          ads={[]}
          isPro={false}
          appLang={lang}
          compact
          onOpenMonetize={() => onOpenAuth('register')}
        />

        {/* Workspace Call-to-Action Footer Card */}
        <section className="cv-auto rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-600/10 via-indigo-500/5 to-transparent p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <h2 className="font-display text-xl font-bold">
              {isBn ? 'আপনার পূর্ণাঙ্গ HSC স্টাডি ওয়ার্কস্পেস আনলক করুন' : 'Unlock Your Full HSC Student Workspace'}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
              {isBn
                ? 'সাইন ইন করে PDF-থেকে-ফ্ল্যাশকার্ড, ৩ডি বিজ্ঞান ল্যাব, স্টাডি রুম, প্রিন্টযোগ্য PDF প্যাক এবং AI টিউটর ব্যবহার করুন।'
                : 'Sign in to access PDF-to-Flashcard generator, 3D Biology & Physics interactive models, Virtual Study Rooms, and moderated peer groups.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {showWebApkDownload && (
              <button
                type="button"
                onClick={() => setDownloadModalOpen(true)}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{isBn ? 'Android APK ডাউনলোড' : 'Download App (.apk)'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs font-semibold"
            >
              {isBn ? 'সাইন ইন' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="btn-press rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white"
            >
              {isBn ? 'এখনই যোগ দিন' : 'Join Now'}
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 px-4 sm:px-6 text-xs text-zinc-600 dark:text-zinc-300">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-violet-500" />
            <span>
              {isBn
                ? 'HSC Ultimate OS — বাংলাদেশ HSC শিক্ষা প্ল্যাটফর্ম'
                : 'HSC Ultimate OS — Bangladesh HSC Education Platform'}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/hsc-2026"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc-2026');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'HSC ২০২৬ রিভিশন' : 'HSC 2026'}
            </a>
            <a
              href="/hsc-2027"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc-2027');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'HSC ২০২৭ রোডম্যাপ' : 'HSC 2027 Roadmap'}
            </a>
            <a
              href="/hsc-syllabus"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc-syllabus');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'HSC সিলেবাস' : 'HSC Syllabus'}
            </a>
            <a
              href="/hsc/science"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/science');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'HSC বিজ্ঞান' : 'HSC Science'}
            </a>
            <a
              href="/hsc/bangla/1st-paper"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/bangla/1st-paper');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'বাংলা ১ম ও ২য়' : 'Bangla 1st/2nd'}
            </a>
            <a
              href="/hsc/english/1st-paper"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/english/1st-paper');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'ইংরেজি ১ম ও ২য়' : 'English 1st/2nd'}
            </a>
            <a
              href="/hsc/gpa-calculator"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/gpa-calculator');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'HSC GPA গাইড' : 'HSC GPA Rules'}
            </a>
            <a
              href="/hsc/practical"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/practical');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'ব্যবহারিক গাইড' : 'Practical Guides'}
            </a>
            <a
              href="/hsc/resources"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/resources');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'রিসোর্স' : 'Resources'}
            </a>
            <a
              href="/hsc/board-result"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hsc/board-result');
              }}
              className="hover:text-violet-600"
            >
              {isBn ? 'বোর্ড রেজাল্ট' : 'Board Results'}
            </a>
            {showWebApkDownload && (
              <button
                type="button"
                onClick={() => setDownloadModalOpen(true)}
                className="inline-flex items-center gap-1 hover:text-violet-600 font-medium"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>{isBn ? 'Android অ্যাপ (.apk)' : 'Android APK'}</span>
              </button>
            )}
            <a href="/sitemap.xml" className="inline-flex items-center gap-1 hover:text-violet-600">
              <FileText className="h-3.5 w-3.5" />
              <span>Sitemap</span>
            </a>
          </div>
        </div>
      </footer>

      {showWebApkDownload && (
        <Suspense fallback={null}>
          <DownloadAppModal
            open={downloadModalOpen}
            onClose={() => setDownloadModalOpen(false)}
            isBn={isBn}
          />
        </Suspense>
      )}
    </div>
  );
}
