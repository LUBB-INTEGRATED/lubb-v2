// Real clients the owner approved for the homepage (2026-12-16). Files live in public/clients/; docs/client-assets.json lists where each came from.
// The starting set: more are added in the admin, and the site reads the merged list (lib/cms/build.ts).
import type { Lang } from '@/lib/site/types';

export type ClientLogo = { slug: string; name: string; logo: string; w: number; h: number; dark?: boolean };
/** A project's screen. `small`: the 800px copy. */
export type WorkItem = { slug: string; client: string; kind: string; image: string; small?: string; w: number; h: number };

export const shotSrcSet = (w: WorkItem) => (w.small ? `${w.small} 800w, ${w.image} ${Math.min(w.w, 1600)}w` : undefined);

export const CLIENTS: ClientLogo[] = [
  { slug: 'abak', name: 'Abak', logo: '/clients/abak.webp', w: 600, h: 273 },
  { slug: 'turbo', name: 'Turbo Car Rental', logo: '/clients/turbo.webp', w: 600, h: 167 },
  { slug: 'natiqh', name: 'Natiqh', logo: '/clients/natiqh.webp', w: 411, h: 250, dark: true },
  { slug: 'belqees', name: 'Belqees Restaurant', logo: '/clients/belqees.webp', w: 600, h: 253 },
  { slug: 'velo', name: 'Velo Luxury', logo: '/clients/velo.svg', w: 1157, h: 499 },
  { slug: 'atlas', name: 'Atlas Holland', logo: '/clients/atlas.webp', w: 600, h: 559 },
  { slug: 'around-global', name: 'Around Global', logo: '/clients/around-global.webp', w: 600, h: 422 },
];
// Abak's ERP screens are held back until a clean demo record exists (the best one shows a QA test quote).
// Around Global's live site still shows its older G-mark, so its screen waits for the new site.
// scripts/optimize-images.mjs makes the 800px copy of each screen, named <file>-800.webp.
export const WORK: (Omit<WorkItem, 'kind' | 'small'> & { kind: Record<Lang, string> })[] = [
  { slug: 'natiqh', client: 'Natiqh', kind: { ar: 'موقع ثنائي اللغة', en: 'Bilingual website' }, image: '/clients/work-natiqh.webp', w: 1424, h: 890 },
  { slug: 'turbo', client: 'Turbo Car Rental', kind: { ar: 'موقع وحجز سيارات', en: 'Website and car booking' }, image: '/clients/work-turbo.webp', w: 1600, h: 1000 },
  { slug: 'velo', client: 'Velo Luxury', kind: { ar: 'موقع إلكتروني', en: 'Website' }, image: '/clients/work-velo.webp', w: 1600, h: 1000 },
];
