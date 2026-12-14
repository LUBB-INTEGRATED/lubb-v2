'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import HeroExhibitionStage, { EXHIBITION_PLATES } from './HeroExhibitionStage';
import MagneticButton from './MagneticButton';

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activePlate = EXHIBITION_PLATES[activeIndex] ?? EXHIBITION_PLATES[0];

  // Calm editorial auto-cadence; pauses immediately on pointer interaction or reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EXHIBITION_PLATES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const isBurgundyMood = activePlate.accent === 'burgundy';

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#101111] pt-16 md:pt-20">
      {/* Controlled Atmospheric Studio Lighting (Charcoal primary, Emerald atmosphere, restrained Burgundy for Brand System) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          isBurgundyMood ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 58% at 74% 48%, rgba(21, 66, 48, 0.44) 0%, rgba(16, 17, 17, 0.94) 68%, #101111 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          isBurgundyMood ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 64% 54% at 72% 48%, rgba(93, 30, 33, 0.36) 0%, rgba(16, 17, 17, 0.95) 68%, #101111 100%)',
        }}
      />
      {/* Restrained Antique Gold Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 16%, rgba(166, 130, 74, 0.08) 0%, transparent 45%)',
        }}
      />
      {/* Architectural Fine Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-75"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pb-8 pt-4 md:px-12 md:pb-10 md:pt-6">
        {/* Top Architectural Meridian: Technical Label + Studio Footprint */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#A6824A]/22 pt-4 font-mono text-[10px] tracking-[0.18em] sm:text-[11px]">
          <p className="text-[#A6824A]">
            STRATEGY · DESIGN · DEVELOPMENT · INTELLIGENCE
          </p>
          <p className="hidden text-[#E6E2DA]/48 md:block">
            RIYADH · AMSTERDAM · INTERNATIONAL
          </p>
        </div>

        {/* Upper Full-Width Asymmetric Headline Statement */}
        <div className="mt-7 md:mt-9 lg:mt-11">
          <h1 className="text-[clamp(2.25rem,5.75vw,5.65rem)] leading-[0.94] tracking-[-0.032em] text-[#E6E2DA]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
                className="block font-display font-medium"
              >
                WE TURN IDEAS INTO
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 md:pl-[7%] lg:pl-[11%]">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.94, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-baseline gap-x-3 md:gap-x-5"
              >
                <span className="font-display font-medium text-[#E6E2DA]">DIGITAL</span>
                <span className="font-serif text-[1.12em] font-light italic tracking-[-0.015em] lubb-gradient-antique-gold-text lubb-animate-gradient">
                  EXPERIENCES.
                </span>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Lower Asymmetric Multi-Plane Exhibition Composition (Not a conventional 50/50 split) */}
        <div className="mt-8 grid grid-cols-1 gap-10 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left Editorial Narrative, Actions & Interactive Discipline Directory (4 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-4 lg:pb-1"
          >
            <p className="lubb-dark-copy max-w-md text-[15px] leading-[1.7] text-[#E6E2DA]/80 md:text-base">
              From distinctive brands and powerful websites to intelligent AI solutions and
              business automation, we create the digital experiences that move businesses
              forward.
            </p>

            {/* Primary & Secondary Action Pair */}
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="group relative inline-flex min-h-[44px] items-center gap-2.5 overflow-hidden border border-[#A6824A]/75 bg-[#154230] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[#E6E2DA] transition-colors duration-200 hover:border-[#A6824A] hover:bg-[#1c563f] whitespace-nowrap"
                >
                  <span className="relative z-10">START A PROJECT</span>
                  <ArrowUpRight
                    className="relative z-10 h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <Link
                href="/work"
                className="group inline-flex min-h-[44px] items-center gap-2 border-b border-[#E6E2DA]/35 py-2 text-xs font-medium tracking-[0.14em] text-[#E6E2DA]/88 transition-colors duration-200 hover:border-[#A6824A] hover:text-[#A6824A] whitespace-nowrap"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Interactive Exhibition Discipline Selector (Unboxed Architectural Index) */}
            <div
              role="tablist"
              aria-label="Digital Experience Exhibition Disciplines"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="mt-9 border-t border-[#A6824A]/20 pt-2"
            >
              {EXHIBITION_PLATES.map((plate, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    onMouseEnter={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className="group relative flex min-h-[44px] w-full items-baseline justify-between gap-4 border-b border-[#A6824A]/14 py-2.5 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          isActive
                            ? 'text-[#A6824A]'
                            : 'text-[#E6E2DA]/40 group-hover:text-[#A6824A]/75'
                        }`}
                      >
                        {plate.index}
                      </span>
                      <span
                        className={`truncate transition-all duration-300 ${
                          isActive
                            ? 'font-serif text-lg italic text-[#E6E2DA] translate-x-1'
                            : 'text-sm font-medium text-[#E6E2DA]/62 group-hover:text-[#E6E2DA]'
                        }`}
                      >
                        {plate.discipline}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-[10px] tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                        isActive ? 'text-[#A6824A]' : 'text-[#E6E2DA]/35'
                      }`}
                    >
                      {plate.shortLabel.toUpperCase()}
                    </span>

                    {/* Active Hairline Indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="hero-exhibition-indicator"
                        aria-hidden="true"
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 -bottom-px h-px bg-[#A6824A]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Multi-Plane Visual Exhibition Canvas (8 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.92, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-8"
          >
            <HeroExhibitionStage
              activeIndex={activeIndex}
              onSelect={(idx) => {
                setActiveIndex(idx);
                setIsPaused(true);
              }}
              onInteractStart={() => setIsPaused(true)}
              onInteractEnd={() => setIsPaused(false)}
            />
          </motion.div>
        </div>

        {/* Quiet Bottom Perimeter Rail */}
        <div className="mt-8 flex items-center justify-between border-t border-[#A6824A]/18 pt-4 font-mono text-[10px] tracking-[0.18em] sm:text-[11px]">
          <span className="text-[#E6E2DA]/45">
            EXHIBITION · DEMONSTRATION CONCEPTS
          </span>
          <a
            href="#editorial-manifesto"
            className="inline-flex items-center gap-2 text-[#E6E2DA]/68 transition-colors hover:text-[#A6824A] whitespace-nowrap"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
