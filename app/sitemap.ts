import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site/config';
import { CASES } from '@/lib/site/content';
import { marketsWith, type PageKey } from '@/lib/site/markets';
import { languageAlternates } from '@/lib/site/meta';
import { ROUTES, SOLUTION_IDS, SERVICE_SLUG, casePath, pathIn, servicePath, solutionPath } from '@/lib/site/routes';
import type { ServiceId } from '@/lib/site/types';

// Every page in every live market that has it, each entry carrying the same hreflang set as the page's own tags
// (languageAlternates), so the two never disagree. The market picker at '/' is the x-default.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const now = new Date();
  const pages: { page: PageKey; path: string; priority: number }[] = [
    { page: 'home', path: ROUTES.home, priority: 1 },
    { page: 'services', path: ROUTES.services, priority: 0.9 },
    ...(Object.keys(SERVICE_SLUG) as ServiceId[]).map((id) => ({ page: 'service' as const, path: servicePath(id), priority: 0.9 })),
    { page: 'packages', path: ROUTES.packages, priority: 0.8 },
    { page: 'solutions', path: ROUTES.solutions, priority: 0.8 },
    ...SOLUTION_IDS.map((id) => ({ page: 'solution' as const, path: solutionPath(id), priority: 0.8 })),
    { page: 'cases', path: ROUTES.cases, priority: 0.8 },
    ...CASES.ar.map((c) => ({ page: 'case' as const, path: casePath(c.slug), priority: 0.7 })),
    { page: 'about', path: ROUTES.about, priority: 0.7 },
    { page: 'partners', path: ROUTES.partners, priority: 0.6 },
    { page: 'contact', path: ROUTES.contact, priority: 0.8 },
    { page: 'privacy', path: ROUTES.privacy, priority: 0.2 },
    { page: 'terms', path: ROUTES.terms, priority: 0.2 },
  ];
  const picker: MetadataRoute.Sitemap[number] = {
    url: base,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages: languageAlternates('home', '/') },
  };
  return [
    picker,
    ...pages.flatMap(({ page, path, priority }) =>
      marketsWith(page).map((m) => ({
        url: `${base}${pathIn(m.id, path)}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority,
        alternates: { languages: languageAlternates(page, path) },
      })),
    ),
  ];
}
