import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/picker.css';
import type { Metadata, Viewport } from 'next';
import { thmanyahSans, thmanyahSerif } from '@/app/fonts/fonts';
import { Analytics } from '@/components/site/Analytics';
import { SITE_CONFIG } from '@/lib/site/config';
import { languageAlternates } from '@/lib/site/meta';
import { JsonLd, siteGraph } from '@/lib/site/schema';

const title = 'LUBB Integrated | لُبّ المتكاملة';
const description =
  'LUBB Integrated builds digital operations for companies: web platforms, ERP, automation, cloud and brand. Choose your market. لُبّ المتكاملة: اختر سوقك.';

// '/' is the market picker and the hreflang x-default. No redirect by IP or browser language: Google reads every
// market at its own URL, and the visitor chooses.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title,
  description,
  alternates: { canonical: '/', languages: languageAlternates('home', '/') },
  openGraph: { type: 'website', siteName: 'LUBB Integrated', title, description, url: '/', images: [{ url: '/brand/share.jpg', width: 1440, height: 900, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/brand/share.jpg'] },
  icons: { icon: '/brand/lubb-icon.svg' },
  robots: { index: true, follow: true },
  // Search Console ownership (HTML-tag method) is checked on the home URL, so it stays on '/'.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: '#111112', colorScheme: 'dark' };

export default function PickerLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${thmanyahSans.variable} ${thmanyahSerif.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={siteGraph('en', 'en-sa')} />
        {children}
        <Analytics lang="en" privacyHref="/en-sa/legal/privacy-policy" />
      </body>
    </html>
  );
}
