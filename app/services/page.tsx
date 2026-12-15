import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnimatedServicesSection from '@/components/AnimatedServicesSection';
import FinalCTASection from '@/components/FinalCTASection';
import { SERVICES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Capabilities – Strategy, Creative, Technology & Growth',
  description:
    'Explore LUBB Integrated’s four core pillars and seven specialized capabilities across branding, web development, custom software, AI automation, digital marketing, and infrastructure.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#303533] bg-[#101112] pb-16 pt-32 text-[#F2F0E9] md:pb-24 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Capabilities' }]} />

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Integrated Capabilities
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F2F0E9]">
              Strategy, creative, technology, and growth working as one.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A5A0]">
              From positioning and identity to bespoke software, AI integration, and measurable acquisition—every discipline operates under one accountable roof.
            </p>
          </div>
        </div>
      </section>

      <AnimatedServicesSection />

      {/* Direct Capability Index Directory */}
      <section className="border-b border-[#303533] bg-[#101112] py-24 text-[#F2F0E9]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
            Specialized Practices
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#F2F0E9] md:text-4xl">
            Detailed Capability Pages
          </h2>
          <div className="mt-10 divide-y divide-[#303533] border-y border-[#303533]">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group grid gap-4 py-6 transition-colors hover:bg-[#17191A] md:grid-cols-12 md:items-center md:px-4"
              >
                <div className="flex items-baseline gap-5 md:col-span-5">
                  <span className="font-mono text-xs tabular-nums text-[#1FB29A]">
                    {service.number}
                  </span>
                  <span className="font-display text-xl font-medium text-[#F2F0E9] transition-colors group-hover:text-[#1FB29A]">
                    {service.title}
                  </span>
                </div>
                <p className="text-sm text-[#A3A5A0] md:col-span-6">
                  {service.summary}
                </p>
                <div className="flex md:col-span-1 md:justify-end">
                  <ArrowUpRight
                    className="h-5 w-5 text-[#1FB29A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
