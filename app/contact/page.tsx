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
    <section className="relative overflow-hidden border-b border-[#303533] bg-[#101112] pb-24 pt-32 text-[#F2F0E9] md:pb-32 md:pt-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Advisory Details */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Start a Project
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4.1rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F2F0E9]">
              Let’s build what comes next together.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A3A5A0]">
              Share your goals, timeline, and required capabilities. Our leadership team will review your brief and follow up with clear next steps.
            </p>

            <div className="mt-10 divide-y divide-[#303533] border-y border-[#303533]">
              <div className="py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1FB29A]">
                  Direct Desk
                </p>
                <p className="mt-2 font-display text-xl text-[#F2F0E9]">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="transition-colors hover:text-[#1FB29A]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>

              <div className="py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1FB29A]">
                  Regional Desks
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#A3A5A0]">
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
