// Short names used in navigation, footers and cross-links (the full pages carry their own titles).
import type { Lang, SolutionId } from './types';

export const SOLUTION_NAMES: Record<Lang, Record<SolutionId, string>> = {
  ar: { 'scale-ups': 'الشركات الناشئة والمتوسطة', ecommerce: 'التجارة الإلكترونية', enterprise: 'الشركات والمنشآت' },
  en: { 'scale-ups': 'Growing companies', ecommerce: 'E-commerce', enterprise: 'Enterprises' },
};
