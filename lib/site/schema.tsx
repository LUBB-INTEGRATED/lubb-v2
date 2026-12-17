// Structured data (schema.org JSON-LD) for search engines and answer engines (IA v2 §7.2, §8).
// Only facts in PRODUCT.md: no ratings, reviews, phone, street address or prices.
import { HOME_COPY } from '@/components/home/copy';
import { SITE_CONFIG } from './config';
import { WHATSAPP_NUMBER, waHref } from './contact';
import { currentMarket } from './market-context';
import { MARKETS, type MarketId } from './markets';
import { pathIn, servicePath } from './routes';
import type { Faq, Lang } from './types';

export const ORG_ID = `${SITE_CONFIG.url}/#org`;
const SITE_ID = `${SITE_CONFIG.url}/#website`;

export const SAME_AS = ['https://www.instagram.com/lubbintegrated', 'https://www.tiktok.com/@lubbintegrated', 'https://www.facebook.com/lubbintegrated'];

const abs = (market: MarketId, path: string) => `${SITE_CONFIG.url}${pathIn(market, path)}`;
const COUNTRY: Record<string, string> = { SA: 'Saudi Arabia', NL: 'Netherlands' };

/** The company and the site, on every page. `market`: the market whose URLs the service links point to. */
export function siteGraph(lang: Lang, market: MarketId) {
  const c = HOME_COPY[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ORG_ID,
        name: lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
        alternateName: lang === 'ar' ? 'LUBB Integrated' : 'لُبّ المتكاملة',
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}/brand/lubb-logo.svg`,
        image: `${SITE_CONFIG.url}/brand/share.jpg`,
        description: c.meta.description,
        address: { '@type': 'PostalAddress', addressLocality: lang === 'ar' ? 'الرياض' : 'Riyadh', addressCountry: 'SA' },
        areaServed: [
          { '@type': 'Country', name: 'Saudi Arabia' },
          { '@type': 'Country', name: 'Netherlands' },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: `+${WHATSAPP_NUMBER}`,
          url: waHref(lang),
          availableLanguage: ['ar', 'en'],
          areaServed: ['SA', 'NL'],
        },
        knowsLanguage: ['ar', 'en'],
        knowsAbout: ['ERP', 'ZATCA e-invoicing', 'Next.js', 'Salla', 'Zid', 'Odoo', 'Microsoft Dynamics', 'Cloud infrastructure', 'Brand identity', 'Digital marketing', 'Video production', 'Photography'],
        sameAs: SAME_AS,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'ar' ? 'خدمات لُبّ' : 'LUBB services',
          itemListElement: c.services.items.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: abs(market, servicePath(s.id)) },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: SITE_CONFIG.url,
        name: lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
        inLanguage: MARKETS[market].hreflang,
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function faqSchema(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbSchema(items: { label: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.path ? { item: abs(currentMarket().id, it.path) } : {}),
    })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string }) {
  const m = currentMarket();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: abs(m.id, s.path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: COUNTRY[m.country] },
    inLanguage: m.hreflang,
  };
}

/** A case study: the work LUBB delivered for a client, linked to the services it used. */
export function caseSchema(c: { client: string; description: string; path: string; sector: string; image?: string; services: string[] }) {
  const m = currentMarket();
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: c.client,
    headline: c.description,
    description: c.description,
    url: abs(m.id, c.path),
    genre: c.sector,
    image: c.image ? `${SITE_CONFIG.url}${c.image}` : undefined,
    creator: { '@id': ORG_ID },
    about: c.services.map((name) => ({ '@type': 'Service', name })),
    inLanguage: m.hreflang,
  };
}

/** A JSON-LD block. `<` is escaped so content can never close the script. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
