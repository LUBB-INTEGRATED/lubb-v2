// Every public route, written once without the market prefix. Every page lives under its market: /ar-sa/services,
// /en-sa/services (lib/site/markets.ts). Paths only; links from the page being rendered are in links.ts.
import type { MarketId, PageKey } from './markets';
import type { ServiceId, SolutionId } from './types';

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
  about: '/company/about',
  partners: '/company/partners',
  contact: '/company/contact',
  privacy: '/legal/privacy-policy',
  terms: '/legal/terms',
} as const;

export const servicePath = (id: ServiceId) => `/services/${SERVICE_SLUG[id]}`;
export const solutionPath = (id: SolutionId) => `/solutions/${id}`;
export const casePath = (slug: string) => `/case-studies/${slug}`;

/** A route in a market: ('en-sa', '/services') → '/en-sa/services'; ('ar-sa', '/') → '/ar-sa'. */
export function pathIn(market: MarketId, path: string): string {
  return path === '/' ? `/${market}` : `/${market}${path}`;
}

/** The page key a path belongs to, for hasPage checks on links and the language switch. */
export function pageOf(path: string): PageKey {
  const [, a, b] = path.split(/[/#]/);
  if (!a) return 'home';
  if (a === 'services') return b ? 'service' : 'services';
  if (a === 'solutions') return b ? 'solution' : 'solutions';
  if (a === 'case-studies') return b ? 'case' : 'cases';
  if (a === 'packages') return 'packages';
  if (a === 'company') return (b as 'about' | 'partners' | 'contact') ?? 'about';
  if (a === 'legal') return b === 'terms' ? 'terms' : 'privacy';
  return 'home';
}
