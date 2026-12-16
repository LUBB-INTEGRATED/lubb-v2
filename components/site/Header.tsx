'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import type { HomeCopy } from '@/components/home/copy';
import { CHROME } from '@/lib/site/chrome';
import { ROUTES, href, otherLang } from '@/lib/site/routes';
import { LubbLogo } from './LubbLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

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

/** path: the current route without the language prefix ('/services/it-cloud'). bookHref: where the booking button goes. */
export function Header({ c, path = '/', bookHref = '#booking' }: { c: HomeCopy; path?: string; bookHref?: string }) {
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
  const links = [
    { href: href(c.lang, ROUTES.services), base: ROUTES.services, label: t.services },
    { href: href(c.lang, ROUTES.solutions), base: ROUTES.solutions, label: t.solutions },
    { href: href(c.lang, ROUTES.cases), base: ROUTES.cases, label: t.cases },
    { href: href(c.lang, ROUTES.partners), base: ROUTES.partners, label: t.partners },
    { href: href(c.lang, ROUTES.about), base: ROUTES.about, label: t.about },
    { href: href(c.lang, ROUTES.contact), base: ROUTES.contact, label: t.contact },
  ];
  const current = (base: string) => (path === base || path.startsWith(`${base}/`) ? 'page' : undefined);
  const switchHref = href(otherLang(c.lang), path);

  return (
    <>
      <header className={`hd${scrolled ? ' is-scrolled' : ''}`}>
        <a className="hd__logo" href={c.lang === 'ar' ? '/' : '/en'} aria-label={c.nav.home}>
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
          <a className="hd__lang ul" href={switchHref} hrefLang={c.nav.switchLang} lang={c.nav.switchLang}>
            {c.nav.switchLabel}
          </a>
          <a className="hd__wa" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label={c.whatsapp.label}>
            <WhatsAppIcon />
          </a>
          <a className="btn btn--sm" href={bookHref} aria-label={c.book}>
            {c.bookShort}
            <Arrow aria-hidden="true" />
          </a>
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
        <a href={switchHref} hrefLang={c.nav.switchLang} lang={c.nav.switchLang}>
          {c.nav.switchLabel}
        </a>
        <a className="btn btn--quiet menu__wa" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {c.whatsapp.label}
        </a>
        <a className="btn" href={bookHref} onClick={() => setOpen(false)}>
          {c.book}
          <Arrow aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
