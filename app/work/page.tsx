import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import FeaturedWork from '@/components/FeaturedWork';
import FinalCTASection from '@/components/FinalCTASection';

export const metadata: Metadata = {
  title: 'Our Work – Selected Demonstration Studies',
  description:
    'Explore LUBB Integrated’s editorial portfolio concepts across brand identity, custom web platforms, AI workflow automation, and digital flagships.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#A6824A]/20 bg-[#101111] pb-12 pt-32 md:pb-16 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-gradient-burgundy-depth opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our Work' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              Portfolio Showcase
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
              Crafted for Clarity,{' '}
              <span className="italic font-normal text-[#A6824A]">
                Built for Longevity.
              </span>
            </h1>
            <p className="lubb-dark-copy mt-6 text-base leading-relaxed text-[#E6E2DA]/76">
              Each demonstration study below illustrates how LUBB combines visual direction, modern engineering, and practical automation into cohesive digital products.
            </p>
          </div>
        </div>
      </section>

      <FeaturedWork />
      <FinalCTASection />
    </>
  );
}
