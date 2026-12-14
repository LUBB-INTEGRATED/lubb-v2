import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ServicesExplorer from '@/components/ServicesExplorer';
import FinalCTASection from '@/components/FinalCTASection';
import { SERVICES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Services – Full-Spectrum Digital Capabilities',
  description:
    'Explore LUBB Integrated’s seven core capabilities: Design & Branding, Website Development, Custom Software, AI & Automation, Digital Marketing & SEO, Creative & Content, and Digital Infrastructure.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#A6824A]/20 bg-[#101111] pb-16 pt-32 md:pb-24 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              Seven Integrated Disciplines
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
              Everything Your Business Needs to{' '}
              <span className="italic font-normal text-[#A6824A]">Move Forward.</span>
            </h1>
            <p className="lubb-dark-copy mt-6 max-w-2xl text-base leading-relaxed text-[#E6E2DA]/76">
              From strategic brand identity and bespoke web applications to applied AI automation and resilient digital infrastructure, every discipline operates within one unified team.
            </p>
          </div>
        </div>
      </section>

      <ServicesExplorer />

      {/* Direct Service Index Directory */}
      <section className="border-b border-[#A6824A]/15 bg-[#121413] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <h2 className="font-serif text-3xl font-medium text-[#E6E2DA] md:text-4xl">
            Dedicated Capability Pages
          </h2>
          <div className="mt-10 divide-y divide-[#A6824A]/18 border-y border-[#A6824A]/18">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group grid gap-4 py-7 transition-colors hover:bg-[#154230]/15 md:grid-cols-12 md:items-center md:px-4"
              >
                <div className="flex items-baseline gap-5 md:col-span-5">
                  <span className="text-xs font-medium tabular-nums text-[#A6824A]">
                    {service.number}
                  </span>
                  <span className="font-serif text-2xl font-medium text-[#E6E2DA] group-hover:text-[#A6824A]">
                    {service.title}
                  </span>
                </div>
                <p className="text-sm text-[#E6E2DA]/70 md:col-span-6">
                  {service.summary}
                </p>
                <div className="flex md:col-span-1 md:justify-end">
                  <ArrowUpRight
                    className="h-5 w-5 text-[#A6824A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
