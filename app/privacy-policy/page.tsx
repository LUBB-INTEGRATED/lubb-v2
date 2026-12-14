import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy template for LUBB Integrated.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-[#101111] pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <Breadcrumbs
          items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        />
        <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
          Legal Documentation Template
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#E6E2DA] md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-xs text-[#E6E2DA]/55">
          Configurable legal copy — review with qualified counsel prior to commercial launch in Saudi Arabia (PDPL) and the European Union / Netherlands (GDPR).
        </p>

        <div className="mt-10 space-y-8 border-t border-[#A6824A]/20 pt-8 text-sm leading-[1.85] text-[#E6E2DA]/78">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project inquiry or quote request, we collect only the contact and project details you voluntarily provide—such as your name, business email, company name, selected services, and project description.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              2. How We Use Information
            </h2>
            <p>
              Submitted inquiry information is used solely to respond to your request, prepare tailored project proposals, and communicate regarding prospective engagements with {SITE_CONFIG.brandName}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
              3. Data Protection &amp; Contact
            </h2>
            <p>
              We do not sell personal data to third parties. For data access, correction, or deletion requests, contact {SITE_CONFIG.contact.email}.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
