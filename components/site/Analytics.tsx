'use client';

// Google Analytics 4, loaded only after the visitor accepts measurement (privacy policy: "we will ask for your
// consent"). Nothing from Google loads, and no cookie is set, until then. The choice is kept in localStorage and
// can be changed from the privacy policy page ("lubb:consent" event). With no NEXT_PUBLIC_GA_ID set, this renders
// nothing at all.
import { useCallback, useEffect, useState } from 'react';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';
const KEY = 'lubb-consent';
type Choice = 'granted' | 'denied';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Sends a GA4 event when measurement is on; a no-op otherwise. */
export function track(name: string, params: Record<string, string | number> = {}) {
  if (typeof window !== 'undefined' && window.gtag) window.gtag('event', name, params);
}

function load() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, so it must be pushed as is.
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

const COPY = {
  ar: {
    text: 'نستخدم Google Analytics لنعرف أي الصفحات تفيد زوارنا، فقط إن وافقت. لا إعلانات ولا تتبّع خارج هذا الموقع.',
    yes: 'موافق',
    no: 'لا، شكراً',
    more: 'سياسة الخصوصية',
  },
  en: {
    text: 'We use Google Analytics to learn which pages help our visitors, only if you agree. No ads and no tracking outside this site.',
    yes: 'Accept',
    no: 'No thanks',
    more: 'Privacy policy',
  },
};

export function Analytics({ lang, privacyHref }: { lang: 'ar' | 'en'; privacyHref: string }) {
  const [ask, setAsk] = useState(false);

  const decide = useCallback((choice: Choice) => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {}
    setAsk(false);
    if (choice === 'granted') load();
    else if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }, []);

  useEffect(() => {
    if (!GA_ID) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    // The notice waits for the page's first paint and idle time, so it never competes with the hero.
    const later = window.setTimeout(() => {
      if (saved === 'granted') load();
      else if (saved !== 'denied') setAsk(true);
    }, 1200);

    // Conversions: a WhatsApp tap anywhere, and which page it came from.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[data-cta="whatsapp"]');
      if (a) track('whatsapp_click', { page_path: location.pathname });
    };
    const reopen = () => setAsk(true);
    document.addEventListener('click', onClick, { capture: true });
    window.addEventListener('lubb:consent', reopen);
    return () => {
      window.clearTimeout(later);
      document.removeEventListener('click', onClick, { capture: true });
      window.removeEventListener('lubb:consent', reopen);
    };
  }, []);

  if (!GA_ID || !ask) return null;
  const c = COPY[lang];
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label={c.more}>
      <p>
        {c.text}{' '}
        <a className="ul" href={privacyHref}>
          {c.more}
        </a>
      </p>
      <div className="consent__acts">
        <button type="button" className="btn btn--sm" onClick={() => decide('granted')}>
          <span className="btn__l">{c.yes}</span>
        </button>
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => decide('denied')}>
          <span className="btn__l">{c.no}</span>
        </button>
      </div>
    </div>
  );
}

/** A link-styled button that reopens the consent choice (used on the privacy policy page). */
export function ConsentLink({ label }: { label: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" className="ul consent__reopen" onClick={() => window.dispatchEvent(new Event('lubb:consent'))}>
      {label}
    </button>
  );
}
