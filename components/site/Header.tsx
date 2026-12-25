'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import type { HeaderProps } from '@/lib/site/links';
import { LubbLogo } from './LubbLogo';
import { WaButton } from './WhatsAppIcon';

function useRiyadhTime(lang: HeaderProps['lang']) {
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

/** h: what the market shows (a client component cannot read the server's current site, so it is passed).
 *  bookHref: where the form link goes. */
export function Header({ h: c, bookHref = '#booking' }: { h: HeaderProps; bookHref?: string }) {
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

  const { path, links, other: sw } = c;
  const current = (base: string) => (path === base || path.startsWith(`${base}/`) ? 'page' : undefined);

  return (
    <>
      <header className={`hd${scrolled ? ' is-scrolled' : ''}`}>
        <a className="hd__logo" href={c.home} aria-label={c.nav.home}>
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
          <WaButton href={c.whatsapp.href} label={c.whatsapp.short} size="sm" className="hd__cta" />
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
        <WaButton href={c.whatsapp.href} label={c.whatsapp.label} className="menu__wa" />
        <a className="btn btn--quiet" href={bookHref} onClick={() => setOpen(false)}>
          {c.book}
          <Arrow aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
