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
    <article className="border-b border-[#111112]/12 bg-[#F2EEE5] pb-24 pt-32 text-[#111112] md:pt-40">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Breadcrumbs
          surface="cream"
          items={[{ label: 'Home', href: '/' }, { label: 'Cookie Policy' }]}
        />
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#713B46]">
          Legal Documentation
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-[#111112] md:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-4 text-xs text-[#5C554E]">
          Configurable compliance template aligned with EU/Netherlands ePrivacy &amp; international privacy standards.
        </p>

        <div className="mt-10 space-y-8 border-t border-[#111112]/12 pt-8 text-sm leading-[1.85] text-[#5C554E]">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#111112]">
              1. Essential Functionality
            </h2>
            <p>
              {SITE_CONFIG.brandName} prioritizes privacy-respecting web architecture. Strictly necessary browser storage or cookies may be used solely to ensure reliable navigation, accessibility preferences, and core site security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#111112]">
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
