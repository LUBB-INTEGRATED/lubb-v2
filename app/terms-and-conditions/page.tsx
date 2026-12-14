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
    <article className="bg-[#101111] pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Terms & Conditions' },
          ]}
        />
        <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
          Legal Documentation Template
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#E6E2DA] md:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-xs text-[#E6E2DA]/55">
          Configurable website terms template — finalize with legal counsel for your operating entities.
        </p>

        <div className="mt-10 space-y-8 border-t border-[#A6824A]/20 pt-8 text-sm leading-[1.85] text-[#E6E2DA]/78">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              1. Use of Website
            </h2>
            <p>
              This website provides general information regarding the digital design, engineering, AI automation, marketing, and infrastructure services offered by {SITE_CONFIG.brandName}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              2. Project Engagements
            </h2>
            <p>
              Submitting an inquiry or quote request through this website does not create a binding service agreement. All client engagements are governed exclusively by a mutually executed Master Services Agreement and Statement of Work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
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
