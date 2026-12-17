import type { Metadata } from 'next';
import { SITE_CONFIG } from './config';
import { DEFAULT_MARKET, marketsWith, type Market, type PageKey } from './markets';
import { pathIn } from './routes';
import type { Meta } from './types';

const base = SITE_CONFIG.url.replace(/\/$/, '');
const abs = (p: string) => (p === '/' ? base : `${base}${p}`);

/** hreflang for one page: every live market that has it, plus x-default → the same page in the main market (where
 *  '/' goes). Absolute URLs. */
export function languageAlternates(page: PageKey, path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of marketsWith(page)) out[m.hreflang] = abs(pathIn(m.id, path));
  out['x-default'] = abs(pathIn(DEFAULT_MARKET, path));
  return out;
}

/** Per-page metadata: title, description, canonical, and hreflang for the same page in every live market. */
export function pageMeta(market: Market, page: PageKey, path: string, m: Meta, opts: { index?: boolean } = {}): Metadata {
  const url = abs(pathIn(market.id, path));
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: url, languages: languageAlternates(page, path) },
    openGraph: {
      type: 'website',
      siteName: market.lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
      title: m.title,
      description: m.description,
      url,
      locale: market.ogLocale,
      images: [{ url: '/brand/share.jpg', width: 1440, height: 900, alt: m.title }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/brand/share.jpg'] },
    robots: { index: opts.index ?? true, follow: true },
  };
}
