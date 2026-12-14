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
      <article className="bg-[#101111] pb-24 pt-32 md:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Our Work', href: '/work' },
              { label: project.title },
            ]}
          />

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#A6824A]">
              <span className="tabular-nums">Study {project.number}</span>
              <span aria-hidden="true">·</span>
              <span>{project.label}</span>
              <span aria-hidden="true">·</span>
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span>{project.marketFocus}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] text-[#E6E2DA]">
              {project.title}
            </h1>

            <p className="lubb-dark-copy mt-6 text-lg leading-relaxed text-[#E6E2DA]/80">
              {project.summary}
            </p>
          </div>

          {/* Showcase Visual */}
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden border border-[#A6824A]/25 bg-[#141615]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              priority
              sizes="100vw"
              fallbackTitle={project.title}
              fallbackAccent={project.accent}
            />
          </div>

          {/* Transparent Concept Attribution Note */}
          <div className="mt-6 border border-[#A6824A]/20 bg-[#141615] px-6 py-4 text-xs text-[#E6E2DA]/68">
            Transparency Note: This showcase entry is a curated demonstration study created to illustrate LUBB Integrated’s architectural, design, and engineering methodology without fabricating client relationships or metrics.
          </div>

          {/* Editorial Breakdown */}
          <div className="mt-16 grid gap-12 border-t border-[#A6824A]/20 pt-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-serif text-3xl font-medium text-[#E6E2DA]">
                  The Strategic Challenge
                </h2>
                <p className="lubb-dark-copy mt-4 text-base leading-relaxed text-[#E6E2DA]/76">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-serif text-3xl font-medium text-[#E6E2DA]">
                  Our Architectural Approach
                </h2>
                <p className="lubb-dark-copy mt-4 text-base leading-relaxed text-[#E6E2DA]/76">
                  {project.approach}
                </p>
              </div>

              <div>
                <h2 className="font-serif text-3xl font-medium text-[#E6E2DA]">
                  Technical &amp; Editorial Highlights
                </h2>
                <ul className="mt-4 space-y-3 text-base text-[#E6E2DA]/78">
                  {project.architectureHighlights.map((item) => (
                    <li key={item} className="border-b border-[#A6824A]/15 pb-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-8 lg:col-span-5">
              <div className="border border-[#A6824A]/25 bg-[#141615] p-8">
                <h2 className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
                  Services Applied
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#E6E2DA]/85">
                  {project.services.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>

                <h2 className="mt-8 border-t border-[#A6824A]/20 pt-6 text-xs font-medium tracking-[0.18em] text-[#A6824A]">
                  Deliverables Demonstrated
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#E6E2DA]/78">
                  {project.deliverables.map((del) => (
                    <li key={del}>{del}</li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#A6824A]/20 pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#A6824A] bg-[#154230] px-6 py-3.5 text-sm font-medium text-[#E6E2DA] transition-colors hover:bg-[#1e5a42]"
                  >
                    <span>Discuss a Project Like This</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm text-[#E6E2DA]/75 hover:text-[#A6824A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all demonstration studies</span>
              </Link>
            </aside>
          </div>
        </div>
      </article>

      <FinalCTASection />
    </>
  );
}
