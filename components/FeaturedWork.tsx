'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/lib/site-data';
import ResilientImage from './ResilientImage';

const CATEGORIES = [
  'All Studies',
  'Brand & Digital',
  'Custom Software',
  'AI & Automation',
  'Flagship Commerce',
] as const;

// Varied architectural proportions & vertical offsets for spatial constellation rhythm
const FRAME_LAYOUTS = [
  {
    widthClass: 'w-[84vw] sm:w-[68vw] lg:w-[46vw] xl:w-[42vw]',
    aspectClass: 'aspect-[16/11]',
    offsetClass: 'lg:mt-0',
  },
  {
    widthClass: 'w-[80vw] sm:w-[58vw] lg:w-[34vw] xl:w-[31vw]',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'lg:mt-20',
  },
  {
    widthClass: 'w-[82vw] sm:w-[62vw] lg:w-[38vw] xl:w-[35vw]',
    aspectClass: 'aspect-[5/4]',
    offsetClass: 'lg:mt-6',
  },
  {
    widthClass: 'w-[84vw] sm:w-[68vw] lg:w-[45vw] xl:w-[41vw]',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'lg:mt-14',
  },
];

export default function FeaturedWork() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All Studies');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredAccent, setHoveredAccent] = useState<PortfolioProject['accent'] | null>(
    null
  );
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    velocity: 0,
    moved: false,
    rafId: 0,
  });
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'All Studies'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));
  const activeStudy = filteredProjects[safeActiveIndex] || filteredProjects[0];
  const ambientAccent = hoveredAccent ?? activeStudy?.accent ?? 'emerald';

  const scrollToStudy = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(filteredProjects.length - 1, index));
      setActiveIndex(clamped);
      const track = trackRef.current;
      const card = cardRefs.current[clamped];
      if (!track || !card) return;

      const targetLeft =
        card.offsetLeft - Math.max(24, (track.clientWidth - card.clientWidth) * 0.18);
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [filteredProjects.length, prefersReducedMotion]
  );

  const handleCategoryChange = (category: (typeof CATEGORIES)[number]) => {
    setSelectedCategory(category);
    setActiveIndex(0);
    setHoveredAccent(null);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  // Sync active index on manual scroll / touch swipe
  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth * 0.35;
    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((el, idx) => {
      if (!el || idx >= filteredProjects.length) return;
      const elCenter = el.offsetLeft + el.clientWidth * 0.5;
      const dist = Math.abs(elCenter - center);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });

    setActiveIndex(closest);
  };

  // Inertial mouse drag physics (desktop)
  const stopInertia = () => {
    if (dragState.current.rafId) {
      window.cancelAnimationFrame(dragState.current.rafId);
      dragState.current.rafId = 0;
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !trackRef.current) return;
    // Do not hijack clicks on interactive buttons/links
    if ((e.target as HTMLElement).closest('a, button')) return;

    stopInertia();
    dragState.current.active = true;
    dragState.current.moved = false;
    dragState.current.startX = e.clientX;
    dragState.current.lastX = e.clientX;
    dragState.current.startScrollLeft = trackRef.current.scrollLeft;
    dragState.current.velocity = 0;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;

    const frameDelta = e.clientX - dragState.current.lastX;
    dragState.current.velocity = frameDelta;
    dragState.current.lastX = e.clientX;
    trackRef.current.scrollLeft = dragState.current.startScrollLeft - dx;
  };

  const handleMouseUpOrLeave = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);

    const track = trackRef.current;
    if (!track || prefersReducedMotion) return;

    let v = dragState.current.velocity * 1.15;
    const glide = () => {
      if (Math.abs(v) < 0.35) {
        dragState.current.rafId = 0;
        return;
      }
      track.scrollLeft -= v;
      v *= 0.93;
      dragState.current.rafId = window.requestAnimationFrame(glide);
    };
    dragState.current.rafId = window.requestAnimationFrame(glide);
  };

  // Shift+wheel or horizontal trackpad wheel support without hijacking normal vertical scroll
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    if (e.shiftKey && Math.abs(e.deltaY) > 0) {
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    }
  };

  // Keyboard navigation when stage is focused
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToStudy(safeActiveIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToStudy(safeActiveIndex - 1);
    }
  };

  useEffect(() => {
    return () => stopInertia();
  }, []);

  // Close curtain modal on Escape
  useEffect(() => {
    if (!previewProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewProject]);

  // Isolated chapter backdrop tint (never placing emerald & burgundy side by side)
  const ambientBackdropClass =
    ambientAccent === 'burgundy'
      ? 'bg-[radial-gradient(ellipse_at_65%_50%,rgba(93,30,33,0.34)_0%,rgba(16,17,17,0)_68%)]'
      : ambientAccent === 'gold'
        ? 'bg-[radial-gradient(ellipse_at_65%_50%,rgba(166,130,74,0.18)_0%,rgba(16,17,17,0)_68%)]'
        : 'bg-[radial-gradient(ellipse_at_65%_50%,rgba(21,66,48,0.32)_0%,rgba(16,17,17,0)_68%)]';

  return (
    <section
      id="portfolio-constellation"
      aria-labelledby="portfolio-constellation-heading"
      className="relative overflow-hidden border-b border-[#A6824A]/18 bg-[#101111] py-28 md:py-36"
    >
      {/* Dynamic Isolated Material Atmosphere */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-700 ${ambientBackdropClass}`}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top Editorial Header & Functional Filter Bar */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              02 / SELECTED WORK CONSTELLATION
            </p>
            <h2
              id="portfolio-constellation-heading"
              className="mt-4 text-[clamp(2.4rem,5vw,4.7rem)] leading-[1.01] tracking-[-0.025em] text-[#E6E2DA]"
            >
              <span className="font-display font-medium">Selected Work.</span>{' '}
              <span className="font-serif font-light italic text-[#A6824A]">
                Meaningful Impact.
              </span>
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="lubb-dark-copy text-sm leading-relaxed text-[#E6E2DA]/70">
              Architectural demonstration studies illustrating LUBB’s integrated craft across brand systems, custom software, AI orchestration, and digital commerce. Drag, swipe, or use the directional controls below.
            </p>

            {/* Clean Unboxed Functional Category Filters */}
            <div
              role="group"
              aria-label="Filter demonstration studies by discipline"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#A6824A]/20 pt-4"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`relative pb-1 font-mono text-[11px] tracking-[0.12em] transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'text-[#A6824A]'
                        : 'text-[#E6E2DA]/55 hover:text-[#E6E2DA]'
                    }`}
                  >
                    {category}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px bg-[#A6824A]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Visible Architectural Navigation Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#A6824A]/18 py-4">
          <div className="flex items-center gap-6">
            <span className="font-mono text-xs tabular-nums text-[#A6824A]">
              0{safeActiveIndex + 1} / 0{filteredProjects.length}
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#E6E2DA]/55 sm:inline">
              DRAG CANVAS · SHIFT + SCROLL · ARROW KEYS
            </span>
          </div>

          {/* Study Index Scrubber & Explicit Prev / Next Arrows */}
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 md:flex">
              {filteredProjects.map((study, idx) => (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => scrollToStudy(idx)}
                  aria-label={`Jump to study ${idx + 1}: ${study.title}`}
                  className={`h-1 transition-all duration-300 ${
                    idx === safeActiveIndex
                      ? 'w-10 bg-[#A6824A]'
                      : 'w-4 bg-[#E6E2DA]/25 hover:bg-[#E6E2DA]/55'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToStudy(safeActiveIndex - 1)}
                disabled={safeActiveIndex <= 0}
                aria-label="Previous study"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#A6824A]/35 bg-[#101111] text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToStudy(safeActiveIndex + 1)}
                disabled={safeActiveIndex >= filteredProjects.length - 1}
                aria-label="Next study"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#A6824A]/35 bg-[#101111] text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Spatial Draggable / Touch Constellation Rail */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Interactive Spatial Portfolio Constellation"
        data-cursor="drag"
        onScroll={handleTrackScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        className={`relative z-10 mt-12 flex select-none gap-8 overflow-x-auto px-6 pb-8 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-14 md:px-12 lg:px-[max(3rem,calc((100vw-1440px)/2+3rem))] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {filteredProjects.map((project, idx) => {
          const layout = FRAME_LAYOUTS[idx % FRAME_LAYOUTS.length];
          const isFocused = idx === safeActiveIndex;

          return (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => setHoveredAccent(project.accent)}
              onMouseLeave={() => setHoveredAccent(null)}
              className={`group shrink-0 transition-opacity duration-500 ${layout.widthClass} ${layout.offsetClass} ${
                isFocused ? 'opacity-100' : 'opacity-85 hover:opacity-100'
              }`}
            >
              {/* Unboxed Architectural Frame with Precision Corner Ticks */}
              <div
                data-cursor="explore"
                onClick={() => {
                  if (!dragState.current.moved) {
                    setPreviewProject(project);
                  }
                }}
                className={`relative overflow-hidden bg-[#151716] ${layout.aspectClass}`}
              >
                {/* Four Subtle Antique Gold Calibration Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-[#A6824A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r border-t border-[#A6824A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-[#A6824A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b border-r border-[#A6824A]/65"
                />

                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  sizes="(max-width: 768px) 85vw, 45vw"
                  fallbackTitle={project.title}
                  fallbackAccent={project.accent}
                  className="lubb-darkroom-media group-hover:scale-[1.045]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101111]/70 via-transparent to-transparent" />

                {/* Subtle Bottom-Left Study Plate */}
                <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#E6E2DA]/85">
                    {project.number} · {project.label.toUpperCase()}
                  </span>
                  <span className="font-mono text-[11px] text-[#A6824A]">
                    {project.marketFocus}
                  </span>
                </div>
              </div>

              {/* Clean Unboxed Typographic Metadata Below Frame */}
              <div className="mt-6 border-t border-[#A6824A]/20 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] text-[#E6E2DA]/55">
                  <span>{project.industry}</span>
                  <span>{project.services.slice(0, 2).join(' · ')}</span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-[#E6E2DA] transition-colors group-hover:text-[#A6824A] md:text-[1.75rem]">
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Open full study: ${project.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#A6824A]/30 text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:bg-[#154230] hover:text-[#E6E2DA]"
                  >
                    <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                  </Link>
                </div>

                <p className="lubb-dark-copy mt-3 max-w-xl text-sm leading-relaxed text-[#E6E2DA]/68">
                  {project.summary}
                </p>
              </div>
            </article>
          );
        })}

        {/* Terminal Editorial Archival Link at End of Constellation */}
        <div className="flex w-[72vw] shrink-0 flex-col justify-between border-l border-[#A6824A]/20 pl-8 sm:w-[44vw] lg:w-[26vw] lg:pl-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              ARCHIVE INDEX
            </p>
            <p className="mt-4 font-serif text-3xl italic leading-snug text-[#E6E2DA]">
              Explore every architectural study and sector blueprint.
            </p>
          </div>
          <Link
            href="/work"
            className="mt-10 inline-flex items-center gap-3 border-b border-[#A6824A] pb-3 font-display text-lg font-medium text-[#E6E2DA] transition-colors hover:text-[#A6824A]"
          >
            <span>Open Full Archive</span>
            <ArrowUpRight className="h-5 w-5 text-[#A6824A]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Full-Bleed Architectural Curtain Study Preview */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="curtain-study-title"
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0d0d]/92 p-4 backdrop-blur-md md:p-10"
          >
            <motion.div
              initial={{ clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.7 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              exit={{ clipPath: 'inset(6% 0% 6% 0%)', opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-[#A6824A]/35 bg-[#101111]"
            >
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close architectural study preview"
                className="absolute right-5 top-5 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#A6824A]/45 bg-[#101111]/90 text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="grid lg:grid-cols-12">
                <div className="relative aspect-[4/3] bg-[#151716] lg:col-span-6 lg:aspect-auto">
                  <ResilientImage
                    src={previewProject.image}
                    alt={previewProject.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    fallbackTitle={previewProject.title}
                    fallbackAccent={previewProject.accent}
                  />
                </div>

                <div className="flex flex-col justify-between p-8 lg:col-span-6 md:p-10">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#A6824A]">
                      {previewProject.number} · {previewProject.label.toUpperCase()} · {previewProject.marketFocus.toUpperCase()}
                    </p>
                    <h3
                      id="curtain-study-title"
                      className="mt-4 font-display text-3xl font-medium leading-tight text-[#E6E2DA]"
                    >
                      {previewProject.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#E6E2DA]/76">
                      {previewProject.approach}
                    </p>

                    <div className="mt-7 border-t border-[#A6824A]/20 pt-5">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#A6824A]">
                        ARCHITECTURAL DELIVERABLES
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-[#E6E2DA]/84">
                        {previewProject.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#A6824A]/20 pt-6">
                    <Link
                      href={`/work/${previewProject.slug}`}
                      className="inline-flex items-center gap-2 border border-[#A6824A] bg-[#154230] px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#E6E2DA] transition-colors hover:bg-[#1e5a42]"
                    >
                      <span>READ FULL STUDY</span>
                      <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                    </Link>

                    <Link
                      href="/contact"
                      className="text-xs font-medium text-[#E6E2DA]/72 hover:text-[#A6824A]"
                    >
                      Commission a similar system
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
