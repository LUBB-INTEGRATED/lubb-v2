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
    <article className="border-b border-[#303533] bg-[#101112] pb-24 pt-32 text-[#F2F0E9] md:pt-40">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Breadcrumbs
          items={[{ label: 'Home', href: '/' }, { label: 'Cookie Policy' }]}
        />
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1FB29A]">
          Legal Documentation
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-[#F2F0E9] md:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-4 text-xs text-[#A3A5A0]">
          Configurable compliance template aligned with EU/Netherlands ePrivacy &amp; international privacy standards.
        </p>

        <div className="mt-10 space-y-8 border-t border-[#303533] pt-8 text-sm leading-[1.85] text-[#A3A5A0]">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#F2F0E9]">
              1. Essential Functionality
            </h2>
            <p>
              {SITE_CONFIG.brandName} prioritizes privacy-respecting web architecture. Strictly necessary browser storage or cookies may be used solely to ensure reliable navigation, accessibility preferences, and core site security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#F2F0E9]">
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
