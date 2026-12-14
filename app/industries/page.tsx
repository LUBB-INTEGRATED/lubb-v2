import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FinalCTASection from '@/components/FinalCTASection';
import { INDUSTRIES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Industries – Sector Expertise',
  description:
    'Explore the industries LUBB Integrated serves across Saudi Arabia, the Netherlands, and international markets.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-[#A6824A]/20 bg-[#101111] pb-24 pt-32 md:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
          />

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              Domain Fluency
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
              Tailored Digital Systems Across{' '}
              <span className="italic font-normal text-[#A6824A]">
                High-Consideration Sectors.
              </span>
            </h1>
            <p className="lubb-dark-copy mt-6 text-base leading-relaxed text-[#E6E2DA]/76">
              We partner with ambitious organizations across real estate, hospitality, advisory, technology, healthcare, and enterprise operations—adapting brand, software, and AI capabilities to each sector’s commercial realities.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => (
              <div
                key={industry.title}
                className="flex flex-col justify-between border border-[#A6824A]/22 bg-[#141615] p-8"
              >
                <div>
                  <span className="text-xs tabular-nums text-[#A6824A]">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-serif text-2xl font-medium text-[#E6E2DA]">
                    {industry.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#E6E2DA]/74">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#A6824A]/15 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6E2DA] hover:text-[#A6824A]"
                  >
                    <span>Discuss sector solution</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
