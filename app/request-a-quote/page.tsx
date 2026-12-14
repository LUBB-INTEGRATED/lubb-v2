import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Request a Quote – Project Scoping Brief',
  description:
    'Request a tailored project proposal from LUBB Integrated for brand identity, custom web development, software applications, AI automation, or technical SEO.',
  alternates: { canonical: '/request-a-quote' },
};

export default function RequestQuotePage() {
  return (
    <section className="relative overflow-hidden bg-[#101111] pb-24 pt-32 md:pb-32 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-40"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Request a Quote' },
          ]}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              Proposal &amp; Scope
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-[1.05] text-[#E6E2DA]">
              Request a{' '}
              <span className="italic font-normal text-[#A6824A]">
                Tailored Quote.
              </span>
            </h1>
            <p className="lubb-dark-copy mt-6 text-base leading-relaxed text-[#E6E2DA]/76">
              Every LUBB engagement is scoped around your exact operational requirements—never inflated retainer packages or off-the-shelf pricing tiers.
            </p>

            <div className="mt-10 space-y-4 border-t border-[#A6824A]/20 pt-6 text-sm text-[#E6E2DA]/72">
              <p>01. Submit your objectives, required discipline, and target budget.</p>
              <p>02. Schedule a structured 30-minute scoping review with our technical and creative leads.</p>
              <p>03. Receive a transparent roadmap covering architecture, timeline, and investment.</p>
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
