import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProcessSection from '@/components/ProcessSection';
import TechnologySection from '@/components/TechnologySection';
import FinalCTASection from '@/components/FinalCTASection';

export const metadata: Metadata = {
  title: 'Our Approach – From Discovery to Evolution',
  description:
    'Discover LUBB Integrated’s six-stage delivery framework: Discover, Strategize, Design, Develop, Launch, and Evolve.',
  alternates: { canonical: '/process' },
};

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#111112]/12 bg-[#F2EEE5] pb-14 pt-32 text-[#111112] md:pb-16 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-cream-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            surface="cream"
            items={[{ label: 'Home', href: '/' }, { label: 'Approach' }]}
          />
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#713B46]">
              How We Work
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#111112]">
              Structured discipline.{' '}
              <span className="font-serif font-normal italic text-[#713B46]">
                Predictable execution.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C554E]">
              Every engagement moves through six clearly defined stages designed to protect creative ambition, engineering precision, and commercial timelines.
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
