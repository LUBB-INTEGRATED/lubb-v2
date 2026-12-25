// Markets: every country and language the site serves, and what each one starts with.
//
// A market is a country plus a language. Its id is the first segment of every URL (/ar-sa/services, /en-nl/...).
// The page files exist once, under app/[market]; this list decides which markets are built and what they show.
//
// - published: false keeps a market off the site entirely. Its URLs 404, and it is left out of the sitemap and the
//   hreflang links. Publish a market only once its prices, offers and contacts are real.
// - pages: the pages the market has. A page only one market lists exists only there; the others 404 on it and
//   leave it out of their hreflang and sitemap entries.
// - sections: per page, which sections show and in what order (section ids, as in the views). Omitted: the
//   page's default order. A section id left out of the list is hidden in that market.
// - prices: '<serviceId>.<package id>' → the price line for that package in this market, in its own currency
//   (a range for the market, never a currency conversion). Nothing renders while a price is absent.
//
// Text is per language (lib/site/content, components/home/copy.ts): every English market reads the English copy, every
// Arabic market the Arabic copy. A market outside Saudi Arabia can word a section its own way in the admin.
//
// Everything below except id, lang, country, hreflang, dir, ogLocale and currency is a starting value: the admin can
// change it (lib/cms/docs.ts, market/*), so read markets from the site being rendered (lib/site/market-context.ts),
// not from MARKETS. A new country or language is added here.
import type { Lang, ServiceId } from './types';

export type MarketId = 'ar-sa' | 'en-sa' | 'en-nl';

/** Every page type. A market's `pages` lists the ones it has. */
export type PageKey =
  | 'home'
  | 'services'
  | 'service'
  | 'packages'
  | 'solutions'
  | 'solution'
  | 'cases'
  | 'case'
  | 'about'
  | 'partners'
  | 'contact'
  | 'privacy'
  | 'terms';

export type Market = {
  id: MarketId;
  lang: Lang;
  /** ISO 3166-1 alpha-2 */
  country: 'SA' | 'NL';
  /** hreflang value: language-REGION */
  hreflang: string;
  dir: 'rtl' | 'ltr';
  ogLocale: string;
  currency: 'SAR' | 'EUR';
  /** The market's name in its own language (llms.txt; a market switcher later). */
  label: string;
  published: boolean;
  pages: PageKey[];
  sections?: Partial<Record<PageKey, string[]>>;
  prices?: Record<string, string>;
  /** Digits with the country code, when the market has its own WhatsApp number. */
  whatsapp?: string;
};

/** The pages every market starts with. */
export const CORE_PAGES: PageKey[] = ['home', 'services', 'service', 'packages', 'solutions', 'solution', 'cases', 'case', 'about', 'partners', 'contact', 'privacy', 'terms'];

export const MARKETS: Record<MarketId, Market> = {
  'ar-sa': {
    id: 'ar-sa',
    lang: 'ar',
    country: 'SA',
    hreflang: 'ar-SA',
    dir: 'rtl',
    ogLocale: 'ar_SA',
    currency: 'SAR',
    label: 'السعودية · العربية',
    published: true,
    pages: CORE_PAGES,
  },
  'en-sa': {
    id: 'en-sa',
    lang: 'en',
    country: 'SA',
    hreflang: 'en-SA',
    dir: 'ltr',
    ogLocale: 'en_SA',
    currency: 'SAR',
    label: 'Saudi Arabia · English',
    published: true,
    pages: CORE_PAGES,
  },
  // The Netherlands: its own prices and offers, set with the partner there. Hidden until they are real.
  'en-nl': {
    id: 'en-nl',
    lang: 'en',
    country: 'NL',
    hreflang: 'en-NL',
    dir: 'ltr',
    ogLocale: 'en_NL',
    currency: 'EUR',
    label: 'Netherlands · English',
    published: false,
    pages: CORE_PAGES,
  },
};

export const MARKET_IDS = Object.keys(MARKETS) as MarketId[];

/** Where '/' goes and what hreflang x-default names: the main market. '/' redirects here permanently (next.config),
 *  so search engines index one URL per page and visitors land on the site with no picker in the way. */
export const DEFAULT_MARKET: MarketId = 'ar-sa';

export const isMarketId = (v: string): v is MarketId => v in MARKETS;

export type Markets = Record<MarketId, Market>;

/** Markets that are live, in the order above. */
export const publishedMarkets = (all: Markets): Market[] => MARKET_IDS.map((id) => all[id]).filter((m) => m.published);

/** For generateStaticParams. Every market is built, live or not: a hidden one answers 404 until it is published, and
 *  publishing it in the admin needs no new deployment. */
export const marketParams = () => MARKET_IDS.map((market) => ({ market }));

/** A package's price line in this market, or undefined. */
export const priceIn = (m: Market, service: ServiceId, tier: string): string | undefined => m.prices?.[`${service}.${tier}`];
