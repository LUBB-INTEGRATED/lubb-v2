// Labels for the site chrome (header, menu, footer, breadcrumbs) that the homepage copy does not carry.
import type { Lang } from './types';

export type Labels = {
  home: string; solutions: string; services: string; packages: string; allPackages: string; cases: string; partners: string; about: string; contact: string;
  company: string; legal: string; crumbs: string;
  related: string; workIn: string; servicesFor: string; delivered: string; visit: string; nextCase: string; updated: string; compareUs: string; sector: string; market: string;
};

export const CHROME: Record<Lang, Labels> = {
  ar: {
    home: 'الرئيسية',
    solutions: 'الحلول',
    services: 'الخدمات',
    packages: 'الباقات',
    allPackages: 'كل الباقات',
    cases: 'دراسات الحالة',
    partners: 'التقنيات',
    about: 'عن لُبّ',
    contact: 'تواصل معنا',
    company: 'الشركة',
    legal: 'القانوني',
    crumbs: 'مسار الصفحة',
    related: 'خدمات مرتبطة',
    workIn: 'أعمال سلّمناها في هذه الخدمة',
    servicesFor: 'الخدمات',
    delivered: 'ما سلّمناه',
    visit: 'زيارة الموقع',
    nextCase: 'العمل التالي',
    updated: 'آخر تحديث',
    compareUs: 'لُبّ',
    sector: 'القطاع',
    market: 'السوق',
  },
  en: {
    home: 'Home',
    solutions: 'Solutions',
    services: 'Services',
    packages: 'Packages',
    allPackages: 'All packages',
    cases: 'Case studies',
    partners: 'Technologies',
    about: 'About',
    contact: 'Contact',
    company: 'Company',
    legal: 'Legal',
    crumbs: 'Breadcrumb',
    related: 'Related services',
    workIn: 'Work we delivered in this service',
    servicesFor: 'Services',
    delivered: 'What we delivered',
    visit: 'Visit the site',
    nextCase: 'Next project',
    updated: 'Last updated',
    compareUs: 'LUBB',
    sector: 'Sector',
    market: 'Market',
  },
};
