// Every public route, written once without the language prefix. Arabic lives at the root, English under /en.
import type { Lang, ServiceId, SolutionId } from './types';

export const SERVICE_SLUG: Record<ServiceId, string> = {
  web: 'web-platforms',
  erp: 'erp-transformation',
  automation: 'operations-automation',
  cloud: 'it-cloud',
  brand: 'brand-creative',
  marketing: 'marketing-content',
  video: 'visual-production',
  photo: 'photography-studio',
};

export const SOLUTION_IDS: SolutionId[] = ['scale-ups', 'ecommerce', 'enterprise'];

export const ROUTES = {
  home: '/',
  services: '/services',
  solutions: '/solutions',
  packages: '/packages',
  cases: '/case-studies',
  knowledge: '/knowledge-hub',
  about: '/company/about',
  partners: '/company/partners',
  contact: '/company/contact',
  privacy: '/legal/privacy-policy',
  terms: '/legal/terms',
} as const;

export const servicePath = (id: ServiceId) => `/services/${SERVICE_SLUG[id]}`;
export const solutionPath = (id: SolutionId) => `/solutions/${id}`;
export const casePath = (slug: string) => `/case-studies/${slug}`;

/** A route in a language: '/services' → '/services' (ar) or '/en/services' (en). */
export function href(lang: Lang, path: string): string {
  if (lang === 'ar') return path;
  return path === '/' ? '/en' : `/en${path}`;
}

/** The same page in the other language. */
export function otherLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}
