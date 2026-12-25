// Every document the admin can edit: its fields, and the text in the code it starts from.
//
// A document's data is { part: { section: value } }. Parts are the languages ('ar', 'en'), a market that words
// something its own way ('en-nl', on top of 'en'), and 'shared' for what no language changes (prices, pictures, order).
// Only sections someone changed are stored; the rest come from the code (lib/cms/build.ts merges them).
//
// To make a new page type editable, describe it here. The admin, the checks and the site read this list.
import type { HomeCopy } from '@/components/home/copy';
import { HOME_COPY } from '@/components/home/copy';
import { HOME_STORY, type HomeStory } from '@/components/home/story';
import { CLIENTS, WORK } from '@/components/home/clients';
import { CHROME, type Labels } from '@/lib/site/chrome';
import {
  ABOUT,
  CASES,
  CASE_HUB,
  CONTACT,
  PACKAGES,
  PARTNERS,
  PRIVACY,
  SERVICES_HUB,
  SERVICE_PAGES,
  SOLUTIONS,
  SOLUTIONS_HUB,
  TERMS,
} from '@/lib/site/content';
import type { PackagesPage } from '@/lib/site/content/packages';
import { WHATSAPP_NUMBER, SOCIALS } from '@/lib/site/contact';
import { CORE_PAGES, MARKETS, MARKET_IDS, type Market, type MarketId, type PageKey } from '@/lib/site/markets';
import { SOLUTION_NAMES } from '@/lib/site/names';
import { ROUTES, SOLUTION_IDS, casePath, servicePath, solutionPath } from '@/lib/site/routes';
import type {
  AboutPage,
  CaseHub,
  CaseStudy,
  ContactPage,
  HubPage,
  Lang,
  LegalPage,
  PartnersPage,
  ServiceId,
  ServicePage,
  SolutionId,
  SolutionPage,
} from '@/lib/site/types';
import type { Field, Img, Option, Placed } from './fields';
import { textParts, type Doc, type DocData, type DocGroup, type Overrides, type Section } from './parts';

export * from './parts';

/** Every key of a content type must have a field; TypeScript refuses a description that forgets one. */
type Fields<T, Skip extends PropertyKey = never> = { [K in Exclude<keyof T, Skip>]-?: Field };

/* ---------------------------------------------------------------- reusable fields */

const line = (label: string, o: Partial<Extract<Field, { t: 'text' }>> = {}): Field => ({ t: 'text', label, ...o });
const para = (label: string, o: Partial<Extract<Field, { t: 'text' }>> = {}): Field => ({ t: 'text', label, long: true, ...o });
const group = (label: string, fields: Record<string, Field>, o: { optional?: boolean; hint?: string } = {}): Field => ({ t: 'group', label, fields, ...o });
const list = (label: string, noun: string, item: Field, o: { min?: number; max?: number; hint?: string } = {}): Field => ({ t: 'list', label, noun, item, ...o });

const heading: Field = { t: 'heading', label: 'Heading' };
const item = group('', { title: line('Title'), text: para('Text', { optional: true }) });
const items = (label: string, noun: string, o: { min?: number; max?: number } = { min: 1 }) => list(label, noun, item, o);

const meta = group('Google result', {
  title: line('Title', { max: 120, count: [30, 60], hint: 'The blue line in Google' }),
  description: para('Description', { max: 320, count: [70, 160], hint: 'The two lines under it' }),
});
const hero = group('Top of the page', {
  h1: { t: 'heading', label: 'Main heading' },
  lead: para('Opening paragraph'),
  secondary: group('Second button', { label: line('Label'), href: { t: 'link', label: 'Goes to' } }, { optional: true }),
});
const guide = group(
  'Guide',
  {
    h2: heading,
    lead: para('Opening line', { optional: true }),
    items: list('Articles', 'article', group('', { title: line('Question or title'), text: list('Paragraphs', 'paragraph', para(''), { min: 1 }) }), { min: 1 }),
  },
  { optional: true, hint: 'Longer answers, read by visitors, Google and AI search. Each paragraph should make sense on its own.' },
);
const faqItems = list('Questions', 'question', group('', { q: line('Question'), a: para('Answer') }), { min: 1 });
const faq = (optional = false) => group('Questions and answers', { h2: heading, items: faqItems }, { optional });
const close = group('Closing section', { h2: heading, text: para('Text') });
const statement = (label: string) => group(label, { h2: heading, text: para('Text') });
const groups = (label: string, optional = false) =>
  group(label, { h2: heading, items: list('Groups', 'group', group('', { title: line('Title'), text: para('Text', { optional: true }), items: list('Lines', 'line', line(''), { min: 1 }) }), { min: 1 }) }, { optional });

const SERVICE_OPTIONS: Option[] = (Object.keys(SERVICE_PAGES) as ServiceId[]).map((id) => ({ id, label: SERVICE_PAGES[id].en.name }));
const service: Field = { t: 'choice', label: 'Service', options: SERVICE_OPTIONS };
const services = (label: string): Field => ({ t: 'choices', label, options: SERVICE_OPTIONS, min: 1 });

/* ---------------------------------------------------------------- page descriptions */

const servicePage = {
  meta,
  name: line('Short name', { hint: 'In lists, breadcrumbs and WhatsApp messages' }),
  hero,
  pain: statement('The problem'),
  offer: group('What we build', { h2: heading, lead: para('Opening line', { optional: true }), items: items('Offers', 'offer') }),
  tiers: group(
    'Packages',
    {
      h2: heading,
      lead: para('Opening line', { optional: true }),
      note: para('Note under the list', { optional: true }),
      items: list('Packages', 'package', group('', { id: { t: 'key' }, code: line('Code', { optional: true }), title: line('Name'), text: para('What it includes', { optional: true }) }), { min: 1 }),
    },
    { optional: true, hint: 'Prices are set per market, under Markets and prices.' },
  ),
  groups: groups('Capability lists', true),
  stack: group('Tools', { h2: heading, items: list('Names', 'name', line(''), { min: 1 }) }, { optional: true }),
  guide,
  faq: faq(),
  related: services('Related services'),
  close,
} satisfies Fields<ServicePage, 'id' | 'slug'>;

const solutionPage = {
  meta,
  name: line('Short name'),
  who: para('Who it is for', { hint: 'One line, shown in the list of solutions' }),
  hero,
  challenges: group('What slows them down', { h2: heading, items: items('Challenges', 'challenge') }),
  answer: statement('Our answer'),
  services: group('Services to start with', { h2: heading, items: list('Services', 'service', group('', { id: service, why: para('Why they need it') }), { min: 1 }) }),
  path: group('The path', { h2: heading, steps: items('Steps', 'step') }),
  stack: group(
    'Platforms we connect',
    { h2: heading, groups: list('Groups', 'group', group('', { title: line('Title'), text: para('Text', { optional: true }), items: list('Names', 'name', line(''), { min: 1 }) }), { min: 1 }) },
    { optional: true },
  ),
  guide,
  faq: faq(),
  close,
} satisfies Fields<SolutionPage, 'id' | 'slug'>;

const hubPage = {
  meta,
  hero,
  method: group('How we work', { h2: heading, steps: items('Steps', 'step') }),
  compare: group(
    'Comparison table',
    {
      h2: heading,
      cols: { t: 'tuple', label: 'Column titles', items: [line('The usual way'), line('LUBB')] },
      rows: list('Rows', 'row', { t: 'tuple', label: '', items: [line('What is compared'), para('The usual way'), para('LUBB')] }, { min: 1 }),
    },
    { optional: true },
  ),
  guide,
  faq: faq(true),
  close,
} satisfies Fields<HubPage>;

const caseHub = { meta, hero, guide, faq: faq(true), close } satisfies Fields<CaseHub>;

const packagesPage = {
  meta,
  hero,
  pain: statement('The problem'),
  how: group('How pricing works', { h2: heading, lead: para('Opening line'), steps: items('Steps', 'step') }),
  families: list('Package families', 'family', group('', { id: service, h2: heading, lead: para('Opening line') }), {
    min: 1,
    hint: 'The packages themselves are edited on each service. A service without packages shows nothing here.',
  }),
  custom: group('Priced per project', { h2: heading, lead: para('Opening line'), ids: services('Services') }),
  cost: group('What sets the cost', { h2: heading, lead: para('Opening line'), items: items('Points', 'point') }),
  labels: group('Small labels', { ask: line('Ask about this package'), details: line('Full service details'), price: line('Price') }),
  faq: faq(),
  close,
} satisfies Fields<PackagesPage>;

const aboutPage = {
  meta,
  hero,
  name: group('The name', { h2: heading, text: list('Paragraphs', 'paragraph', para(''), { min: 1 }) }),
  values: group('Values', { h2: heading, items: items('Values', 'value') }),
  model: statement('How we are set up'),
  markets: group('Where we work', { h2: heading, items: items('Markets', 'market') }),
  guide,
  faq: faq(true),
  close,
} satisfies Fields<AboutPage>;

const contactPage = {
  meta,
  h1: { t: 'heading', label: 'Main heading' },
  lead: para('Opening paragraph'),
  next: group('What happens next', { h2: heading, steps: items('Steps', 'step') }),
  faq: faq(),
} satisfies Fields<ContactPage>;

const partnersPage = {
  meta,
  hero,
  why: statement('Why these technologies'),
  groups: groups('Technologies'),
  benefit: group('What you get', { h2: heading, items: items('Benefits', 'benefit') }),
  faq: faq(true),
  close,
} satisfies Fields<PartnersPage>;

const legalPage = {
  meta,
  h1: line('Main heading'),
  updated: line('Last updated', { hint: 'As visitors read it: December 2026' }),
  intro: para('Introduction'),
  sections: list('Sections', 'section', group('', { h2: line('Heading'), body: list('Paragraphs', 'paragraph', para(''), { min: 1 }) }), { min: 1 }),
} satisfies Fields<LegalPage>;

/** Text every page shares: header, footer, booking form, small labels. */
export type CommonText = Pick<HomeCopy, 'skip' | 'nav' | 'city' | 'book' | 'replyNote' | 'whatsapp' | 'form' | 'booking' | 'footer'> & {
  solutionNames: Record<SolutionId, string>;
  labels: Labels;
};
export type HomeText = Omit<HomeCopy, 'lang' | 'dir' | keyof CommonText> & HomeStory;

const commonText = {
  whatsapp: group('WhatsApp buttons', { label: line('Button'), short: line('Short button (header)') }),
  replyNote: line('Reply promise', { hint: 'Next to the buttons: "Reply within 4 business hours"' }),
  book: line('Form button'),
  city: line('City', { hint: 'In the header clock and the footer' }),
  form: group('Form introduction', { link: line('Link to the form'), head: line('Question'), lead: para('Text') }),
  booking: group('Booking section and form', {
    h2: heading,
    lead: para('Text'),
    fields: group('Field names', {
      name: line('Name'),
      company: line('Company'),
      email: line('Email'),
      whatsapp: line('WhatsApp'),
      stage: line('Company stage'),
      service: line('Service'),
      description: line('Description'),
      optional: line('"Optional"'),
    }),
    stages: list('Company stages', 'stage', line('', { max: 60 }), { min: 2, max: 8 }),
    serviceUnsure: line('"Not sure yet"'),
    choose: line('"Choose"'),
    submit: line('Send button'),
    sending: line('While sending'),
    sent: line('After sending'),
    sentNext: line('After sending, second line'),
    failed: line('If sending fails'),
    errors: group('When a field is wrong', {
      name: line('Name'),
      company: line('Company'),
      email: line('Email'),
      whatsapp: line('WhatsApp'),
      stage: line('Company stage'),
      service: line('Service'),
    }),
  }),
  footer: group('Footer', {
    tag: { t: 'heading', label: 'Closing line' },
    line: line('Company line'),
    contact: line('"Contact" heading'),
    follow: line('"Follow us" heading'),
    privacy: line('Privacy link'),
    terms: line('Terms link'),
    rights: line('Rights'),
  }),
  labels: group('Menu and small labels', {
    home: line('Home'),
    solutions: line('Solutions'),
    services: line('Services'),
    packages: line('Packages'),
    allPackages: line('All packages'),
    cases: line('Case studies'),
    partners: line('Technologies'),
    about: line('About'),
    contact: line('Contact'),
    company: line('Company'),
    legal: line('Legal'),
    crumbs: line('Breadcrumb (screen readers)'),
    related: line('Related services'),
    workIn: line('Work in this service'),
    servicesFor: line('Case study: services'),
    delivered: line('Case study: what we delivered'),
    visit: line('Case study: visit the site'),
    nextCase: line('Case study: next'),
    sector: line('Case study: sector'),
    market: line('Case study: market'),
    updated: line('Legal pages: last updated'),
    compareUs: line('Comparison table: our column'),
  } satisfies Fields<Labels>),
  solutionNames: group('Solution names in menus', Object.fromEntries(SOLUTION_IDS.map((id) => [id, line(SOLUTION_NAMES.en[id])]))),
  nav: group('Screen reader labels', { menu: line('Menu'), close: line('Close menu'), home: line('Logo') }),
  skip: line('Skip link', { hint: 'For keyboard users' }),
} satisfies Fields<CommonText>;

const homeText = {
  meta,
  hero: group('Top of the page', {
    h1a: line('Main heading, first line'),
    h1b: line('Main heading, second line (highlighted)'),
    lead: para('Opening paragraph'),
    secondary: line('Second button'),
    rowLabel: line('Services row (screen readers)'),
  }),
  clients: group('Client logos', { h2: heading, lead: para('Text'), next: line('Last tile') }),
  bridge: line('The problem: question'),
  manifesto: group('The problem: answer', { before: para('Text before'), strong: line('Emphasised words'), after: line('Text after', { hint: 'Often just the full stop' }) }),
  about: group('What is LUBB', {
    h2: heading,
    answer: list('Paragraphs', 'paragraph', para(''), { min: 2, max: 3, hint: 'The first one is quoted on its own by AI search, so it must be a complete answer.' }),
    facts: list('Facts', 'fact', group('', { k: line('Name'), v: line('Value') }), { min: 1, max: 8 }),
  }),
  aboutLink: line('Button to the about page'),
  services: group('Services', {
    h2: heading,
    lead: para('Text'),
    items: list('Services', 'service', group('', { id: { t: 'key', ids: SERVICE_OPTIONS.map((o) => o.id) }, short: line('Short name', { hint: 'Footer and case studies' }), title: line('Title'), text: para('Text') }), {
      min: SERVICE_OPTIONS.length,
      max: SERVICE_OPTIONS.length,
      hint: 'Used across the site: service lists, footer and booking form.',
    }),
  }),
  allServices: line('Link to all services'),
  packagesLink: line('Link to packages'),
  solutions: group('Solutions', { h2: heading, lead: para('Text') }),
  assistant: group('AI assistant', {
    h2: heading,
    lead: para('Text'),
    cta: line('Button'),
    window: line('Chat: name'),
    windowSub: line('Chat: under the name'),
    u1: line('Chat: first request'),
    a1: line('Chat: first answer'),
    invoice: line('Chat: document name'),
    u2: line('Chat: second request'),
    a2: line('Chat: second answer'),
  }),
  assistantMore: line('Link under the assistant'),
  work: group('Selected work', { h2: heading, lead: para('Text') }),
  allWork: line('Link to all work'),
  process: group('How we work', {
    h2: heading,
    steps: list('Steps', 'step', group('', { title: line('Title'), text: para('Text') }), { min: 3, max: 3 }),
    v1: group('Picture for step 1', { title: line('Title'), msg: para('Message'), time: line('Time'), status: line('Status') }),
    v2: group('Picture for step 2', { title: line('Title'), days: list('Days', 'day', line(''), { min: 5, max: 5 }), slots: list('Times', 'time', line(''), { min: 3, max: 3 }), picked: line('Chosen time') }),
    v3: group('Picture for step 3', { title: line('Title'), parts: list('Lines', 'line', line(''), { min: 5, max: 5 }) }),
  }),
  faq: faq(),
} satisfies Fields<HomeText>;

/* ---------------------------------------------------------------- what the code starts from */

const pick = (o: object, keys: string[]): Section => Object.fromEntries(keys.flatMap((k) => ((o as Section)[k] === undefined ? [] : [[k, (o as Section)[k]]])));
const both = (fields: Record<string, Field>, source: (lang: Lang) => object): DocData => ({ ar: pick(source('ar'), Object.keys(fields)), en: pick(source('en'), Object.keys(fields)) });

const page = (id: string, title: string, g: DocGroup, key: PageKey, path: string, fields: Record<string, Field>, source: Record<Lang, object>): Doc => ({
  id,
  title,
  group: g,
  page: key,
  path,
  text: fields,
  defaults: both(fields, (l) => source[l]),
});

const PAGES: Doc[] = [
  page('home', 'Homepage', 'pages', 'home', ROUTES.home, homeText, { ar: { ...HOME_COPY.ar, ...HOME_STORY.ar }, en: { ...HOME_COPY.en, ...HOME_STORY.en } }),
  page('services', 'All services', 'pages', 'services', ROUTES.services, hubPage, SERVICES_HUB),
  page('packages', 'Packages', 'pages', 'packages', ROUTES.packages, packagesPage, PACKAGES),
  page('solutions', 'All solutions', 'pages', 'solutions', ROUTES.solutions, hubPage, SOLUTIONS_HUB),
  page('case-studies', 'All case studies', 'pages', 'cases', ROUTES.cases, caseHub, CASE_HUB),
  page('about', 'About', 'pages', 'about', ROUTES.about, aboutPage, ABOUT),
  page('technologies', 'Technologies', 'pages', 'partners', ROUTES.partners, partnersPage, PARTNERS),
  page('contact', 'Contact', 'pages', 'contact', ROUTES.contact, contactPage, CONTACT),
  ...(Object.keys(SERVICE_PAGES) as ServiceId[]).map((id) => page(`service/${id}`, SERVICE_PAGES[id].en.name, 'services', 'service', servicePath(id), servicePage, SERVICE_PAGES[id])),
  ...SOLUTION_IDS.map((id) => page(`solution/${id}`, SOLUTION_NAMES.en[id], 'solutions', 'solution', solutionPath(id), solutionPage, SOLUTIONS[id])),
  page('privacy', 'Privacy policy', 'legal', 'privacy', ROUTES.privacy, legalPage, PRIVACY),
  page('terms', 'Terms and conditions', 'legal', 'terms', ROUTES.terms, legalPage, TERMS),
];

const COMMON: Doc = {
  id: 'common',
  title: 'Header, footer and form',
  group: 'site',
  page: 'home',
  path: ROUTES.home,
  hint: 'Text that appears on every page.',
  text: commonText,
  defaults: both(commonText, (l) => ({ ...HOME_COPY[l], solutionNames: SOLUTION_NAMES[l], labels: CHROME[l] })),
};

export type Settings = { whatsapp: string; socials: { name: string; href: string }[] };

const SETTINGS: Doc = {
  id: 'settings',
  title: 'WhatsApp and social accounts',
  group: 'site',
  page: 'home',
  path: ROUTES.home,
  shared: {
    whatsapp: line('WhatsApp number', { digits: true, hint: 'Digits only, with the country code: 966544400598. A market can have its own.' }),
    socials: list('Social accounts', 'account', group('', { name: line('Name'), href: { t: 'url', label: 'Address' } }), { max: 8 }),
  } satisfies Fields<Settings>,
  defaults: { shared: { whatsapp: WHATSAPP_NUMBER, socials: SOCIALS } satisfies Settings },
};

/* ---------------------------------------------------------------- case studies */

export type CaseShared = { client: string; services: ServiceId[]; url?: string; shot?: Img; logo?: Img; lightLogo: boolean };
export type CaseText = Pick<CaseStudy, 'meta' | 'sector' | 'market' | 'delivered' | 'story'> & { kind?: string };

const caseShared = {
  client: line('Client name', { hint: 'As the client writes it', max: 80 }),
  services: services('What we did for them'),
  url: { t: 'url', label: 'Live site', optional: true, hint: 'Only if it is public' },
  shot: { t: 'image', label: 'Screen', optional: true, hint: 'A real screen of the work, landscape, 1600 px wide or more' },
  logo: { t: 'image', label: 'Logo', optional: true, hint: 'With a transparent background' },
  lightLogo: { t: 'toggle', label: 'The logo has its own dark background' },
} satisfies Fields<CaseShared>;

const caseText = {
  meta,
  kind: line('What it was', { optional: true, hint: 'A few words, next to the screen on the homepage: Bilingual website' }),
  sector: line('Sector'),
  market: line('Market', { hint: 'Where the client works' }),
  delivered: list('What we delivered', 'line', para(''), { min: 1, max: 8 }),
  story: list('The story', 'paragraph', para(''), { min: 1, max: 6 }),
} satisfies Fields<CaseText>;

/** The case studies that ship with the code, in their order. */
export const CODE_CASES = CASES.ar.map((c) => c.slug);

const caseDefaults = (slug: string): DocData => {
  const c = CASES.en.find((x) => x.slug === slug);
  if (!c) return { shared: { lightLogo: false } };
  const w = WORK.find((x) => x.slug === slug);
  const l = CLIENTS.find((x) => x.slug === slug);
  const text = (lang: Lang) => ({ ...CASES[lang].find((x) => x.slug === slug)!, kind: w?.kind[lang] });
  return {
    shared: pick(
      {
        client: c.client,
        services: c.services,
        url: c.url,
        shot: w && { src: w.image, small: w.image.replace(/\.webp$/, '-800.webp'), w: w.w, h: w.h },
        logo: l && { src: l.logo, w: l.w, h: l.h },
        lightLogo: l?.dark ?? false,
      } satisfies CaseShared,
      Object.keys(caseShared),
    ),
    ...both(caseText, text),
  };
};

const caseDoc = (slug: string, data?: DocData): Doc => {
  const defaults = caseDefaults(slug);
  const name = data?.shared?.client ?? defaults.shared?.client;
  return { id: `case/${slug}`, title: typeof name === 'string' && name ? name : slug, group: 'cases', page: 'case', path: casePath(slug), shared: caseShared, text: caseText, defaults };
};

/** Every case study: the ones in the code, then the ones added in the admin. */
export const caseSlugs = (o: Overrides): string[] => [
  ...CODE_CASES,
  ...Object.keys(o)
    .filter((id) => id.startsWith('case/'))
    .map((id) => id.slice(5))
    .filter((s) => !CODE_CASES.includes(s))
    .sort(),
];

export type CasePlaces = { cases: Placed[]; wall: Placed[]; home: Placed[] };

const casePlaces = (o: Overrides): Doc => {
  const options = caseSlugs(o).map((s) => ({ id: s, label: caseDoc(s, o[`case/${s}`]).title }));
  const on = (slugs: string[]) => [...slugs.map((id) => ({ id, on: true })), ...CODE_CASES.filter((s) => !slugs.includes(s)).map((id) => ({ id, on: false }))];
  return {
    id: 'case-places',
    title: 'Where projects appear',
    group: 'cases',
    page: 'home',
    path: ROUTES.home,
    hint: 'A new project is added at the end of each list once it is published. Hiding it from the first list takes its page off the site.',
    shared: {
      cases: { t: 'order', label: 'Case studies page', options },
      wall: { t: 'order', label: 'Client logos on the homepage', hint: 'Only projects with a logo show', options },
      home: { t: 'order', label: 'Selected work on the homepage', hint: 'Only projects with a screen show', options },
    } satisfies Fields<CasePlaces>,
    defaults: {
      shared: {
        cases: on(CODE_CASES),
        wall: on(CLIENTS.map((c) => c.slug)),
        home: on(WORK.map((w) => w.slug)),
      } satisfies CasePlaces,
    },
  };
};

/* ---------------------------------------------------------------- markets */

/** Each page's sections, by the ids the views give them (components/pages/views.tsx, components/home/HomePage.tsx).
 *  Pinned ones hold the page together: the lists a hub exists for, and the form every "book" button jumps to. */
const pin = (id: string, label: string): Option => ({ id, label, pinned: true });
const opt = (id: string, label: string): Option => ({ id, label });
export const PAGE_SECTIONS: Partial<Record<PageKey, Option[]>> = {
  home: [opt('clients', 'Client logos'), opt('manifesto', 'The problem'), opt('what', 'What is LUBB'), pin('services', 'Services'), opt('solutions', 'Solutions'), opt('assistant', 'AI assistant'), opt('work', 'Selected work'), opt('process', 'How we work'), opt('faq', 'Questions'), pin('booking', 'Booking')],
  services: [pin('list', 'Services'), opt('method', 'How we work'), opt('compare', 'Comparison'), opt('guide', 'Guide'), opt('faq', 'Questions'), pin('close', 'Booking')],
  service: [opt('pain', 'The problem'), pin('offer', 'What we build'), opt('tiers', 'Packages'), opt('groups', 'Capability lists'), opt('stack', 'Tools'), opt('guide', 'Guide'), opt('work', 'Work in this service'), opt('faq', 'Questions'), opt('related', 'Related services'), pin('close', 'Booking')],
  packages: [opt('pain', 'The problem'), pin('how', 'How pricing works'), opt('web', 'Website packages'), opt('erp', 'ERP packages'), opt('marketing', 'Marketing packages'), opt('brand', 'Brand packages'), opt('custom', 'Priced per project'), opt('cost', 'What sets the cost'), opt('faq', 'Questions'), pin('close', 'Booking')],
  solutions: [pin('list', 'Solutions'), opt('method', 'How we choose'), opt('compare', 'Comparison'), opt('guide', 'Guide'), opt('faq', 'Questions'), pin('close', 'Booking')],
  solution: [pin('challenges', 'What slows them down'), opt('answer', 'Our answer'), opt('services', 'Services to start with'), opt('path', 'The path'), opt('stack', 'Platforms'), opt('guide', 'Guide'), opt('faq', 'Questions'), pin('close', 'Booking')],
  cases: [pin('list', 'Projects'), opt('guide', 'Guide'), opt('faq', 'Questions'), pin('close', 'Booking')],
  about: [opt('name', 'The name'), pin('values', 'Values'), opt('model', 'How we are set up'), opt('markets', 'Where we work'), opt('guide', 'Guide'), opt('faq', 'Questions'), pin('close', 'Booking')],
  partners: [opt('why', 'Why these technologies'), pin('groups', 'Technologies'), opt('benefit', 'What you get'), opt('faq', 'Questions'), pin('close', 'Booking')],
  contact: [pin('booking', 'Booking'), opt('next', 'What happens next'), opt('faq', 'Questions')],
};

/** Pages a market can leave out. The rest are the site itself: menus, legal links and booking point at them. */
const OPTIONAL_PAGES: Option[] = [
  { id: 'packages', label: 'Packages' },
  { id: 'cases', label: 'Case studies' },
  { id: 'partners', label: 'Technologies' },
  { id: 'about', label: 'About' },
];
const PAGE_LABEL: Partial<Record<PageKey, string>> = { home: 'Homepage', services: 'All services', service: 'Each service', packages: 'Packages', solutions: 'All solutions', solution: 'Each solution', cases: 'Case studies', about: 'About', partners: 'Technologies', contact: 'Contact' };

export type MarketShared = {
  published: boolean;
  whatsapp?: string;
  pages: string[];
  prices?: Partial<Record<ServiceId, Record<string, string>>>;
  sections?: Partial<Record<PageKey, Placed[]>>;
};

const marketDoc = (id: MarketId, o: Overrides): Doc => {
  const m = MARKETS[id];
  const prices = (Object.keys(SERVICE_PAGES) as ServiceId[]).flatMap((sid): [string, Field][] => {
    const src = textParts(m).map((p) => o[`service/${sid}`]?.[p]?.tiers).filter((t) => t !== undefined).pop();
    const tiers = (src === undefined ? SERVICE_PAGES[sid][m.lang].tiers : src) as ServicePage['tiers'] | null;
    if (!tiers?.items?.length) return [];
    return [[sid, group(SERVICE_PAGES[sid].en.name, Object.fromEntries(tiers.items.map((t) => [t.id, line(t.title, { optional: true, max: 80 })])), { optional: true })]];
  });
  const shared = {
    published: { t: 'toggle', label: 'On the site', hint: 'Off: its pages do not exist for visitors or Google. Turn it on once its prices, offers and contact are real.' },
    whatsapp: line('Its own WhatsApp number', { optional: true, digits: true, hint: 'Digits only, with the country code. Empty: the main number.' }),
    pages: { t: 'choices', label: 'Optional pages', hint: 'The other pages are always there.', options: OPTIONAL_PAGES },
    prices: group('Package prices', Object.fromEntries(prices), { optional: true, hint: `As visitors read it, in ${m.currency}, set for this market rather than converted. Empty: no price shows.` }),
    sections: group(
      'Sections on each page',
      Object.fromEntries(Object.entries(PAGE_SECTIONS).map(([k, options]) => [k, { t: 'order', label: PAGE_LABEL[k as PageKey] ?? k, options, optional: true } as Field])),
      { optional: true, hint: 'Reorder or hide sections in this market only.' },
    ),
  } satisfies Fields<MarketShared>;
  return {
    id: `market/${id}`,
    title: m.label,
    group: 'markets',
    page: 'home',
    path: ROUTES.home,
    shared,
    defaults: { shared: { published: m.published, pages: OPTIONAL_PAGES.map((p) => p.id).filter((p) => m.pages.includes(p as PageKey)) } satisfies MarketShared },
  };
};

export const OPTIONAL_PAGE_IDS = OPTIONAL_PAGES.map((p) => p.id);
export const ALWAYS_PAGES = CORE_PAGES.filter((p) => !OPTIONAL_PAGE_IDS.includes(p) && p !== 'case');

/* ---------------------------------------------------------------- the list */

const FIXED = [COMMON, SETTINGS, ...PAGES];
const FIXED_BY_ID = new Map(FIXED.map((d) => [d.id, d]));
const CASE_ID = /^case\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** One document's description. `o`: the documents as they stand, because a price list follows the packages and the
 *  project lists follow the projects. */
export function docFor(id: string, o: Overrides = {}): Doc | undefined {
  if (FIXED_BY_ID.has(id)) return FIXED_BY_ID.get(id);
  if (id === 'case-places') return casePlaces(o);
  if (CASE_ID.test(id) && id.length <= 60) return caseDoc(id.slice(5), o[id]);
  const market = MARKET_IDS.find((m) => `market/${m}` === id);
  return market && marketDoc(market, o);
}

/** Every document, in the order the admin lists them. */
export const allDocs = (o: Overrides = {}): Doc[] => [
  ...FIXED,
  casePlaces(o),
  ...caseSlugs(o).map((s) => caseDoc(s, o[`case/${s}`])),
  ...MARKET_IDS.map((id) => marketDoc(id, o)),
];
