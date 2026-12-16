// One import point for all inner-page content.
import type { Lang, ServiceId, ServicePage } from '@/lib/site/types';
import { web } from './services/web';
import { erp } from './services/erp';
import { automation } from './services/automation';
import { cloud } from './services/cloud';
import { brand } from './services/brand';
import { marketing } from './services/marketing';
import { video } from './services/video';
import { photo } from './services/photo';

export const SERVICE_PAGES: Record<ServiceId, Record<Lang, ServicePage>> = { web, erp, automation, cloud, brand, marketing, video, photo };

export { SOLUTIONS } from './solutions';
export { SERVICES_HUB, SOLUTIONS_HUB, CASE_HUB } from './hubs';
export { PACKAGES } from './packages';
export { ABOUT, CONTACT, PARTNERS } from './company';
export { CASES } from './cases';
export { PRIVACY, TERMS } from './legal';
