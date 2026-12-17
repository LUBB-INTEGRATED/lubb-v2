import { JsonLd, siteGraph } from '@/lib/site/schema';
import type { Metadata, Viewport } from 'next';
import { thmanyahSans, thmanyahSerif } from '@/app/fonts/fonts';
import { SITE_CONFIG } from '@/lib/site/config';
import { Analytics } from '@/components/site/Analytics';
import type { Market } from '@/lib/site/markets';
import { languageAlternates } from '@/lib/site/meta';
import { ROUTES, href, pathIn } from '@/lib/site/routes';
import { HOME_COPY } from './copy';

/** The market home's metadata; also the defaults every page in the market inherits from its layout. */
export function homeMetadata(market: Market): Metadata {
  const lang = market.lang;
  const c = HOME_COPY[lang];
  const path = pathIn(market.id, '/');
  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: path,
      languages: languageAlternates('home', '/'),
    },
    openGraph: {
      type: 'website',
      siteName: lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
      title: c.meta.title,
      description: c.meta.description,
      url: path,
      locale: market.ogLocale,
      images: [{ url: '/brand/share.jpg', width: 1440, height: 900, alt: c.meta.title }],
    },
    twitter: { card: 'summary_large_image', title: c.meta.title, description: c.meta.description, images: ['/brand/share.jpg'] },
    icons: { icon: '/brand/lubb-icon.svg' },
    robots: { index: true, follow: true },
    // Search Console ownership: the HTML-tag method, filled from the environment so no token lives in the repo.
    verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  };
}

export const homeViewport: Viewport = {
  themeColor: '#111112',
  colorScheme: 'dark',
};

export function HomeDocument({ market, children }: { market: Market; children: React.ReactNode }) {
  const lang = market.lang;
  return (
    <html lang={lang} dir={market.dir} className={`${thmanyahSans.variable} ${thmanyahSerif.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={siteGraph(lang, market.id)} />
        {children}
        <Analytics lang={lang} privacyHref={href(lang, ROUTES.privacy)} />
      </body>
    </html>
  );
}
