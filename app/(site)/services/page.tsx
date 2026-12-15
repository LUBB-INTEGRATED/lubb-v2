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
      <section className="relative overflow-hidden border-b border-[#2A282B] bg-[#111112] pb-16 pt-32 text-[#F4EFE8] md:pb-24 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-dark-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Capabilities' }]} />

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B06C7A]">
              Integrated Capabilities
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F4EFE8]">
              Strategy, creative, technology, and growth working as{' '}
              <span className="font-serif font-normal italic text-[#B06C7A]">
                one.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A9A29B]">
              From positioning and identity to bespoke software, AI integration, and measurable acquisition—every discipline operates under one accountable roof.
            </p>
          </div>
        </div>
      </section>

      <AnimatedServicesSection />

      {/* Direct Capability Index Directory on Warm Cream */}
      <section className="relative overflow-hidden border-b border-[#111112]/12 bg-[#F2EEE5] py-24 text-[#111112]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-cream-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#713B46]">
            Specialized Practices
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#111112] md:text-4xl">
            Detailed Capability Pages
          </h2>
          <div className="mt-10 divide-y divide-[#111112]/12 border-y border-[#111112]/14">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group grid gap-4 py-6 transition-colors hover:bg-[#F9F6F0]/80 md:grid-cols-12 md:items-center md:px-4"
              >
                <div className="flex items-baseline gap-5 md:col-span-5">
                  <span className="font-mono text-xs tabular-nums text-[#713B46]">
                    {service.number}
                  </span>
                  <span className="font-display text-xl font-medium text-[#111112] transition-colors group-hover:text-[#713B46]">
                    {service.title}
                  </span>
                </div>
                <p className="text-sm text-[#5C554E] md:col-span-6">
                  {service.summary}
                </p>
                <div className="flex md:col-span-1 md:justify-end">
                  <ArrowUpRight
                    className="h-5 w-5 text-[#713B46] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
