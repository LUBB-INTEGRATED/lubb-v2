import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site/config';
import { CASES } from '@/lib/site/content';
import { ROUTES, SOLUTION_IDS, SERVICE_SLUG, casePath, href, servicePath, solutionPath } from '@/lib/site/routes';
import type { ServiceId } from '@/lib/site/types';

// Every page in both languages, each entry carrying its hreflang pair.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const now = new Date();
  const paths: { path: string; priority: number }[] = [
    { path: ROUTES.home, priority: 1 },
    { path: ROUTES.services, priority: 0.9 },
    ...(Object.keys(SERVICE_SLUG) as ServiceId[]).map((id) => ({ path: servicePath(id), priority: 0.9 })),
    { path: ROUTES.packages, priority: 0.8 },
    { path: ROUTES.solutions, priority: 0.8 },
    ...SOLUTION_IDS.map((id) => ({ path: solutionPath(id), priority: 0.8 })),
    { path: ROUTES.cases, priority: 0.8 },
    ...CASES.ar.map((c) => ({ path: casePath(c.slug), priority: 0.7 })),
    { path: ROUTES.about, priority: 0.7 },
    { path: ROUTES.partners, priority: 0.6 },
    { path: ROUTES.contact, priority: 0.8 },
    { path: ROUTES.privacy, priority: 0.2 },
    { path: ROUTES.terms, priority: 0.2 },
  ];
  return paths.flatMap(({ path, priority }) =>
    (['ar', 'en'] as const).map((lang) => ({
      url: `${base}${href(lang, path)}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: lang === 'ar' ? priority : Math.max(0.1, priority - 0.1),
      alternates: { languages: { 'ar-SA': `${base}${href('ar', path)}`, 'en-SA': `${base}${href('en', path)}` } },
    })),
  );
}
