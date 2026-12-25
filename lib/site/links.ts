// Links as seen from the page being rendered: its market's prefix, its language switch, its WhatsApp number.
// Server components only (they read the current site). Header and BookingForm are client components and get plain props.
import type { HomeCopy } from '@/components/home/copy';
import { showNumber, waLink } from './contact';
import { site } from './market-context';
import { publishedMarkets } from './markets';
import { ROUTES, pathIn } from './routes';
import type { Lang, ServiceId } from './types';

/** A route in a language, in the country being rendered: href('en', '/services') on an /ar-sa page → '/en-sa/services'. */
export function href(lang: Lang, path: string): string {
  const { market: m, markets } = site();
  if (lang === m.lang) return pathIn(m.id, path);
  const other = publishedMarkets(markets).find((o) => o.country === m.country && o.lang === lang);
  return pathIn(other?.id ?? m.id, path);
}

/** Whether this market has the page a path leads to, so nothing links to a page it left out. */
export const hasPath = (path: string) => site().has(site().market.id, path);

export type Switch = { href: string; lang: Lang; label: string };

/** The same page in the same country's other language, or undefined when that market is not live or lacks the page. */
export function switchHref(path: string): Switch | undefined {
  const { market: m, markets, has } = site();
  const o = publishedMarkets(markets).find((x) => x.country === m.country && x.lang !== m.lang && has(x.id, path));
  return o ? { href: pathIn(o.id, path), lang: o.lang, label: o.lang === 'ar' ? 'العربية' : 'English' } : undefined;
}

/** Opens this market's WhatsApp chat with a first message about the topic. */
export const waHref = (topic?: string) => waLink(site().whatsapp, site().market.lang, topic);
export const waNumber = () => showNumber(site().whatsapp);

export type HeaderProps = Pick<HomeCopy, 'lang' | 'dir' | 'nav' | 'city' | 'book'> & {
  path: string;
  home: string;
  links: { base: string; href: string; label: string }[];
  other?: Switch;
  whatsapp: { href: string; label: string; short: string };
};

/** What the header shows. path: the current route without the market prefix ('/services/it-cloud').
 *  topic: what the WhatsApp chat opens about (the page's service or segment). */
export function headerProps(path: string, topic?: string): HeaderProps {
  const { market, labels: t, copy: c } = site();
  const links = [
    { base: ROUTES.services, label: t.services },
    { base: ROUTES.packages, label: t.packages },
    { base: ROUTES.solutions, label: t.solutions },
    { base: ROUTES.cases, label: t.cases },
    { base: ROUTES.partners, label: t.partners },
    { base: ROUTES.about, label: t.about },
    { base: ROUTES.contact, label: t.contact },
  ];
  return {
    lang: market.lang,
    dir: market.dir,
    nav: c.nav,
    city: c.city,
    book: c.book,
    path,
    home: pathIn(market.id, '/'),
    links: links.filter((l) => hasPath(l.base)).map((l) => ({ ...l, href: pathIn(market.id, l.base) })),
    other: switchHref(path),
    whatsapp: { href: waHref(topic), label: c.whatsapp.label, short: c.whatsapp.short },
  };
}

export type FormProps = Pick<HomeCopy, 'lang' | 'dir' | 'booking'> & { services: { id: ServiceId; title: string }[] };

export function formProps(): FormProps {
  const { market, copy: c } = site();
  return { lang: market.lang, dir: market.dir, booking: c.booking, services: c.services.items.map((s) => ({ id: s.id, title: s.title })) };
}
