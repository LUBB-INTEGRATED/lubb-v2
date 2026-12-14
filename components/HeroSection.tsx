'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import HeroCreativeTechComposition, {
  HERO_DISCIPLINES,
  type DisciplineKey,
} from './HeroCreativeTechComposition';
import MagneticButton from './MagneticButton';

export default function HeroSection() {
  const [focusedDiscipline, setFocusedDiscipline] = useState<DisciplineKey | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isBrandFocused = focusedDiscipline === 'brand';

  return (
    <section
      aria-label="LUBB Integrated — Creative and Technology Studio"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#101111] pt-16 md:pt-20"
    >
      {/* Restrained Atmospheric Studio Depth (Charcoal primary, Emerald depth, selective Burgundy accent on Brand focus) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isBrandFocused ? 'opacity-35' : 'opacity-100'
        }`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 62% 56% at 74% 50%, rgba(21, 66, 48, 0.36) 0%, rgba(16, 17, 17, 0.94) 70%, #101111 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isBrandFocused ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 52% 48% at 62% 38%, rgba(93, 30, 33, 0.28) 0%, rgba(16, 17, 17, 0.95) 68%, #101111 100%)',
        }}
      />
      {/* Subtle Film Grain Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-70"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pb-8 pt-4 md:px-12 md:pb-10 md:pt-6">
        {/* Top Architectural Metadata Line */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#A6824A]/22 pt-4 font-mono text-[10px] tracking-[0.18em] sm:text-[11px]"
        >
          <p className="text-[#A6824A]">
            STRATEGY · DESIGN · DEVELOPMENT · INTELLIGENCE
          </p>
          <p className="hidden text-[#E6E2DA]/45 md:block">
            CREATIVE × TECHNOLOGY · RIYADH · AMSTERDAM
          </p>
        </motion.div>

        {/* Main Asymmetrical Hero Composition */}
        <div className="my-auto grid grid-cols-1 gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)] lg:items-center lg:gap-10 lg:py-10 xl:gap-12">
          {/* LEFT: Commanding Editorial Typography, Narrative & Actions */}
          <div className="flex flex-col justify-center">
            <h1 className="text-[clamp(2.2rem,3.45vw,3.65rem)] leading-[0.96] tracking-[-0.03em] text-[#E6E2DA]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.86, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-display font-medium"
                >
                  WE TURN IDEAS INTO
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.92, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3"
                >
                  <span className="font-display font-medium text-[#E6E2DA]">DIGITAL</span>
                  <span className="font-serif text-[1.12em] font-light italic tracking-[-0.015em] lubb-gradient-antique-gold-text lubb-animate-gradient">
                    EXPERIENCES.
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Supporting Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="lubb-dark-copy mt-7 max-w-md text-[15px] leading-[1.72] text-[#E6E2DA]/80 md:text-base"
            >
              From distinctive brands and powerful digital experiences to intelligent software
              and AI-powered solutions, we bring creativity and technology together to move
              businesses forward.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <MagneticButton>
                <Link
                  href="/contact"
                  className="group inline-flex min-h-[46px] items-center gap-2.5 border border-[#A6824A]/75 bg-[#154230] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[#E6E2DA] transition-colors duration-200 hover:border-[#A6824A] hover:bg-[#1c563f] whitespace-nowrap"
                >
                  <span>START A PROJECT</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <Link
                href="/work"
                className="group inline-flex min-h-[46px] items-center gap-2 border-b border-[#E6E2DA]/35 py-2 text-xs font-medium tracking-[0.14em] text-[#E6E2DA]/88 transition-colors duration-200 hover:border-[#A6824A] hover:text-[#A6824A] whitespace-nowrap"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            {/* Desktop Interactive Discipline Legend (highlights corresponding plane on hover/focus) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-11 hidden border-t border-[#A6824A]/18 pt-4 lg:block"
            >
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#E6E2DA]/42">
                FOUR CONNECTED DISCIPLINES · HOVER TO INSPECT
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
                {HERO_DISCIPLINES.map((item) => {
                  const active = focusedDiscipline === item.key;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onMouseEnter={() => setFocusedDiscipline(item.key)}
                      onMouseLeave={() => setFocusedDiscipline(null)}
                      onFocus={() => setFocusedDiscipline(item.key)}
                      onBlur={() => setFocusedDiscipline(null)}
                      className={`group flex items-baseline gap-2.5 py-0.5 text-xs transition-colors ${
                        active ? 'text-[#E6E2DA]' : 'text-[#E6E2DA]/60 hover:text-[#E6E2DA]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] tabular-nums transition-colors ${
                          active ? 'text-[#A6824A]' : 'text-[#A6824A]/65'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`transition-all duration-200 ${
                          active ? 'font-serif text-sm italic text-[#E6E2DA]' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Cohesive Multi-Discipline Layered Visual Composition */}
          <div className="min-w-0">
            <HeroCreativeTechComposition
              focusedDiscipline={focusedDiscipline}
              onFocusDiscipline={setFocusedDiscipline}
            />
          </div>
        </div>

        {/* Quiet Bottom Scroll Meridian */}
        <div className="flex items-center justify-between border-t border-[#A6824A]/18 pt-4 font-mono text-[10px] tracking-[0.18em] sm:text-[11px]">
          <span className="text-[#E6E2DA]/42">
            STUDIO SHOWCASE · DEMONSTRATION CONCEPTS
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
