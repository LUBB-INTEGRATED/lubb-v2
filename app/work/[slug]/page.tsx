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
      <article className="bg-[#101112] pb-24 pt-32 text-[#F2F0E9] md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Work', href: '/work' },
              { label: project.title },
            ]}
          />

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="tabular-nums text-[#1FB29A]">
                Study {project.number}
              </span>
              <span aria-hidden="true" className="text-[#303533]">
                ·
              </span>
              <span className="text-[#F2F0E9]">{project.label}</span>
              <span aria-hidden="true" className="text-[#303533]">
                ·
              </span>
              <span className="text-[#A3A5A0]">{project.industry}</span>
              <span aria-hidden="true" className="text-[#303533]">
                ·
              </span>
              <span className="text-[#A3A5A0]">{project.marketFocus}</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#F2F0E9]">
              {project.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-[#A3A5A0]">
              {project.summary}
            </p>
          </div>

          {/* Showcase Visual */}
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#303533] bg-[#1D2020]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              priority
              sizes="100vw"
              fallbackTitle={project.title}
            />
          </div>

          {/* Transparency Note */}
          <div className="mt-6 rounded-xl border border-[#303533] bg-[#17191A] px-5 py-4 text-xs text-[#A3A5A0]">
            Transparency Note: This showcase entry is a curated demonstration study illustrating LUBB Integrated’s design and engineering methodology without fabricating client relationships or metrics.
          </div>

          {/* Study Breakdown */}
          <div className="mt-14 grid gap-12 border-t border-[#303533] pt-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#F2F0E9]">
                  The Strategic Challenge
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A3A5A0]">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium text-[#F2F0E9]">
                  Our Approach
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A3A5A0]">
                  {project.approach}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium text-[#F2F0E9]">
                  Technical &amp; Creative Highlights
                </h2>
                <ul className="mt-4 space-y-3 text-base text-[#F2F0E9]/90">
                  {project.architectureHighlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-[#303533] pb-3"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#1FB29A]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#303533] bg-[#1D2020] p-7">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1FB29A]">
                  Capabilities Applied
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#F2F0E9]/90">
                  {project.services.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>

                <h2 className="mt-8 border-t border-[#303533] pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1FB29A]">
                  Deliverables Demonstrated
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#A3A5A0]">
                  {project.deliverables.map((del) => (
                    <li key={del}>{del}</li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#303533] pt-6">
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
                className="inline-flex items-center gap-2 text-sm text-[#A3A5A0] transition-colors hover:text-[#1FB29A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all studies</span>
              </Link>
            </aside>
          </div>
        </div>
      </article>

      <FinalCTASection />
    </>
  );
}
