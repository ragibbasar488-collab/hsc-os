import { BookOpen, ExternalLink, FileText, Globe, Youtube } from 'lucide-react';
import { useState } from 'react';
import { validateSafeExternalUrl } from '../lib/api';

interface EducationResource {
  title: string;
  detail: string;
  url: string;
  category: 'Official Bangladesh' | 'Learning';
  icon: typeof BookOpen;
}

const RAW_RESOURCES: EducationResource[] = [
  {
    title: 'National Curriculum & Textbook Board (NCTB)',
    detail: 'Official national curriculum, HSC textbooks, and curriculum circulars.',
    url: 'https://nctb.gov.bd/',
    category: 'Official Bangladesh',
    icon: BookOpen,
  },
  {
    title: 'Education Board Bangladesh',
    detail: 'Board exam results, official notices, and central board portal.',
    url: 'https://educationboard.gov.bd/',
    category: 'Official Bangladesh',
    icon: Globe,
  },
  {
    title: 'Ministry of Education (SHED)',
    detail: 'Secondary & Higher Education Division circulars and academic calendar updates.',
    url: 'https://moedu.gov.bd/',
    category: 'Official Bangladesh',
    icon: FileText,
  },
  {
    title: 'Khan Academy',
    detail: 'Free interactive practice and concept videos across Physics, Chemistry, Math, Biology, and Economics.',
    url: 'https://www.khanacademy.org/',
    category: 'Learning',
    icon: Youtube,
  },
];

export function ResourceLibraryView() {
  const [filter, setFilter] = useState<'All' | 'Official Bangladesh' | 'Learning'>('All');

  const safeResources = RAW_RESOURCES.map((item) => ({
    ...item,
    safeUrl: validateSafeExternalUrl(item.url),
  })).filter(
    (item): item is EducationResource & { safeUrl: string } =>
      Boolean(item.safeUrl) && (filter === 'All' || item.category === filter)
  );

  return (
    <div className="p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-violet-500">Learn and explore</p>
          <h1 className="mt-1 font-display text-2xl font-bold">Resource Library</h1>
          <p className="mt-1.5 text-sm text-zinc-500 max-w-2xl">
            Verified starting links to official Bangladesh education portals and open study platforms. You can also share PDF notes, DOCX/PPTX slides, and links directly inside Study Chat or the Feed.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs">
          {(['All', 'Official Bangladesh', 'Learning'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                filter === tab
                  ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {safeResources.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
          No verified resources match this filter.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {safeResources.map(({ title, detail, safeUrl, category, icon: Icon }) => (
            <a
              key={title}
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 hover:border-violet-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 group-hover:text-violet-500">
                  {category}
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
              <h2 className="mt-4 font-display font-bold text-zinc-950 dark:text-zinc-50">{title}</h2>
              <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{detail}</p>
              <span className="mt-3 block break-all text-xs text-sky-600 dark:text-sky-400">{safeUrl}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
