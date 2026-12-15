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
      <section className="relative overflow-hidden border-b border-[#141211]/12 bg-[#EFEAE1] pb-24 pt-32 text-[#141211] md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-cream-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            surface="cream"
            items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
          />

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6E222B]">
              Domain Fluency
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#141211]">
              Tailored digital systems across{' '}
              <span className="font-serif font-normal italic text-[#6E222B]">
                high-consideration sectors.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C554E]">
              We partner with organizations across real estate, hospitality, advisory, technology, healthcare, and enterprise operations—adapting strategy, design, software, and growth to each market.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => (
              <div
                key={industry.title}
                className="flex flex-col justify-between rounded-2xl border border-[#141211]/12 bg-[#F7F3EC] p-7 transition-colors hover:border-[#6E222B]/40"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#6E222B]">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-medium text-[#141211]">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C554E]">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#141211]/10 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141211] transition-colors hover:text-[#6E222B]"
                  >
                    <span>Discuss Sector Solution</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6E222B]" aria-hidden="true" />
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
