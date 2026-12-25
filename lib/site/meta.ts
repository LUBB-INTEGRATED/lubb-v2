import type { Metadata } from 'next';
import { SITE_CONFIG } from './config';
import { languageAlternates } from './hreflang';
import { robots, site } from './market-context';
import { pathIn } from './routes';
import type { Meta } from './types';

/** Per-page metadata: title, description, canonical, and hreflang for the same page in every live market. */
export function pageMeta(path: string, m: Meta): Metadata {
  const s = site();
  const { market } = s;
  const url = `${SITE_CONFIG.url}${pathIn(market.id, path)}`;
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: url, languages: languageAlternates(s, path) },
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
    robots: robots(),
  };
}
