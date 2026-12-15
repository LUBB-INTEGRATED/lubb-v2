'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/lib/site-data';
import { LUBB_EASE, LUBB_VIEWPORT } from '@/lib/motion';
import ResilientImage from './ResilientImage';

const CATEGORIES = [
  'All Projects',
  'Brand & Digital',
  'Custom Software',
  'AI & Automation',
  'Flagship Commerce',
] as const;

export default function FeaturedWork() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All Projects');
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!previewProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewProject]);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative overflow-hidden border-b border-[#111112]/12 bg-[#F2EEE5] py-24 text-[#111112] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-cream-ambient"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Section Header & Discipline Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#713B46]">
              Selected Work
            </p>
            <h2
              id="selected-work-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#111112]"
            >
              Craft built to perform across{' '}
              <span className="font-serif font-normal italic text-[#713B46]">
                every touchpoint.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#5C554E] lg:text-right">
              Selected client partnerships across Saudi Arabia and Europe uniting brand identity, custom platforms, AI automation, and measurable growth.
            </p>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 border-b border-[#111112]/30 pb-1 text-sm font-medium text-[#111112] transition-colors hover:border-[#713B46] hover:text-[#713B46]"
            >
              <span>View All Work</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#713B46] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filter selected work by capability"
          className="mt-10 flex flex-wrap items-center gap-2 border-y border-[#111112]/12 py-4"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#F9F6F0] text-[#111112] ring-1 ring-[#713B46]/55'
                    : 'text-[#5C554E] hover:bg-[#F9F6F0]/70 hover:text-[#111112]'
                }`}
              >
                {category}
              </button>
            );
          })}
          <span className="ml-auto hidden font-mono text-[11px] tabular-nums text-[#5C554E] sm:inline">
            0{filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
          </span>
        </div>

        {/* 2-Column Gallery Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUBB_VIEWPORT}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.06, 0.18),
                ease: LUBB_EASE,
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#111112]/12 bg-[#F9F6F0] p-4 transition-colors duration-300 hover:border-[#B49A70]/65 md:p-5"
            >
              {/* Individual Portfolio Preview Stage */}
              <button
                type="button"
                data-cursor="explore"
                onClick={() => setPreviewProject(project)}
                aria-label={`Preview study: ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#111112]/10 bg-[#111112] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB29A]"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  fallbackTitle={project.title}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111112]/72 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="rounded-md border border-[#B49A70]/30 bg-[#111112]/82 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4EFE8] backdrop-blur-sm">
                    <span className="text-[#B49A70]">{project.number}</span> · {project.category}
                  </span>
                  <span className="rounded-md bg-[#111112]/82 px-2.5 py-1 font-mono text-[10px] text-[#A9A29B] backdrop-blur-sm">
                    {project.marketFocus}
                  </span>
                </div>
              </button>

              {/* Card Metadata */}
              <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-5">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-medium tracking-tight text-[#111112] transition-colors group-hover:text-[#713B46] md:text-2xl">
                      <Link href={`/work/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`Open full study: ${project.title}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#111112]/15 bg-[#F2EEE5] text-[#111112] transition-colors duration-200 hover:border-[#713B46] hover:bg-[#713B46] hover:text-[#F4EFE8]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C554E]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#111112]/10 pt-4 font-mono text-[11px] text-[#5C554E]">
                  <span>{project.services.join(' · ')}</span>
                  {project.metrics[0] && (
                    <span className="tabular-nums text-[#713B46]">
                      {project.metrics[0].value} {project.metrics[0].label}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Study Quick-Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="study-preview-title"
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111112]/88 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: LUBB_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#B49A70]/30 bg-[#19181A] text-[#F4EFE8] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close study preview"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2A282B] bg-[#111112]/90 text-[#F4EFE8] transition-colors hover:border-[#B49A70] hover:text-[#B49A70]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="grid lg:grid-cols-12">
                <div className="relative aspect-[16/10] bg-[#111112] lg:col-span-6 lg:aspect-auto">
                  <ResilientImage
                    src={previewProject.image}
                    alt={previewProject.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    fallbackTitle={previewProject.title}
                  />
                </div>

                <div className="flex flex-col justify-between p-6 md:p-9 lg:col-span-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B49A70]">
                      {previewProject.number} · {previewProject.label} · {previewProject.marketFocus}
                    </p>
                    <h3
                      id="study-preview-title"
                      className="mt-3 font-display text-2xl font-medium leading-tight text-[#F4EFE8] md:text-3xl"
                    >
                      {previewProject.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#A9A29B]">
                      {previewProject.approach}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#2A282B] pt-5">
                      {previewProject.metrics.map((metric) => (
                        <div key={metric.label}>
                          <span className="block font-display text-lg font-medium tabular-nums text-[#F4EFE8]">
                            {metric.value}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#A9A29B]">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 border-t border-[#2A282B] pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9A29B]">
                        Key Deliverables
                      </p>
                      <ul className="mt-3 grid gap-2 text-sm text-[#F4EFE8]/90 sm:grid-cols-2">
                        {previewProject.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B49A70]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#2A282B] pt-6">
                    <Link
                      href={`/work/${previewProject.slug}`}
                      className="lubb-btn-primary"
                    >
                      <span>View Full Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href="/contact"
                      className="lubb-btn-secondary"
                    >
                      <span>Start Similar Project</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
