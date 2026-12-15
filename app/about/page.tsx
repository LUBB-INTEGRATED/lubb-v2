import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import WhyLubbSection from '@/components/WhyLubbSection';
import FinalCTASection from '@/components/FinalCTASection';
import ResilientImage from '@/components/ResilientImage';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About LUBB Integrated',
  description:
    'Learn how LUBB Integrated unites business strategy, creative direction, custom software engineering, AI automation, and digital growth across Saudi Arabia, the Netherlands, and international markets.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#2A282B] bg-[#111112] pb-20 pt-32 text-[#F4EFE8] md:pb-28 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-dark-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B06C7A]">
                Integrated Digital Partner
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F4EFE8]">
                Built for businesses ready to lead{' '}
                <span className="font-serif font-normal italic text-[#B06C7A]">
                  what comes next.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#A9A29B]">
                {SITE_CONFIG.supportingStatement}
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#2A282B] bg-[#19181A] lg:col-span-7 lg:aspect-auto">
              <ResilientImage
                src="/images/insight_editorial_cover_1797278131573.jpg"
                alt="LUBB Integrated studio architectural interior"
                sizes="(max-width: 1024px) 100vw, 58vw"
                fallbackTitle="LUBB Integrated Studio"
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#2A282B] bg-[#19181A] p-7 lg:col-span-5 md:p-9">
              <div className="space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B06C7A]">
                  Regional &amp; Global Presence
                </p>
                <div className="divide-y divide-[#2A282B] border-y border-[#2A282B]">
                  {SITE_CONFIG.contact.hubs.map((hub) => (
                    <div key={hub.region} className="py-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-display text-lg font-medium text-[#F4EFE8]">
                          {hub.region}
                        </h2>
                        <span className="font-mono text-[11px] text-[#B06C7A]">
                          {hub.city}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#A9A29B]">{hub.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-6 pt-2 text-sm">
                <Link
                  href="/process"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F4EFE8] transition-colors hover:text-[#B06C7A]"
                >
                  <span>Our Approach</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B06C7A]" aria-hidden="true" />
                </Link>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F4EFE8] transition-colors hover:text-[#B06C7A]"
                >
                  <span>Industries</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B06C7A]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyLubbSection />
      <FinalCTASection />
    </>
  );
}
