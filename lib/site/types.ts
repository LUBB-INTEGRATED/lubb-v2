// Content shapes for every inner page. One object per page per language; templates in components/pages render them.
// Rules for anyone writing content (PRODUCT.md): proof or silence. No invented clients, figures, people, quotes,
// certifications, prices, addresses or registration numbers. ZATCA / PDPL: "built with the requirements in mind", never
// "certified" or "fully compliant". Arabic is written natively (Saudi B2B, direct), not translated from English.

export type Lang = 'ar' | 'en';

export type ServiceId = 'web' | 'erp' | 'automation' | 'cloud' | 'brand' | 'marketing' | 'video' | 'photo';
export type SolutionId = 'scale-ups' | 'ecommerce' | 'enterprise';

/** A heading with one word or phrase that is lit (gradient). `acc` must occur verbatim inside `text`, or be omitted. */
export type Heading = { text: string; acc?: string };

export type Item = { title: string; text?: string };
export type Faq = { q: string; a: string };
export type Group = { title: string; text?: string; items: string[] };

export type Meta = { title: string; description: string };

/** Long-form answers to the questions buyers research before they call: each item is a question-like title and
 * one or two paragraphs. Read by people, Google and AI search, so each paragraph must stand on its own. */
export type Guide = { h2: Heading; lead?: string; items: { title: string; text: string[] }[] };

export type Hero = {
  h1: Heading;
  lead: string;
  /** optional secondary link: label + in-page anchor ('#offer') or a site route key */
  secondary?: { label: string; href: string };
};

/** A named package. `id` never changes: a market's price for the package is stored under it (lib/site/markets.ts). */
export type Tier = Item & { id: string; code?: string };

/** A full service page (/services/[slug]). Sections render in this order; optional ones are skipped. */
export type ServicePage = {
  id: ServiceId;
  slug: string; // web-platforms, erp-transformation, …
  meta: Meta;
  name: string; // short service name used in lists and breadcrumbs
  hero: Hero;
  /** the pain: one big statement and a paragraph */
  pain: { h2: Heading; text: string };
  /** what we build: 3–6 offerings */
  offer: { h2: Heading; lead?: string; items: Item[] };
  /** optional named packages / tiers / modules (no prices) */
  tiers?: { h2: Heading; lead?: string; note?: string; items: Tier[] };
  /** optional grouped capability lists (e.g. networks / data centres / hosting …) */
  groups?: { h2: Heading; items: Group[] };
  /** optional tools / stack names, plain text */
  stack?: { h2: Heading; items: string[] };
  guide?: Guide;
  faq: { h2: Heading; items: Faq[] };
  /** related service ids, 2–3 */
  related: ServiceId[];
  close: { h2: Heading; text: string };
};

export type SolutionPage = {
  id: SolutionId;
  slug: SolutionId;
  meta: Meta;
  name: string;
  /** one line describing who this is for (shown in the hub) */
  who: string;
  hero: Hero;
  challenges: { h2: Heading; items: Item[] };
  answer: { h2: Heading; text: string };
  services: { h2: Heading; items: { id: ServiceId; why: string }[] };
  path: { h2: Heading; steps: Item[] };
  /** optional plain-text platform / integration names */
  stack?: { h2: Heading; groups: Group[] };
  guide?: Guide;
  faq: { h2: Heading; items: Faq[] };
  close: { h2: Heading; text: string };
};

export type HubPage = {
  meta: Meta;
  hero: Hero;
  /** how we work / how we choose: numbered steps */
  method: { h2: Heading; steps: Item[] };
  /** optional comparison: LUBB vs the usual setup */
  compare?: { h2: Heading; cols: [string, string]; rows: [string, string, string][] };
  guide?: Guide;
  faq?: { h2: Heading; items: Faq[] };
  close: { h2: Heading; text: string };
};

export type CaseStudy = {
  slug: string; // matches components/home/clients.ts slugs
  client: string; // brand name as the client writes it
  meta: Meta;
  sector: string;
  market: string; // e.g. 'Riyadh', 'The Netherlands'
  services: ServiceId[];
  /** what LUBB delivered, factual, 2–5 short lines */
  delivered: string[];
  /** one or two factual paragraphs: what the client needed and what was built. No metrics unless provided. */
  story: string[];
  url?: string; // live site, only if public
};

export type AboutPage = {
  meta: Meta;
  hero: Hero;
  name: { h2: Heading; text: string[] };
  values: { h2: Heading; items: Item[] };
  model: { h2: Heading; text: string };
  markets: { h2: Heading; items: Item[] };
  guide?: Guide;
  faq?: { h2: Heading; items: Faq[] };
  close: { h2: Heading; text: string };
};

export type ContactPage = {
  meta: Meta;
  h1: Heading;
  lead: string;
  next: { h2: Heading; steps: Item[] };
  faq: { h2: Heading; items: Faq[] };
};

export type PartnersPage = {
  meta: Meta;
  hero: Hero;
  why: { h2: Heading; text: string };
  groups: { h2: Heading; items: Group[] };
  benefit: { h2: Heading; items: Item[] };
  faq?: { h2: Heading; items: Faq[] };
  close: { h2: Heading; text: string };
};

export type LegalPage = {
  meta: Meta;
  h1: string;
  updated: string; // human date in the page language
  intro: string;
  sections: { h2: string; body: string[] }[];
};

export type CaseHub = { meta: Meta; hero: Hero; guide?: Guide; faq?: { h2: Heading; items: Faq[] }; close: { h2: Heading; text: string } };
