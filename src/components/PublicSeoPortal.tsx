import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileText,
  GraduationCap,
  HelpCircle,
  LogIn,
  Moon,
  Sparkles,
  Sun,
  UserPlus,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  PUBLIC_CHAPTERS,
  PUBLIC_GUIDES,
  PUBLIC_MCQ_SETS,
  PUBLIC_RESOURCES,
  PUBLIC_SUBJECTS,
  buildJsonLdGraph,
  matchPublicSeoRoute,
  type PublicMcqSet,
  type ResolvedSeoRoute,
} from '../data/publicSeoCatalog';

interface PublicSeoPortalProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenAuth: (initialMode?: 'login' | 'register') => void;
}

function updateClientHeadTags(route: ResolvedSeoRoute) {
  if (typeof document === 'undefined') return;
  document.title = route.title;

  const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  upsertMeta('name', 'description', route.description);
  upsertMeta('name', 'keywords', route.keywords.join(', '));
  upsertMeta('name', 'robots', 'index, follow');
  upsertMeta('property', 'og:title', route.title);
  upsertMeta('property', 'og:description', route.description);
  upsertMeta('property', 'og:url', route.canonicalUrl);
  upsertMeta('name', 'twitter:title', route.title);
  upsertMeta('name', 'twitter:description', route.description);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = route.canonicalUrl;

  let jsonLd = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (!jsonLd) {
    jsonLd = document.createElement('script');
    jsonLd.type = 'application/ld+json';
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(buildJsonLdGraph(route));
}

function InteractiveMcqRunner({ mcq }: { mcq: PublicMcqSet }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setAnswers({});
  }, [mcq.slug]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = mcq.questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-3">
        <div className="text-xs text-zinc-600 dark:text-zinc-300">
          Answered{' '}
          <strong className="font-mono tabular-nums text-zinc-950 dark:text-zinc-50">
            {answeredCount}/{mcq.questions.length}
          </strong>{' '}
          · Score:{' '}
          <strong className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
            {correctCount}/{mcq.questions.length}
          </strong>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="btn-press rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Reset Quiz
          </button>
        )}
      </div>

      <div className="space-y-4">
        {mcq.questions.map((item, qIdx) => {
          const picked = answers[item.id];
          const hasAnswered = typeof picked === 'number';
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-3"
            >
              <h2 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
                {qIdx + 1}. {item.question}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, optIdx) => {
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
                      key={opt}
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
                  <strong>Explanation:</strong> {item.explanation}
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

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = useMemo(
    () => matchPublicSeoRoute(pathname) || matchPublicSeoRoute('/')!,
    [pathname]
  );

  useEffect(() => {
    updateClientHeadTags(route);
  }, [route]);

  const navigate = useCallback((nextPath: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setPathname(nextPath);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col">
      {/* Top Semantic Navigation */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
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
                className="h-9 w-9 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
              />
              <div>
                <span className="font-display text-base font-bold tracking-tight block leading-none whitespace-nowrap">
                  HSC ULTIMATE OS
                </span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                  Bangladesh HSC Study Platform
                </span>
              </div>
            </a>

            <nav aria-label="Primary HSC sections" className="hidden lg:flex items-center gap-1 ml-2">
              {[
                { label: 'Subjects', path: '/subjects/hsc-physics-1st-2nd-paper' },
                { label: 'Chapters', path: '/chapters/physics-vector' },
                { label: 'HSC 2027 Guide', path: '/guides/hsc-2027-bangladesh-preparation' },
                { label: 'MCQ Practice', path: '/mcq/physics' },
                { label: 'Notes & Practicals', path: '/resources/hsc-notes-bangladesh' },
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
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle color mode"
              className="btn-press h-9 w-9 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500 whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm whitespace-nowrap"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Join App</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-12">
        {route.kind === 'home' && (
          <>
            {/* Editorial Hero */}
            <section className="panel-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-10">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                  HSC 2027 Bangladesh · Online Preparation &amp; Academic OS
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50">
                  Complete Bangladesh HSC Notes, Chapter Guides &amp; MCQ Practice.
                </h1>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                  Built for Bangladesh Education Board students preparing for HSC 2026 &amp; HSC 2027 across Science, Humanities, and Business Studies. Study{' '}
                  <strong>HSC Physics 1st and 2nd Paper</strong>, <strong>HSC Chemistry</strong>,{' '}
                  <strong>HSC Biology</strong>, <strong>HSC Higher Mathematics</strong>, and{' '}
                  <strong>HSC ICT</strong> with bilingual notes, formula sheets, and interactive mock drills.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className="btn-press inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20"
                  >
                    <span>Start Free HSC Workspace</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="/mcq/physics"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/mcq/physics');
                    }}
                    className="btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500"
                  >
                    <HelpCircle className="h-4 w-4 text-violet-500" />
                    <span>Try HSC MCQ Practice</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 aspect-[4/3] bg-zinc-900">
                  <img
                    src="/hsc-students-study.png"
                    alt="Bangladeshi HSC students collaborating in a study library"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-sm font-bold">
                      NCTB Syllabus · Interactive Flashcards &amp; 3D Science Lab
                    </p>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      Sign in for live study rooms, 15 MB PDF sharing, and AI Study Studio.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Public Subject Catalog */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight">
                    HSC Subject Guides (Bangladesh Boards)
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    Explore open study guides across Science, ICT, Humanities, and Business Studies.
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
                  <span>Browse all HSC Notes Bangladesh</span>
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
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                        <span>{subj.stream}</span>
                        <span>Code {subj.code}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {subj.name}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                        {subj.overview}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
                      <span>Open Subject Guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </section>

            {/* Featured Chapters */}
            <section className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  High-Yield HSC Chapter Notes &amp; Formulas
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Topic breakdowns, exact equations, and board exam solving strategies.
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
                      {chap.paper}
                    </p>
                    <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400">
                      {chap.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {chap.summary}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            {/* Public MCQ Practice & Preparation Guides */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Atom className="h-5 w-5 text-violet-500" />
                  <h2 className="font-display text-lg font-bold">Public HSC MCQ Practice</h2>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Interactive board-style questions with instant solutions and scoring across Science and ICT.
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
                      <span>{m.title}</span>
                      <span className="font-mono text-xs text-zinc-500">
                        {m.questions.length} MCQs →
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-emerald-500" />
                  <h2 className="font-display text-lg font-bold">Study Guides &amp; Resources</h2>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Actionable HSC 2027 planning roadmaps, practical checklists, and formula revision workflows.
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
                      <span className="truncate">{g.title}</span>
                      <span className="font-mono text-xs text-zinc-500 shrink-0">{g.readingTime}</span>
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
                      <span className="truncate">{r.title}</span>
                      <span className="font-mono text-xs text-zinc-500 shrink-0">Resource →</span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {route.kind === 'subject' && route.subject && (
          <article className="panel-enter space-y-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="hover:text-violet-600"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{route.subject.name}</span>
            </nav>

            <header className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {route.subject.stream} · NCTB Subject Code {route.subject.code}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {route.subject.name}
              </h1>
              <p className="text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200">
                {route.subject.headline}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                {route.subject.overview}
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
                  <span>Practice MCQs</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold hover:border-violet-500"
                >
                  <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                  <span>Open AI Tutor &amp; 3D Labs in App</span>
                </button>
              </div>
            </header>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold">Included Board Papers</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {route.subject.papers.map((p) => (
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
                <h2 className="font-display text-xl font-bold">Chapter Study Guides</h2>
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
                        <p className="font-mono text-xs text-violet-600 dark:text-violet-400">{c.paper}</p>
                        <h3 className="font-display text-base font-bold">{c.title}</h3>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">{c.summary}</p>
                      </a>
                    ))}
                </div>
              </section>
            )}
          </article>
        )}

        {route.kind === 'chapter' && route.chapter && (
          <article className="panel-enter space-y-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="hover:text-violet-600"
              >
                Home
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
                {route.chapter.subjectName}
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{route.chapter.paper}</span>
            </nav>

            <header className="space-y-3">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {route.chapter.paper}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {route.chapter.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
                {route.chapter.summary}
              </p>
            </header>

            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold">Core Syllabus Topics</h2>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                {route.chapter.keyTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold">Essential Formulas &amp; Laws</h2>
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
              <h2 className="font-display text-lg font-bold">Board Exam CQ &amp; MCQ Tips</h2>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
                {route.chapter.examTips.map((tip) => (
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
                  <span>Take Chapter MCQ Quiz</span>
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
                  <span>Back to {route.chapter.subjectName}</span>
                </a>
              </div>
            </section>
          </article>
        )}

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
              <span>All HSC Study Guides</span>
            </a>

            <header className="space-y-3">
              <p className="font-mono text-xs text-zinc-500">
                {route.guide.readingTime} · Updated {route.guide.updatedAt}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {route.guide.title}
              </h1>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {route.guide.intro}
              </p>
            </header>

            <div className="space-y-6">
              {route.guide.sections.map((sec) => (
                <section
                  key={sec.heading}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3"
                >
                  <h2 className="font-display text-xl font-bold">{sec.heading}</h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{sec.body}</p>
                  <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        )}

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
              <span>Back to Home</span>
            </a>

            <header className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {route.resource.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed">
                {route.resource.intro}
              </p>
            </header>

            <div className="grid sm:grid-cols-2 gap-4">
              {route.resource.highlights.map((item) => (
                <section
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2"
                >
                  <p className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    {item.category}
                  </p>
                  <h2 className="font-display text-base font-bold">{item.title}</h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.detail}</p>
                </section>
              ))}
            </div>
          </article>
        )}

        {route.kind === 'mcq' && route.mcq && (
          <section className="panel-enter space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All HSC Study Pages</span>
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
                    {set.subjectName.replace('HSC ', '')}
                  </a>
                ))}
              </div>
            </div>

            <header className="space-y-2">
              <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                {route.mcq.subjectName} · Instant Solution Explanations
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight">{route.mcq.title}</h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{route.mcq.intro}</p>
            </header>

            <InteractiveMcqRunner mcq={route.mcq} />
          </section>
        )}

        {/* Workspace Call-to-Action Footer Card */}
        <section className="rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-600/10 via-indigo-500/5 to-transparent p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <h2 className="font-display text-xl font-bold">
              Unlock Your Full HSC Student Workspace
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
              Sign in to access PDF-to-Flashcard generator, 3D Biology &amp; Physics interactive models, Virtual Study Rooms, and moderated peer groups.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs font-semibold"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="btn-press rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white"
            >
              Join Now
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 px-4 sm:px-6 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-violet-500" />
            <span>HSC Ultimate OS — Bangladesh HSC Education Platform</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/guides/hsc-2027-bangladesh-preparation"
              onClick={(e) => {
                e.preventDefault();
                navigate('/guides/hsc-2027-bangladesh-preparation');
              }}
              className="hover:text-violet-600"
            >
              HSC 2027 Roadmap
            </a>
            <a
              href="/resources/hsc-practical-guides"
              onClick={(e) => {
                e.preventDefault();
                navigate('/resources/hsc-practical-guides');
              }}
              className="hover:text-violet-600"
            >
              Practical Guides
            </a>
            <a href="/sitemap.xml" className="inline-flex items-center gap-1 hover:text-violet-600">
              <FileText className="h-3.5 w-3.5" />
              <span>Sitemap</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
