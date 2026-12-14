import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProcessSection from '@/components/ProcessSection';
import TechnologySection from '@/components/TechnologySection';
import FinalCTASection from '@/components/FinalCTASection';

export const metadata: Metadata = {
  title: 'Our Process – From Discovery to Evolution',
  description:
    'Discover LUBB Integrated’s six-stage delivery framework: Discover, Strategize, Design, Develop, Launch, and Evolve.',
  alternates: { canonical: '/process' },
};

export default function ProcessPage() {
  return (
    <>
      <section className="border-b border-[#A6824A]/20 bg-[#101111] pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Our Process' }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              How We Work
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
              Structured Discipline.{' '}
              <span className="italic font-normal text-[#A6824A]">
                Predictable Excellence.
              </span>
            </h1>
            <p className="lubb-dark-copy mt-6 text-base leading-relaxed text-[#E6E2DA]/74">
              Every project moves through six clearly defined stages designed to protect creative ambition, engineering precision, and commercial timelines.
            </p>
          </div>
        </div>
      </section>

      <ProcessSection />
      <TechnologySection />
      <FinalCTASection />
    </>
  );
}
