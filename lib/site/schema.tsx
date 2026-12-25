// Structured data (schema.org JSON-LD) for search engines and answer engines (IA v2 §7.2, §8).
// Only facts in PRODUCT.md: no ratings, reviews, phone, street address or prices.
import { SITE_CONFIG } from './config';
import { waLink } from './contact';
import { site } from './market-context';
import { pathIn, servicePath } from './routes';
import type { Faq } from './types';

export const ORG_ID = `${SITE_CONFIG.url}/#org`;
const SITE_ID = `${SITE_CONFIG.url}/#website`;

/** A page in the market being rendered. */
const abs = (path: string) => `${SITE_CONFIG.url}${pathIn(site().market.id, path)}`;
/** A file: built-in ones are paths on this site, uploaded ones are full addresses. */
const fileUrl = (src: string) => (src.startsWith('/') ? `${SITE_CONFIG.url}${src}` : src);
const COUNTRY: Record<string, string> = { SA: 'Saudi Arabia', NL: 'Netherlands' };

/** The company and the site, on every page. */
export function siteGraph() {
  const { copy: c, market, socials, whatsapp } = site();
  const lang = market.lang;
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
          telephone: `+${whatsapp}`,
          url: waLink(whatsapp, lang),
          availableLanguage: ['ar', 'en'],
          areaServed: ['SA', 'NL'],
        },
        knowsLanguage: ['ar', 'en'],
        knowsAbout: ['ERP', 'ZATCA e-invoicing', 'Next.js', 'Salla', 'Zid', 'Odoo', 'Microsoft Dynamics', 'Cloud infrastructure', 'Brand identity', 'Digital marketing', 'Video production', 'Photography'],
        sameAs: socials.map((x) => x.href),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'ar' ? 'خدمات لُبّ' : 'LUBB services',
          itemListElement: c.services.items.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: abs(servicePath(s.id)) },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: SITE_CONFIG.url,
        name: lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated',
        inLanguage: market.hreflang,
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
      ...(it.path ? { item: abs(it.path) } : {}),
    })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string }) {
  const m = site().market;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: COUNTRY[m.country] },
    inLanguage: m.hreflang,
  };
}

/** A case study: the work LUBB delivered for a client, linked to the services it used. */
export function caseSchema(c: { client: string; description: string; path: string; sector: string; image?: string; services: string[] }) {
  const m = site().market;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: c.client,
    headline: c.description,
    description: c.description,
    url: abs(c.path),
    genre: c.sector,
    image: c.image ? fileUrl(c.image) : undefined,
    creator: { '@id': ORG_ID },
    about: c.services.map((name) => ({ '@type': 'Service', name })),
    inLanguage: m.hreflang,
  };
}

/** A JSON-LD block. `<` is escaped so content can never close the script. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
