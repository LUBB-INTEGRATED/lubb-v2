import type { MetadataRoute } from 'next';
import { buildSite } from '@/lib/cms/build';
import { caseSlugs } from '@/lib/cms/docs';
import { loadCms } from '@/lib/cms/load';
import { SITE_CONFIG } from '@/lib/site/config';
import { DEFAULT_MARKET, publishedMarkets } from '@/lib/site/markets';
import { languageAlternates } from '@/lib/site/hreflang';
import { ROUTES, SERVICE_SLUG, SOLUTION_IDS, casePath, pathIn, servicePath, solutionPath } from '@/lib/site/routes';
import type { ServiceId } from '@/lib/site/types';

// Every page in every live market that has it, each entry carrying the same hreflang set as the page's own tags
// (languageAlternates), so the two never disagree. '/' redirects to the main market and is not listed.
// lastModified is the moment the page's own text was last published in the admin. A page never edited there has none:
// Google ignores the dates of a site that stamps every page with the build time.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { docs, at } = await loadCms(false);
  const s = buildSite(docs, DEFAULT_MARKET);
  const pages: { doc: string; path: string; priority: number }[] = [
    { doc: 'home', path: ROUTES.home, priority: 1 },
    { doc: 'services', path: ROUTES.services, priority: 0.9 },
    ...(Object.keys(SERVICE_SLUG) as ServiceId[]).map((id) => ({ doc: `service/${id}`, path: servicePath(id), priority: 0.9 })),
    { doc: 'packages', path: ROUTES.packages, priority: 0.8 },
    { doc: 'solutions', path: ROUTES.solutions, priority: 0.8 },
    ...SOLUTION_IDS.map((id) => ({ doc: `solution/${id}`, path: solutionPath(id), priority: 0.8 })),
    { doc: 'case-studies', path: ROUTES.cases, priority: 0.8 },
    ...caseSlugs(docs).map((slug) => ({ doc: `case/${slug}`, path: casePath(slug), priority: 0.7 })),
    { doc: 'about', path: ROUTES.about, priority: 0.7 },
    { doc: 'technologies', path: ROUTES.partners, priority: 0.6 },
    { doc: 'contact', path: ROUTES.contact, priority: 0.8 },
    { doc: 'privacy', path: ROUTES.privacy, priority: 0.2 },
    { doc: 'terms', path: ROUTES.terms, priority: 0.2 },
  ];
  return pages.flatMap(({ doc, path, priority }) =>
    publishedMarkets(s.markets)
      .filter((m) => s.has(m.id, path))
      .map((m) => ({
        url: `${SITE_CONFIG.url}${pathIn(m.id, path)}`,
        ...(at[doc] ? { lastModified: new Date(at[doc]) } : {}),
        changeFrequency: 'monthly' as const,
        priority,
        alternates: { languages: languageAlternates(s, path) },
      })),
  );
}
