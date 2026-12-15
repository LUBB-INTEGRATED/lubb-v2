import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Request a Quote – Project Scoping Brief',
  description:
    'Request a tailored project proposal from LUBB Integrated for brand identity, custom web development, software applications, AI automation, or growth.',
  alternates: { canonical: '/request-a-quote' },
};

export default function RequestQuotePage() {
  return (
    <section className="relative overflow-hidden border-b border-[#111112]/12 bg-[#F2EEE5] pb-24 pt-32 text-[#111112] md:pb-32 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-cream-ambient"
      />
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        <Breadcrumbs
          surface="cream"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Request a Quote' },
          ]}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#713B46]">
              Proposal &amp; Scope
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4.1rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#111112]">
              Request a tailored{' '}
              <span className="font-serif font-normal italic text-[#713B46]">
                project quote.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C554E]">
              Every LUBB engagement is scoped around your exact commercial and technical requirements—never generic tiers or bloated retainers.
            </p>

            <div className="mt-10 space-y-4 border-t border-[#111112]/12 pt-6 text-sm text-[#5C554E]">
              <p>
                <span className="mr-2 font-mono text-xs text-[#713B46]">01</span>
                Share your objectives, required capabilities, and estimated budget.
              </p>
              <p>
                <span className="mr-2 font-mono text-xs text-[#713B46]">02</span>
                Join a focused scoping call with our creative and engineering leads.
              </p>
              <p>
                <span className="mr-2 font-mono text-xs text-[#713B46]">03</span>
                Receive a clear roadmap covering architecture, timeline, and investment.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm mode="quote" />
          </div>
        </div>
      </div>
    </section>
  );
}
