'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import type { HomeCopy } from '@/components/home/copy';
import { CHROME } from '@/lib/site/chrome';
import { MARKETS, type MarketId } from '@/lib/site/markets';
import { ROUTES, pageOf, pathIn, switchHref } from '@/lib/site/routes';
import { LubbLogo } from './LubbLogo';
import { WaButton } from './WhatsAppIcon';
import { waHref } from '@/lib/site/contact';

function useRiyadhTime(lang: HomeCopy['lang']) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-nu-arab-ca-gregory' : 'en-GB', {
      timeZone: 'Asia/Riyadh',
      hour: 'numeric',
      minute: '2-digit',
      hour12: lang === 'ar',
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, [lang]);
  return time;
}

/** market: the market being shown (a client component cannot read the server's current market, so it is passed).
 *  path: the current route without the market prefix ('/services/it-cloud'). bookHref: where the form link goes.
 *  topic: what the WhatsApp chat opens about (the page's service or segment). */
export function Header({ c, market, path = '/', bookHref = '#booking', topic }: { c: HomeCopy; market: MarketId; path?: string; bookHref?: string; topic?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const time = useRiyadhTime(c.lang);
  const Arrow = c.dir === 'rtl' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      toggleRef.current?.focus();
    };
  }, [open]);

  const t = CHROME[c.lang];
  const pages = MARKETS[market].pages;
  const links = [
    { base: ROUTES.services, label: t.services },
    { base: ROUTES.packages, label: t.packages },
    { base: ROUTES.solutions, label: t.solutions },
    { base: ROUTES.cases, label: t.cases },
    { base: ROUTES.partners, label: t.partners },
    { base: ROUTES.about, label: t.about },
    { base: ROUTES.contact, label: t.contact },
  ]
    .filter((l) => pages.includes(pageOf(l.base)))
    .map((l) => ({ ...l, href: pathIn(market, l.base) }));
  const current = (base: string) => (path === base || path.startsWith(`${base}/`) ? 'page' : undefined);
  const sw = switchHref(market, path);
  const wa = waHref(c.lang, topic);

  return (
    <>
      <header className={`hd${scrolled ? ' is-scrolled' : ''}`}>
        <a className="hd__logo" href={pathIn(market, '/')} aria-label={c.nav.home}>
          <LubbLogo className="hd__mark" />
        </a>
        <nav className="hd__links" aria-label={c.nav.menu}>
          {links.map((l) => (
            <a key={l.href} className="ul" href={l.href} aria-current={current(l.base)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hd__end">
          <span className="hd__clock num" aria-live="off">
            {time ? `${c.city} ${time}` : ' '}
          </span>
          {sw ? (
            <a className="hd__lang ul" href={sw.href} hrefLang={sw.lang} lang={sw.lang}>
              {sw.label}
            </a>
          ) : null}
          <WaButton href={wa} label={c.whatsapp.short} size="sm" className="hd__cta" />
          <button
            ref={toggleRef}
            className="hd__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="home-menu"
            aria-label={c.nav.menu}
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="home-menu" className={`menu${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label={c.nav.menu} aria-hidden={!open} inert={!open}>
        <button ref={closeRef} className="hd__toggle menu__close" style={{ display: 'inline-flex' }} type="button" aria-label={c.nav.close} onClick={() => setOpen(false)}>
          <X aria-hidden="true" />
        </button>
        {links.map((l) => (
          <a key={l.href} href={l.href} aria-current={current(l.base)} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        {sw ? (
          <a href={sw.href} hrefLang={sw.lang} lang={sw.lang}>
            {sw.label}
          </a>
        ) : null}
        <WaButton href={wa} label={c.whatsapp.label} className="menu__wa" />
        <a className="btn btn--quiet" href={bookHref} onClick={() => setOpen(false)}>
          {c.book}
          <Arrow aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
