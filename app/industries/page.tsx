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
      <section className="border-b border-[#303533] bg-[#101112] pb-24 pt-32 text-[#F2F0E9] md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
          />

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Domain Fluency
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F2F0E9]">
              Tailored digital systems across high-consideration sectors.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A3A5A0]">
              We partner with organizations across real estate, hospitality, advisory, technology, healthcare, and enterprise operations—adapting strategy, design, software, and growth to each market.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => (
              <div
                key={industry.title}
                className="flex flex-col justify-between rounded-2xl border border-[#303533] bg-[#1D2020] p-7 transition-colors hover:border-[#1FB29A]/45"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#1FB29A]">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-medium text-[#F2F0E9]">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A5A0]">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#303533] pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1FB29A] transition-colors hover:text-[#25C7AC]"
                  >
                    <span>Discuss Sector Solution</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
