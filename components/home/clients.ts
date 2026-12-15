// Real clients the owner approved for the homepage (2026-12-16). Files live in public/clients/; docs/client-assets.json lists where each came from.
import type { Lang } from './copy';

export type ClientLogo = { slug: string; name: string; logo: string; w: number; h: number; dark?: boolean };
export type WorkItem = { slug: string; client: string; kind: Record<Lang, string>; image: string; w: number; h: number };

export const CLIENTS: ClientLogo[] = [
  { slug: 'abak', name: 'Abak', logo: '/clients/abak.png', w: 600, h: 273 },
  { slug: 'turbo', name: 'Turbo Car Rental', logo: '/clients/turbo.png', w: 600, h: 167 },
  { slug: 'natiqh', name: 'Natiqh', logo: '/clients/natiqh.png', w: 411, h: 250, dark: true },
  { slug: 'belqees', name: 'Belqees Restaurant', logo: '/clients/belqees.png', w: 600, h: 253 },
  { slug: 'velo', name: 'Velo Luxury', logo: '/clients/velo.svg', w: 1157, h: 499 },
  { slug: 'atlas', name: 'Atlas Holland', logo: '/clients/atlas.png', w: 600, h: 559 },
  { slug: 'around-global', name: 'Around Global', logo: '/clients/around-global.png', w: 600, h: 422 },
];
// Abak's ERP screens are held back until a clean demo record exists (the best one shows a QA test quote).
// Around Global's live site still shows its older G-mark, so its screen waits for the new site.
export const WORK: WorkItem[] = [
  { slug: 'natiqh', client: 'Natiqh', kind: { ar: 'موقع ثنائي اللغة', en: 'Bilingual website' }, image: '/clients/work-natiqh.jpg', w: 1424, h: 890 },
  { slug: 'turbo', client: 'Turbo Car Rental', kind: { ar: 'موقع وحجز سيارات', en: 'Website and car booking' }, image: '/clients/work-turbo.jpg', w: 1600, h: 1000 },
  { slug: 'velo', client: 'Velo Luxury', kind: { ar: 'موقع إلكتروني', en: 'Website' }, image: '/clients/work-velo.jpg', w: 1600, h: 1000 },
];
