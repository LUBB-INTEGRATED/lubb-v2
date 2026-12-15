import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions template for LUBB Integrated.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsPage() {
  return (
    <article className="border-b border-[#303533] bg-[#101112] pb-24 pt-32 text-[#F2F0E9] md:pt-40">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Terms & Conditions' },
          ]}
        />
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1FB29A]">
          Legal Documentation
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-[#F2F0E9] md:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-xs text-[#A3A5A0]">
          Configurable website terms template — finalize with legal counsel for your operating entities.
        </p>

        <div className="mt-10 space-y-8 border-t border-[#303533] pt-8 text-sm leading-[1.85] text-[#A3A5A0]">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#F2F0E9]">
              1. Use of Website
            </h2>
            <p>
              This website provides general information regarding the strategy, creative, software engineering, AI integration, and growth services offered by {SITE_CONFIG.brandName}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#F2F0E9]">
              2. Project Engagements
            </h2>
            <p>
              Submitting an inquiry or quote request through this website does not create a binding service agreement. All client engagements are governed exclusively by a mutually executed Master Services Agreement and Statement of Work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#F2F0E9]">
              3. Intellectual Property
            </h2>
            <p>
              All brand assets, visual designs, editorial copy, and code presented on this site remain the intellectual property of {SITE_CONFIG.brandName} unless explicitly noted otherwise.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
