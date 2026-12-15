import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import FeaturedWork from '@/components/FeaturedWork';
import FinalCTASection from '@/components/FinalCTASection';

export const metadata: Metadata = {
  title: 'Work – Selected Demonstration Studies',
  description:
    'Explore LUBB Integrated’s portfolio concepts across brand identity, custom web platforms, AI workflow automation, and digital flagships.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#2A2729] bg-[#0E0E10] pb-14 pt-32 text-[#F4EFE8] md:pb-16 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-dark-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Work' }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45B67]">
              Portfolio Showcase
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F4EFE8]">
              Crafted for clarity, engineered for{' '}
              <span className="font-serif font-normal italic text-[#B45B67]">
                longevity.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A9A29B]">
              Each demonstration study illustrates how LUBB unites visual direction, modern engineering, and practical automation into cohesive digital products.
            </p>
          </div>
        </div>
      </section>

      <FeaturedWork />
      <FinalCTASection />
    </>
  );
}
