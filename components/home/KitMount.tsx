'use client';

import { useEffect, useRef } from 'react';

// The kit's effect (grid-pulse) and moments (word-highlight, pinned-chapters) are plain ES modules served from
// public/assets (design-taste-frontend kit). They load after hydration so their DOM work never races React.

type FxHandle = { destroy: () => void };
type FxModule = { default: { mount: (el: HTMLElement, id: string, opts: Record<string, unknown>) => Promise<FxHandle> } };

const FX_URL = '/assets/effects/fx.js';
const MOMENTS_URL = '/assets/moments/moments.js';

export function GridPulse() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let handle: FxHandle | null = null;
    let cancelled = false;
    (async () => {
      try {
        // Palette compare: ?palette=emerald switches the cool lead (B); anything else keeps petrol (A).
        const pick = new URLSearchParams(window.location.search).get('palette');
        if (pick === 'emerald') document.documentElement.dataset.palette = 'emerald';
        const css = getComputedStyle(document.documentElement);
        const tok = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
        const mod = (await import(/* webpackIgnore: true */ FX_URL)) as FxModule;
        if (cancelled || !ref.current) return;
        handle = await mod.default.mount(ref.current, 'grid-pulse', {
          seed: 5,
          palette: { bg: '#111112', surface: '#18171a', ink: '#f4efe8', muted: '#6f6a66', accent: tok('--c-act', '#4fb0c0'), accentInk: '#111112' },
          params: { cell: 64, pulses: 10, lineOpacity: 0.085, glow: 0.75, trace: 0.7, speed: 130, calm: 0.72, calmX: 0.5, calmY: 0.42 },
        });
        if (cancelled) handle?.destroy();
      } catch (err) {
        console.warn('grid-pulse could not mount', err);
      }
    })();
    return () => {
      cancelled = true;
      handle?.destroy();
    };
  }, []);
  return <div ref={ref} className="hero__ground" aria-hidden="true" />;
}

export function KitMoments() {
  useEffect(() => {
    document.documentElement.classList.add('mo-js');
    const safe = window.setTimeout(() => document.documentElement.classList.add('mo-safe'), 2500);
    import(/* webpackIgnore: true */ MOMENTS_URL).catch((err) => console.warn('moments could not load', err));
    return () => window.clearTimeout(safe);
  }, []);
  return null;
}
