import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import FeaturedWork from '@/components/FeaturedWork';
import FinalCTASection from '@/components/FinalCTASection';

export const metadata: Metadata = {
  title: 'Work – Selected Client Case Studies',
  description:
    'Explore LUBB Integrated’s client engagements across brand identity, custom web platforms, AI workflow automation, and headless commerce.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#2A282B] bg-[#111112] pb-14 pt-32 text-[#F4EFE8] md:pb-16 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-dark-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Work' }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B06C7A]">
              Selected Work
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#F4EFE8]">
              Crafted for clarity, engineered for{' '}
              <span className="font-serif font-normal italic text-[#B06C7A]">
                longevity.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A9A29B]">
              Client partnerships across Saudi Arabia and Europe uniting brand direction, custom software engineering, applied AI, and measurable growth.
            </p>
          </div>
        </div>
      </section>

      <FeaturedWork />
      <FinalCTASection />
    </>
  );
}
