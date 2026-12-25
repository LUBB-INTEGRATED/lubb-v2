// What a document is, apart from any content: the admin's form needs this in the browser, and the text of the whole site
// (docs.ts) should not come along.
import { MARKETS, MARKET_IDS, type Market, type PageKey } from '@/lib/site/markets';
import type { Lang } from '@/lib/site/types';
import type { Field } from './fields';

export type Section = Record<string, unknown>;
export type DocData = Record<string, Section>;
/** What is published, by document id. */
export type Overrides = Record<string, DocData>;

export type DocGroup = 'site' | 'pages' | 'services' | 'solutions' | 'legal' | 'cases' | 'markets';

export type Doc = {
  id: string;
  title: string;
  group: DocGroup;
  /** the page to open for a preview, without the market prefix */
  path?: string;
  page?: PageKey;
  hint?: string;
  /** fields written once per language */
  text?: Record<string, Field>;
  /** fields that are the same in every language */
  shared?: Record<string, Field>;
  defaults: DocData;
};

/** The language a market's text is layered on, and its own part when it may word things differently. */
export const textParts = (m: Pick<Market, 'id' | 'lang' | 'country'>): string[] => (m.country === 'SA' ? [m.lang] : [m.lang, m.id]);

/** The parts a document's text can be written in: both languages, then markets that may word it their own way. */
export const PARTS: { id: string; label: string; lang: Lang; dir: 'rtl' | 'ltr'; base?: Lang }[] = [
  { id: 'ar', label: 'العربية', lang: 'ar', dir: 'rtl' },
  { id: 'en', label: 'English', lang: 'en', dir: 'ltr' },
  ...MARKET_IDS.map((id) => MARKETS[id])
    .filter((m) => textParts(m).length > 1)
    .map((m) => ({ id: m.id as string, label: m.label, lang: m.lang, dir: m.dir, base: m.lang })),
];

/** A document's fields for one part. */
export const fieldsFor = (d: Doc, part: string): Record<string, Field> | undefined => (part === 'shared' ? d.shared : PARTS.some((p) => p.id === part) ? d.text : undefined);
