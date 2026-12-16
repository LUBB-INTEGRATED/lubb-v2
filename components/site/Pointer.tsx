'use client';

import { useEffect } from 'react';

// Pointer layer: the hero lens, the spotlight that follows the cursor across cards and rows ([data-spot]),
// and the round lens that carries a project's screen over the selected-work rows.
// Mouse and pen only: on touch or under reduced motion everything rests in its static state.
export function Pointer() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || still.matches) return;
    const root = document.documentElement;
    root.classList.add('has-pointer');

    // hero lens: follows the cursor inside the hero visual, eased
    const vis = document.querySelector<HTMLElement>('.hero__vis');
    const hero = document.querySelector<HTMLElement>('.hero');
    let lx = 0, ly = 0, tx = 0, ty = 0, heroOn = false;

    // work lens: a fixed circle that follows the cursor over the rows
    const lens = document.querySelector<HTMLElement>('.wk__lens');
    const lensImg = lens?.querySelector('img') ?? null;
    let wx = 0, wy = 0, wtx = 0, wty = 0, lensOn = false;

    let raf = 0;
    const tick = () => {
      raf = 0;
      let again = false;
      if (vis && heroOn) {
        lx += (tx - lx) * 0.16; ly += (ty - ly) * 0.16;
        vis.style.setProperty('--lx', `${lx.toFixed(1)}px`);
        vis.style.setProperty('--ly', `${ly.toFixed(1)}px`);
        again ||= Math.abs(tx - lx) > 0.3 || Math.abs(ty - ly) > 0.3;
      }
      if (lens && lensOn) {
        wx += (wtx - wx) * 0.2; wy += (wty - wy) * 0.2;
        lens.style.transform = `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        again ||= Math.abs(wtx - wx) > 0.3 || Math.abs(wty - wy) > 0.3;
      }
      if (again) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onMove = (e: PointerEvent) => {
      // spotlight
      const spot = (e.target as Element | null)?.closest<HTMLElement>('[data-spot]');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      // hero lens
      if (vis && hero) {
        const hr = hero.getBoundingClientRect();
        const inside = e.clientY >= hr.top && e.clientY <= hr.bottom;
        if (inside) {
          const r = vis.getBoundingClientRect();
          tx = e.clientX - r.left; ty = e.clientY - r.top;
          if (!heroOn) { heroOn = true; vis.classList.add('is-live'); }
          kick();
        }
      }
      // work lens
      if (lens) {
        const row = (e.target as Element | null)?.closest<HTMLElement>('.wk__row');
        if (row) {
          wtx = e.clientX; wty = e.clientY;
          if (!lensOn) { wx = wtx; wy = wty; lensOn = true; lens.classList.add('is-on'); }
          const src = row.dataset.img;
          if (lensImg && src && lensImg.getAttribute('src') !== src) lensImg.setAttribute('src', src);
          kick();
        } else if (lensOn) {
          lensOn = false; lens.classList.remove('is-on');
        }
      }
    };
    const onLeave = () => { if (lens) { lensOn = false; lens.classList.remove('is-on'); } };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onLeave, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onLeave);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove('has-pointer');
    };
  }, []);
  return null;
}
