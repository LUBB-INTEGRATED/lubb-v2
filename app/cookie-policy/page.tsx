import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie Policy template for LUBB Integrated.',
  alternates: { canonical: '/cookie-policy' },
};

export default function CookiePolicyPage() {
  return (
    <article className="bg-[#101111] pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <Breadcrumbs
          items={[{ label: 'Home', href: '/' }, { label: 'Cookie Policy' }]}
        />
        <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
          Legal Documentation Template
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#E6E2DA] md:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-4 text-xs text-[#E6E2DA]/55">
          Configurable compliance template aligned with EU/Netherlands ePrivacy &amp; international privacy standards.
        </p>

        <div className="mt-10 space-y-8 border-t border-[#A6824A]/20 pt-8 text-sm leading-[1.85] text-[#E6E2DA]/78">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              1. Essential Functionality
            </h2>
            <p>
              {SITE_CONFIG.brandName} prioritizes privacy-respecting web architecture. Strictly necessary browser storage or cookies may be used solely to ensure reliable navigation, accessibility preferences, and core site security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              2. Analytics &amp; Consent
            </h2>
            <p>
              If optional analytics or marketing measurement tools are enabled in production, explicit visitor consent controls should be configured in accordance with applicable regional regulations.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
