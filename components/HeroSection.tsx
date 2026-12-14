'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import LivingMonolithCanvas from './LivingMonolithCanvas';
import MagneticButton from './MagneticButton';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#101111] pt-20">
      {/* Subtle Architectural Film Grain & Atmospheric Base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-75"
      />

      {/* Live 3D-Projected Architectural Particle Monolith */}
      <LivingMonolithCanvas />

      {/* Subtle Bottom-Left Readability Scrim (never obscures monolith clarity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#101111] via-[#101111]/65 to-transparent"
      />

      {/* Top Architectural Perimeter Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-6 md:px-12 md:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#A6824A]/22 pt-4">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
            INDEPENDENT DIGITAL INNOVATION AGENCY
          </p>
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#E6E2DA]/55">
            RIYADH 24.71°N · AMSTERDAM 52.37°N
          </p>
        </div>
      </div>

      {/* Main Monumental Staging — Lower Baseline Anchor */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-10 pt-28 md:px-12 md:pb-14 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Mixed-Voice Monumental Display Headline */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs tracking-[0.2em] text-[#E6E2DA]/60"
              >
                00 — ARCHITECTURE OF ESSENCE
              </motion.p>
            </div>

            <h1 className="mt-5 text-[clamp(3.15rem,7.8vw,7.4rem)] leading-[0.94] tracking-[-0.03em] text-[#E6E2DA]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-display font-medium"
                >
                  We Build
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-serif font-light italic lubb-gradient-signature-text lubb-animate-gradient"
                >
                  What’s Next.
                </motion.span>
              </span>
            </h1>
          </div>

          {/* Right Editorial Thesis & Primary Conversion Action */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-end space-y-6 lg:col-span-4 lg:pb-3"
          >
            <p className="text-base font-medium leading-relaxed text-[#E6E2DA] md:text-lg">
              Creative thinking. Intelligent technology. Digital experiences that move businesses forward.
            </p>
            <p className="lubb-dark-copy text-sm leading-relaxed text-[#E6E2DA]/70">
              From brand identity and custom development to AI automation and digital growth, we unite every discipline under one studio.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border border-[#A6824A]/70 bg-[#154230] px-7 py-3.5 text-sm font-medium text-[#E6E2DA] transition-colors duration-200 hover:border-[#A6824A] hover:bg-[#1c563f] whitespace-nowrap"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <Link
                href="#portfolio-constellation"
                className="lubb-roll-link py-2 text-sm font-medium text-[#E6E2DA]/85 whitespace-nowrap"
              >
                <span className="lubb-roll-link-primary">Explore Our Work</span>
                <span aria-hidden="true" className="lubb-roll-link-secondary">
                  Explore Our Work
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Architectural Footer Baseline inside Hero */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#A6824A]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#E6E2DA]/70">
            WE DESIGN · WE DEVELOP · WE AUTOMATE · WE ACCELERATE
          </p>

          <a
            href="#editorial-manifesto"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A6824A] transition-colors hover:text-[#E6E2DA]"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
