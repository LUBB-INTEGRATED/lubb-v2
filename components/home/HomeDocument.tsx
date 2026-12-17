import { JsonLd, siteGraph } from '@/lib/site/schema';
import type { Metadata, Viewport } from 'next';
import { thmanyahSans, thmanyahSerif } from '@/app/fonts/fonts';
import { SITE_CONFIG } from '@/lib/site/config';
import { Analytics } from '@/components/site/Analytics';
import { ROUTES, href } from '@/lib/site/routes';
import { HOME_COPY, type Lang } from './copy';

export function homeMetadata(lang: Lang): Metadata {
  const c = HOME_COPY[lang];
  const path = lang === 'ar' ? '/' : '/en';
  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: path,
      languages: { 'ar-SA': '/', 'en-SA': '/en', 'x-default': '/' },
    },
    openGraph: {
      type: 'website',
      siteName: lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
      title: c.meta.title,
      description: c.meta.description,
      url: path,
      locale: lang === 'ar' ? 'ar_SA' : 'en_SA',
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

export function HomeDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const c = HOME_COPY[lang];
  return (
    <html lang={lang} dir={c.dir} className={`${thmanyahSans.variable} ${thmanyahSerif.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={siteGraph(lang)} />
        {children}
        <Analytics lang={lang} privacyHref={href(lang, ROUTES.privacy)} />
      </body>
    </html>
  );
}
