import type { Metadata } from 'next';
import '../globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import MotionProvider from '@/components/MotionProvider';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'LUBB — Integrated Business, Creative & Technology Partner',
    template: '%s | LUBB',
  },
  description:
    'LUBB connects Strategy, Creative, Technology, and Growth to help ambitious businesses build meaningful digital experiences, implement modern software and AI, and scale sustainably.',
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
    siteName: 'LUBB',
    title: 'LUBB — Integrated Business, Creative & Technology Partner',
    description:
      'Strategy, Creative, Technology, and Growth united inside one international digital partner.',
    url: SITE_CONFIG.url,
    images: [
      {
        url: '/images/work_enterprise_platform_1797278129022.jpg',
        width: 1408,
        height: 768,
        alt: 'LUBB — Integrated Business, Creative & Technology Partner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUBB — Integrated Business, Creative & Technology Partner',
    description:
      'Strategy, Creative, Technology, and Growth united inside one international studio.',
    images: ['/images/work_enterprise_platform_1797278129022.jpg'],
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
    description:
      'Integrated business, creative, and technology partner connecting Strategy, Creative, Technology, and Growth.',
    areaServed: ['Saudi Arabia', 'Netherlands', 'International'],
    serviceType: ['Strategy', 'Creative', 'Technology', 'Growth'],
  };

  return (
    <html lang="en" className="bg-[#111112]">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#111112] font-sans text-[#F4EFE8] antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1FB29A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111112]"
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
