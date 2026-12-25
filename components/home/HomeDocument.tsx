import { JsonLd, siteGraph } from '@/lib/site/schema';
import type { Metadata, Viewport } from 'next';
import { thmanyahSans, thmanyahSerif } from '@/app/fonts/fonts';
import { SITE_CONFIG } from '@/lib/site/config';
import { Analytics } from '@/components/site/Analytics';
import { PreviewBar } from '@/components/site/PreviewBar';
import { href } from '@/lib/site/links';
import { robots, site } from '@/lib/site/market-context';
import { languageAlternates } from '@/lib/site/hreflang';
import { ROUTES, pathIn } from '@/lib/site/routes';

/** The market home's metadata; also the defaults every page in the market inherits from its layout. */
export function homeMetadata(): Metadata {
  const s = site();
  const { market, copy: c } = s;
  const lang = market.lang;
  const path = pathIn(market.id, '/');
  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: path,
      languages: languageAlternates(s, '/'),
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
    robots: robots(),
    // Search Console ownership: the HTML-tag method, filled from the environment so no token lives in the repo.
    verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  };
}

export const homeViewport: Viewport = {
  themeColor: '#111112',
  colorScheme: 'dark',
};

/** preview: the page shows unpublished changes, so it says so and measures nothing. */
export function HomeDocument({ preview, children }: { preview?: boolean; children: React.ReactNode }) {
  const { market } = site();
  const lang = market.lang;
  return (
    <html lang={lang} dir={market.dir} className={`${thmanyahSans.variable} ${thmanyahSerif.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={siteGraph()} />
        {children}
        {preview ? <PreviewBar /> : <Analytics lang={lang} privacyHref={href(lang, ROUTES.privacy)} />}
      </body>
    </html>
  );
}
