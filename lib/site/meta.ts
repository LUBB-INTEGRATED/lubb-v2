import type { Metadata } from 'next';
import { href } from './routes';
import type { Lang, Meta } from './types';

/** Per-page metadata: title, description, canonical and the hreflang pair for the same page in both languages. */
export function pageMeta(lang: Lang, path: string, m: Meta, opts: { index?: boolean } = {}): Metadata {
  const url = href(lang, path);
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: { 'ar-SA': href('ar', path), 'en-SA': href('en', path), 'x-default': href('ar', path) },
    },
    openGraph: {
      type: 'website',
      siteName: lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
      title: m.title,
      description: m.description,
      url,
      locale: lang === 'ar' ? 'ar_SA' : 'en_SA',
      images: [{ url: '/brand/share.jpg', width: 1440, height: 900, alt: m.title }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/brand/share.jpg'] },
    robots: { index: opts.index ?? true, follow: true },
  };
}
