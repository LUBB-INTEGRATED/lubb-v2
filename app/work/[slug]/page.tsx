import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ResilientImage from '@/components/ResilientImage';
import FinalCTASection from '@/components/FinalCTASection';
import { PORTFOLIO_PROJECTS } from '@/lib/site-data';

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Study Not Found' };

  return {
    title: `${project.title} (${project.label})`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <article className="bg-[#F2EEE5] pb-24 pt-32 text-[#111112] md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            surface="cream"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Work', href: '/work' },
              { label: project.title },
            ]}
          />

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="tabular-nums text-[#713B46]">
                Project {project.number}
              </span>
              <span aria-hidden="true" className="text-[#111112]/25">
                ·
              </span>
              <span className="text-[#111112]">{project.client}</span>
              <span aria-hidden="true" className="text-[#111112]/25">
                ·
              </span>
              <span className="text-[#5C554E]">{project.industry}</span>
              <span aria-hidden="true" className="text-[#111112]/25">
                ·
              </span>
              <span className="text-[#5C554E]">{project.marketFocus}</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111112]">
              {project.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-[#5C554E]">
              {project.summary}
            </p>
          </div>

          {/* Showcase Visual */}
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#B49A70]/45 bg-[#19181A]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              priority
              sizes="100vw"
              fallbackTitle={project.title}
            />
          </div>

          {/* Measured Outcomes Strip */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#111112]/12 bg-[#F9F6F0] px-6 py-5"
              >
                <span className="block font-display text-2xl font-medium tabular-nums text-[#111112] md:text-3xl">
                  {metric.value}
                </span>
                <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C554E]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Study Breakdown */}
          <div className="mt-14 grid gap-12 border-t border-[#111112]/12 pt-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#111112]">
                  The Strategic Challenge
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5C554E]">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium text-[#111112]">
                  Our Approach
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5C554E]">
                  {project.approach}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium text-[#111112]">
                  Technical &amp; Creative Highlights
                </h2>
                <ul className="mt-4 space-y-3 text-base text-[#111112]/90">
                  {project.architectureHighlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-[#111112]/12 pb-3"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#713B46]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#111112]/12 bg-[#F9F6F0] p-7">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#713B46]">
                  Capabilities Applied
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#111112]/90">
                  {project.services.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>

                <h2 className="mt-8 border-t border-[#111112]/12 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#713B46]">
                  Deliverables Demonstrated
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#5C554E]">
                  {project.deliverables.map((del) => (
                    <li key={del}>{del}</li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#111112]/12 pt-6">
                  <Link href="/contact" className="group lubb-btn-primary w-full">
                    <span>Discuss a Project Like This</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm text-[#5C554E] transition-colors hover:text-[#713B46]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all projects</span>
              </Link>
            </aside>
          </div>
        </div>
      </article>

      <FinalCTASection />
    </>
  );
}
