import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { HomeCopy } from '@/components/home/copy';
import { CHROME } from '@/lib/site/chrome';
import { currentMarket } from '@/lib/site/market-context';
import { ROUTES, SOLUTION_IDS, href, pageOf, servicePath, solutionPath, switchHref } from '@/lib/site/routes';
import { SOLUTION_NAMES } from '@/lib/site/names';
import { Acc } from './Acc';
import { LubbLogo } from './LubbLogo';
import { WaButton } from './WhatsAppIcon';
import { waHref } from '@/lib/site/contact';
import { ConsentLink } from './Analytics';

const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/lubbintegrated' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@lubbintegrated' },
  { name: 'Facebook', href: 'https://www.facebook.com/lubbintegrated' },
];

/** The site footer: a closing line with the booking action, the sitemap columns, the legal line, the giant mark. */
export function Footer({ c, path = '/', bookHref = '#booking', topic }: { c: HomeCopy; path?: string; bookHref?: string; topic?: string }) {
  const lang = c.lang;
  const t = CHROME[lang];
  const Arrow = c.dir === 'rtl' ? ArrowLeft : ArrowRight;
  const year = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA-u-nu-arab' : 'en-GB', { useGrouping: false }).format(new Date().getFullYear());
  const to = (p: string) => href(lang, p);
  const market = currentMarket();
  const sw = switchHref(market.id, path);
  // A link only to the pages this market has (lib/site/markets.ts `pages`).
  const has = (p: string) => market.pages.includes(pageOf(p));
  return (
    <footer className="ft">
      <div className="ft__close">
        <p className="ft__say">
          <Acc text={c.footer.tag} word={c.acc.tag} />
        </p>
        <div className="ft__acts">
          <WaButton href={waHref(lang, topic)} label={c.whatsapp.label} />
          <a className="btn btn--quiet" href={bookHref}>
            {c.book}
            <Arrow aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="ft__top">
        <div className="ft__brand">
          <LubbLogo variant="full" className="ft__logo" title={lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated'} />
        </div>
        <nav className="ft__col" aria-label={t.services}>
          <h2>
            <a href={to(ROUTES.services)}>{t.services}</a>
          </h2>
          {c.services.items.map((s) => (
            <a key={s.id} className="ul" href={to(servicePath(s.id))}>
              {s.short}
            </a>
          ))}
          {has(ROUTES.packages) ? (
            <a className="ul" href={to(ROUTES.packages)}>
              {t.packages}
            </a>
          ) : null}
        </nav>
        <nav className="ft__col" aria-label={t.solutions}>
          <h2>
            <a href={to(ROUTES.solutions)}>{t.solutions}</a>
          </h2>
          {SOLUTION_IDS.map((id) => (
            <a key={id} className="ul" href={to(solutionPath(id))}>
              {SOLUTION_NAMES[lang][id]}
            </a>
          ))}
          <h2 className="ft__sub">{t.company}</h2>
          {has(ROUTES.cases) ? <a className="ul" href={to(ROUTES.cases)}>{t.cases}</a> : null}
          {has(ROUTES.about) ? <a className="ul" href={to(ROUTES.about)}>{t.about}</a> : null}
          {has(ROUTES.partners) ? <a className="ul" href={to(ROUTES.partners)}>{t.partners}</a> : null}
        </nav>
        <div className="ft__col">
          <h2>{c.footer.contact}</h2>
          <a className="ul" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer">
            {c.whatsapp.short} <span className="num" dir="ltr">+966 54 440 0598</span>
          </a>
          {has(ROUTES.contact) ? <a className="ul" href={to(ROUTES.contact)}>{t.contact}</a> : null}
          <span>{c.city}</span>
          <h2 className="ft__sub">{c.footer.follow}</h2>
          {SOCIALS.map((so) => (
            <a key={so.name} className="ul" href={so.href} target="_blank" rel="noopener noreferrer" lang="en">
              {so.name}
            </a>
          ))}
        </div>
      </div>
      <div className="ft__in">
        <span>{c.footer.line}</span>
        <nav className="ft__links" aria-label={t.legal}>
          <a className="ul" href={to(ROUTES.privacy)}>
            {c.footer.privacy}
          </a>
          <a className="ul" href={to(ROUTES.terms)}>
            {c.footer.terms}
          </a>
          <ConsentLink label={lang === 'ar' ? 'إعدادات الخصوصية' : 'Privacy settings'} />
          {sw ? (
            <a className="ul" href={sw.href} hrefLang={sw.lang} lang={sw.lang}>
              {sw.label}
            </a>
          ) : null}
        </nav>
        <span className="num">
          © {year} {c.footer.rights}
        </span>
      </div>
      <div className="ft__giantwrap" aria-hidden="true">
        <LubbLogo className="ft__giant" />
      </div>
    </footer>
  );
}
