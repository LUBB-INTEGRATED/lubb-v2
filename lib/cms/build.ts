// The site's content for one market: the text in the code with the published changes laid over it. Pure functions, so
// the site, the admin and the tests get the same answer.
import type { HomeCopy } from '@/components/home/copy';
import type { ClientLogo, WorkItem } from '@/components/home/clients';
import type { HomeStory } from '@/components/home/story';
import type { Labels } from '@/lib/site/chrome';
import { pageOf } from '@/lib/site/routes';
import { MARKETS, MARKET_IDS, type Market, type MarketId, type Markets, type PageKey } from '@/lib/site/markets';
import type { PackagesPage } from '@/lib/site/content/packages';
import type { AboutPage, CaseHub, CaseStudy, ContactPage, HubPage, LegalPage, PartnersPage, ServiceId, ServicePage, SolutionId, SolutionPage } from '@/lib/site/types';
import { ALWAYS_PAGES, PAGE_SECTIONS, caseSlugs, docFor, textParts, type CasePlaces, type CaseShared, type CaseText, type CommonText, type Doc, type HomeText, type MarketShared, type Overrides, type Section, type Settings } from './docs';
import { check, isOptional, resolveOrder, type Field } from './fields';

export type { Overrides } from './docs';

/** Lays one part's changes over a base. A section the page could not render safely (written before the page changed
 *  shape, or put there by hand) is skipped, so the page falls back to what it had. null removes an optional section. */
export function overlay(fields: Record<string, Field>, base: Section, changes: Section | undefined, where: string): Section {
  if (!changes) return base;
  const out = { ...base };
  for (const [key, value] of Object.entries(changes)) {
    const f = fields[key];
    if (!f) continue;
    if (value === null) {
      if (isOptional(f)) delete out[key];
      continue;
    }
    const issue = check(f, value).find((i) => i.level !== 'content');
    if (issue) console.error(`[cms] ${where}.${key} skipped: ${issue.message} (${issue.path.join('.')})`);
    else out[key] = value;
  }
  return out;
}

/** A document's text as one market reads it: its language, then its own wording where it has any. */
export function textFor(doc: Doc, o: Overrides, market: Pick<Market, 'id' | 'lang' | 'country'>): Section {
  return textParts(market).reduce((base, part) => overlay(doc.text ?? {}, base, o[doc.id]?.[part], `${doc.id}/${part}`), doc.defaults[market.lang] ?? {});
}

export const sharedFor = (doc: Doc, o: Overrides): Section => overlay(doc.shared ?? {}, doc.defaults.shared ?? {}, o[doc.id]?.shared, `${doc.id}/shared`);

export function buildMarkets(o: Overrides): Markets {
  return Object.fromEntries(
    MARKET_IDS.map((id) => {
      const s = sharedFor(docFor(`market/${id}`, o)!, o) as MarketShared;
      const chosen = new Set<string>([...ALWAYS_PAGES, ...s.pages, ...(s.pages.includes('cases') ? ['case'] : [])]);
      const sections = Object.fromEntries(
        Object.entries(s.sections ?? {}).map(([page, placed]) => [page, resolveOrder(PAGE_SECTIONS[page as PageKey] ?? [], placed).filter((p) => p.on).map((p) => p.id)]),
      );
      const prices = Object.fromEntries(Object.entries(s.prices ?? {}).flatMap(([service, tiers]) => Object.entries(tiers ?? {}).map(([tier, price]) => [`${service}.${tier}`, price])));
      const market: Market = {
        ...MARKETS[id],
        published: s.published,
        whatsapp: s.whatsapp,
        pages: MARKETS[id].pages.filter((p) => chosen.has(p)),
        ...(Object.keys(sections).length ? { sections } : {}),
        ...(Object.keys(prices).length ? { prices } : {}),
      };
      return [id, market];
    }),
  ) as Markets;
}

export type Site = {
  market: Market;
  markets: Markets;
  /** WhatsApp number for this market, digits only */
  whatsapp: string;
  socials: Settings['socials'];
  copy: HomeCopy;
  story: HomeStory;
  labels: Labels;
  solutionNames: Record<SolutionId, string>;
  service: (id: ServiceId) => ServicePage;
  solution: (id: SolutionId) => SolutionPage;
  servicesHub: HubPage;
  solutionsHub: HubPage;
  caseHub: CaseHub;
  packages: PackagesPage;
  about: AboutPage;
  contact: ContactPage;
  partners: PartnersPage;
  privacy: LegalPage;
  terms: LegalPage;
  /** the case studies that have a page, in order */
  cases: CaseStudy[];
  /** the homepage's logo wall and selected work */
  clients: ClientLogo[];
  work: WorkItem[];
  /** a project's screen and logo, wherever it appears */
  shotOf: (slug: string) => WorkItem | undefined;
  logoOf: (slug: string) => ClientLogo | undefined;
  /** whether a market has the page at this path (a project may be written in one language only) */
  has: (market: MarketId, path: string) => boolean;
};

export function buildSite(o: Overrides, id: MarketId): Site {
  const markets = buildMarkets(o);
  const market = markets[id];
  const text = <T>(doc: string) => textFor(docFor(doc)!, o, market) as T;
  const common = text<CommonText>('common');
  const home = text<HomeText>('home');
  const settings = sharedFor(docFor('settings')!, o) as Settings;

  const projects = new Map(
    caseSlugs(o).flatMap((slug) => {
      const doc = docFor(`case/${slug}`, o);
      if (!doc) return [];
      const s = sharedFor(doc, o) as CaseShared;
      const t = textFor(doc, o, market) as CaseText;
      // Written in one language only: it has no page in the other until it does.
      const written = Boolean(s.client && s.services?.length && t.meta && t.sector && t.market && t.delivered?.length && t.story?.length);
      const study: CaseStudy = { slug, client: s.client, meta: t.meta, sector: t.sector, market: t.market, services: s.services, delivered: t.delivered, story: t.story, url: s.url };
      const shot: WorkItem | undefined = s.shot && { slug, client: s.client, kind: t.kind ?? t.sector, image: s.shot.src, small: s.shot.small, w: s.shot.w, h: s.shot.h };
      const logo: ClientLogo | undefined = s.logo && { slug, name: s.client, logo: s.logo.src, w: s.logo.w, h: s.logo.h, dark: s.lightLogo };
      return written ? [[slug, { study, shot, logo }] as const] : [];
    }),
  );
  const placesDoc = docFor('case-places', o)!;
  const places = sharedFor(placesDoc, o) as CasePlaces;
  const options = caseSlugs(o).map((s) => ({ id: s, label: s }));
  const shown = (list: keyof CasePlaces) => resolveOrder(options, places[list]).flatMap((p) => (p.on && projects.has(p.id) ? [projects.get(p.id)!] : []));
  const cases = market.pages.includes('case') ? shown('cases').map((p) => p.study) : [];
  const live = new Set(cases.map((c) => c.slug));
  const has = (other: MarketId, path: string): boolean => {
    const page = pageOf(path);
    if (!markets[other].pages.includes(page)) return false;
    if (page !== 'case') return true;
    const slug = path.split('/').pop()!;
    return other === id ? live.has(slug) : buildSite(o, other).cases.some((c) => c.slug === slug);
  };

  return {
    market,
    markets,
    whatsapp: market.whatsapp ?? settings.whatsapp,
    socials: settings.socials,
    copy: { lang: market.lang, dir: market.dir, ...common, ...home },
    story: home,
    labels: common.labels,
    solutionNames: common.solutionNames,
    service: (sid) => ({ id: sid, slug: '', ...text<Omit<ServicePage, 'id' | 'slug'>>(`service/${sid}`) }),
    solution: (sid) => ({ id: sid, slug: sid, ...text<Omit<SolutionPage, 'id' | 'slug'>>(`solution/${sid}`) }),
    get servicesHub() { return text<HubPage>('services'); },
    get solutionsHub() { return text<HubPage>('solutions'); },
    get caseHub() { return text<CaseHub>('case-studies'); },
    get packages() { return text<PackagesPage>('packages'); },
    get about() { return text<AboutPage>('about'); },
    get contact() { return text<ContactPage>('contact'); },
    get partners() { return text<PartnersPage>('technologies'); },
    get privacy() { return text<LegalPage>('privacy'); },
    get terms() { return text<LegalPage>('terms'); },
    cases,
    clients: shown('wall').flatMap((p) => (p.logo ? [p.logo] : [])),
    // A homepage row links to the project's page, so it shows only while that page does.
    work: shown('home').flatMap((p) => (p.shot && live.has(p.study.slug) ? [p.shot] : [])),
    shotOf: (slug) => projects.get(slug)?.shot,
    logoOf: (slug) => projects.get(slug)?.logo,
    has,
  };
}
