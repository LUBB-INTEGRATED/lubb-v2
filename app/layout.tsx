import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import MotionProvider from '@/components/MotionProvider';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'LUBB Integrated – International Digital Innovation Agency',
    template: '%s | LUBB Integrated',
  },
  description:
    'Independent digital innovation agency uniting brand identity, custom web & software engineering, AI automation, and technical SEO for Saudi Arabia, the Netherlands, and global brands.',
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'en-SA': '/',
      'en-NL': '/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'LUBB Integrated',
    title: 'LUBB Integrated – International Digital Innovation Agency',
    description:
      'We bring creativity, technology, and intelligence together to help businesses build stronger digital experiences, operate smarter, and grow faster.',
    url: SITE_CONFIG.url,
    images: [
      {
        url: '/images/lubb_hero_sculpture_1797278127189.jpg',
        width: 1408,
        height: 768,
        alt: 'LUBB Integrated — Independent Digital Innovation Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUBB Integrated – International Digital Innovation Agency',
    description:
      'Creative thinking. Intelligent technology. Brand identity, custom software, AI automation, and digital growth across Saudi Arabia, the Netherlands, and international markets.',
    images: ['/images/lubb_hero_sculpture_1797278127189.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.supportingStatement,
    slogan: SITE_CONFIG.coreStatement,
    areaServed: ['Saudi Arabia', 'Netherlands', 'International'],
    serviceType: [
      'Design & Branding',
      'Website Design & Development',
      'Custom Software & Web Applications',
      'AI & Automation',
      'Digital Marketing & SEO',
      'Creative & Content',
      'Digital Infrastructure',
    ],
  };

  return (
    <html lang="en" className="bg-[#101111]">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#101111] font-sans text-[#E6E2DA] antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#A6824A] focus:bg-[#101111] focus:px-4 focus:py-2 focus:text-sm focus:text-[#E6E2DA]"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <Navigation />
        <MotionProvider>
          <main id="main-content">{children}</main>
        </MotionProvider>
        <Footer />
      </body>
    </html>
  );
}
