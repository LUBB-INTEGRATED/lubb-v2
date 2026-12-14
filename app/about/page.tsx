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
    'Learn how LUBB Integrated unites creative direction, custom software engineering, AI automation, and digital growth for Saudi Arabia, the Netherlands, and global enterprises.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#A6824A]/20 bg-[#101111] pb-20 pt-32 md:pb-28 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
                Independent Digital Innovation Agency
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
                Built for Businesses Ready to{' '}
                <span className="italic font-normal text-[#A6824A]">
                  Lead What’s Next.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="lubb-dark-copy text-base leading-relaxed text-[#E6E2DA]/78">
                {SITE_CONFIG.supportingStatement}
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="relative aspect-[16/10] overflow-hidden border border-[#A6824A]/25 bg-[#141615] lg:col-span-7 lg:aspect-auto">
              <ResilientImage
                src="/images/insight_editorial_cover_1797278131573.jpg"
                alt="LUBB Integrated studio architectural interior with dark charcoal walls, travertine table, and emerald glass"
                sizes="(max-width: 1024px) 100vw, 58vw"
                fallbackTitle="LUBB Integrated Studio"
                fallbackAccent="emerald"
              />
            </div>

            <div className="flex flex-col justify-between border border-[#A6824A]/25 bg-[#141615] p-8 lg:col-span-5 md:p-10">
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
                  Regional &amp; Global Presence
                </p>
                <div className="divide-y divide-[#A6824A]/15 border-y border-[#A6824A]/15">
                  {SITE_CONFIG.contact.hubs.map((hub) => (
                    <div key={hub.region} className="py-5">
                      <div className="flex items-baseline justify-between">
                        <h2 className="font-serif text-2xl font-medium text-[#E6E2DA]">
                          {hub.region}
                        </h2>
                        <span className="text-xs text-[#A6824A]">{hub.city}</span>
                      </div>
                      <p className="mt-2 text-sm text-[#E6E2DA]/70">{hub.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 pt-2 text-sm">
                <Link
                  href="/process"
                  className="inline-flex items-center gap-1.5 font-medium text-[#E6E2DA] hover:text-[#A6824A]"
                >
                  <span>Our Process</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                </Link>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 font-medium text-[#E6E2DA] hover:text-[#A6824A]"
                >
                  <span>Industries Served</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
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
