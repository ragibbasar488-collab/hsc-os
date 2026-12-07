import {
  CANONICAL_ORIGIN,
  PUBLIC_CHAPTERS,
  PUBLIC_GUIDES,
  PUBLIC_HSC_HUBS,
  PUBLIC_MCQ_SETS,
  PUBLIC_RESOURCES,
  PUBLIC_SUBJECTS,
  escapeHtmlText,
  isPrivateNoIndexRoute,
  matchPublicSeoRoute,
  normalizePathname,
  type SitemapEntry,
} from '../data/publicSeoCatalog.ts';

export { CANONICAL_ORIGIN, isPrivateNoIndexRoute, matchPublicSeoRoute };

export interface DynamicPublicRouteEntry extends SitemapEntry {
  path: string;
}

function resolveOrigin(origin?: string): string {
  const raw = (origin || CANONICAL_ORIGIN).trim().replace(/\/+$/, '');
  return raw || CANONICAL_ORIGIN;
}

export function buildCanonicalSeoUrl(pathname: string, origin = CANONICAL_ORIGIN): string {
  const normalized = normalizePathname(pathname);
  const baseOrigin = resolveOrigin(origin);
  return normalized === '/' ? `${baseOrigin}/` : `${baseOrigin}${normalized}`;
}

export function getPublicEducationalRoutes(origin = CANONICAL_ORIGIN): DynamicPublicRouteEntry[] {
  const baseOrigin = resolveOrigin(origin);
  const candidates: Array<{ path: string; changefreq: SitemapEntry['changefreq']; priority: string }> = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
  ];

  for (const hub of PUBLIC_HSC_HUBS) {
    candidates.push({
      path: hub.path,
      changefreq:
        hub.path === '/hsc/board-result' || hub.category === 'Core Hub' ? 'weekly' : 'monthly',
      priority:
        hub.path === '/hsc/board-result' || hub.category === 'Core Hub'
          ? '0.95'
          : hub.category === 'Subject Hub'
            ? '0.9'
            : '0.85',
    });
  }

  for (const subj of PUBLIC_SUBJECTS) {
    candidates.push({
      path: `/subjects/${subj.slug}`,
      changefreq: 'monthly',
      priority: '0.85',
    });
  }

  for (const chap of PUBLIC_CHAPTERS) {
    candidates.push({
      path: `/chapters/${chap.slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    });
  }

  for (const guide of PUBLIC_GUIDES) {
    candidates.push({
      path: `/guides/${guide.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  for (const res of PUBLIC_RESOURCES) {
    candidates.push({
      path: `/resources/${res.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  for (const mcq of PUBLIC_MCQ_SETS) {
    candidates.push({
      path: `/mcq/${mcq.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  const seen = new Set<string>();
  const resolved: DynamicPublicRouteEntry[] = [];

  for (const item of candidates) {
    const normalizedPath = normalizePathname(item.path);
    if (isPrivateNoIndexRoute(normalizedPath)) continue;
    if (seen.has(normalizedPath)) continue;
    seen.add(normalizedPath);

    const loc = buildCanonicalSeoUrl(normalizedPath, baseOrigin);
    if (loc.includes('.run.app')) continue;

    resolved.push({
      path: normalizedPath,
      loc,
      changefreq: item.changefreq,
      priority: item.priority,
    });
  }

  return resolved;
}

export function getPublicSeoUrls(origin = CANONICAL_ORIGIN): string[] {
  return getPublicEducationalRoutes(origin).map((entry) => entry.loc);
}

export function generateSitemapXml(
  origin = CANONICAL_ORIGIN,
  lastMod = new Date().toISOString().split('T')[0]
): string {
  const entries = getPublicEducationalRoutes(origin);
  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeHtmlText(entry.loc)}</loc>
    <lastmod>${escapeHtmlText(lastMod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

export function generateRobotsTxt(origin = CANONICAL_ORIGIN): string {
  const baseOrigin = resolveOrigin(origin);
  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /hsc',
    'Allow: /hsc/',
    'Allow: /hsc/board-result',
    'Allow: /hsc-2027',
    'Allow: /hsc-syllabus',
    'Allow: /subjects/',
    'Allow: /chapters/',
    'Allow: /resources/',
    'Allow: /guides/',
    'Allow: /mcq/',
    'Disallow: /api/',
    'Disallow: /admin',
    'Disallow: /dashboard',
    'Disallow: /messages',
    'Disallow: /profile',
    'Disallow: /directory',
    'Disallow: /monetize',
    'Disallow: /login',
    'Disallow: /signup',
    '',
    `Sitemap: ${baseOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}
