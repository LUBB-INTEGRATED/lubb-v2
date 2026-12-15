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
      <section className="relative overflow-hidden border-b border-[#303533] bg-[#101112] pb-20 pt-32 text-[#F2F0E9] md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
                Integrated Digital Partner
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F2F0E9]">
                Built for businesses ready to lead what comes next.
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#A3A5A0]">
                {SITE_CONFIG.supportingStatement}
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#303533] bg-[#1D2020] lg:col-span-7 lg:aspect-auto">
              <ResilientImage
                src="/images/insight_editorial_cover_1797278131573.jpg"
                alt="LUBB Integrated studio architectural interior"
                sizes="(max-width: 1024px) 100vw, 58vw"
                fallbackTitle="LUBB Integrated Studio"
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#303533] bg-[#1D2020] p-7 lg:col-span-5 md:p-9">
              <div className="space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1FB29A]">
                  Regional &amp; Global Presence
                </p>
                <div className="divide-y divide-[#303533] border-y border-[#303533]">
                  {SITE_CONFIG.contact.hubs.map((hub) => (
                    <div key={hub.region} className="py-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-display text-lg font-medium text-[#F2F0E9]">
                          {hub.region}
                        </h2>
                        <span className="font-mono text-[11px] text-[#1FB29A]">
                          {hub.city}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#A3A5A0]">{hub.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-6 pt-2 text-sm">
                <Link
                  href="/process"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F2F0E9] transition-colors hover:text-[#1FB29A]"
                >
                  <span>Our Approach</span>
                  <ArrowUpRight className="h-4 w-4 text-[#1FB29A]" aria-hidden="true" />
                </Link>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F2F0E9] transition-colors hover:text-[#1FB29A]"
                >
                  <span>Industries</span>
                  <ArrowUpRight className="h-4 w-4 text-[#1FB29A]" aria-hidden="true" />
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
