import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact LUBB Integrated – Start a Project',
  description:
    'Start a project or book a consultation with LUBB Integrated across Saudi Arabia, the Netherlands, and international markets.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <section className="relative overflow-hidden bg-[#101111] pb-24 pt-32 md:pb-32 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left Advisory Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              Start a Project
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-[1.05] text-[#E6E2DA]">
              Let’s Build What’s{' '}
              <span className="italic font-normal text-[#A6824A]">Next Together.</span>
            </h1>
            <p className="lubb-dark-copy mt-6 text-base leading-relaxed text-[#E6E2DA]/76">
              Share your goals, timeline, and required disciplines. Our leadership team will review your brief and follow up with clear next steps for a discovery consultation.
            </p>

            <div className="mt-10 divide-y divide-[#A6824A]/20 border-y border-[#A6824A]/20">
              <div className="py-5">
                <p className="text-xs font-medium tracking-[0.16em] text-[#A6824A]">
                  Direct Email (Configurable)
                </p>
                <p className="mt-2 font-serif text-2xl text-[#E6E2DA]">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="transition-colors hover:text-[#A6824A]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>

              <div className="py-5">
                <p className="text-xs font-medium tracking-[0.16em] text-[#A6824A]">
                  Regional Desks
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#E6E2DA]/78">
                  <li>Saudi Arabia · Riyadh ({SITE_CONFIG.contact.phoneRiyadh})</li>
                  <li>Netherlands · Amsterdam ({SITE_CONFIG.contact.phoneAmsterdam})</li>
                  <li>International · Cross-Border Advisory &amp; Delivery</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm defaultService={service || ''} mode="inquiry" />
          </div>
        </div>
      </div>
    </section>
  );
}
