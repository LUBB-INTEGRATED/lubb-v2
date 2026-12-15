'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import LubbEcosystemIllustration from './LubbEcosystemIllustration';
import MagneticButton from './MagneticButton';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="LUBB Integrated — The LUBB Business Ecosystem"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#101111] pt-16 md:pt-20"
    >
      {/* Restrained Charcoal & Deep Emerald Ecosystem Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 62% 58% at 72% 52%, rgba(21, 66, 48, 0.34) 0%, rgba(16, 17, 17, 0.95) 68%, #101111 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-70"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pb-8 pt-4 md:px-12 md:pb-10 md:pt-6">
        {/* Top Perimeter Metadata Meridian */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#A6824A]/22 pt-4 font-mono text-[10px] tracking-[0.18em] sm:text-[11px]"
        >
          <p className="text-[#A6824A]">
            STRATEGY · CREATIVE · TECHNOLOGY · GROWTH
          </p>
          <p className="hidden text-[#E6E2DA]/45 md:block">
            THE LUBB BUSINESS ECOSYSTEM
          </p>
        </motion.div>

        {/* Editorial Asymmetrical Desktop Layout */}
        <div className="my-auto grid grid-cols-1 gap-10 py-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.22fr)] lg:items-center lg:gap-10 lg:py-8 xl:gap-12">
          {/* LEFT SIDE: Eyebrow, Monumental Headline, Supporting Copy, CTAs */}
          <div className="flex flex-col justify-center">
            {/* Small Eyebrow */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] leading-relaxed tracking-[0.16em] text-[#A6824A]"
            >
              THE CORE OF YOUR BUSINESS. THE POTENTIAL OF WHAT’S NEXT.
            </motion.p>

            {/* Main Headline (Strongest Textual Element) */}
            <h1 className="mt-5 text-[clamp(2.35rem,3.85vw,4.15rem)] leading-[0.95] tracking-[-0.032em] text-[#E6E2DA]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.86, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-display font-medium"
                >
                  YOUR BUSINESS.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.92, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3"
                >
                  <span className="font-display font-medium text-[#E6E2DA]">BUILT TO</span>
                  <span className="font-serif text-[1.12em] font-light italic tracking-[-0.015em] lubb-gradient-antique-gold-text lubb-animate-gradient">
                    MOVE FORWARD.
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Supporting Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lubb-dark-copy mt-7 max-w-md text-[15px] leading-[1.72] text-[#E6E2DA]/82 md:text-base"
            >
              We bring strategy, creativity and technology together to help you build your
              business, connect what matters and create lasting growth.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <MagneticButton>
                <Link
                  href="/contact"
                  className="group inline-flex min-h-[46px] items-center gap-2.5 border border-[#A6824A]/75 bg-[#154230] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[#E6E2DA] transition-colors duration-200 hover:border-[#A6824A] hover:bg-[#1c563f] whitespace-nowrap"
                >
                  <span>LET’S BUILD TOGETHER</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <Link
                href="/services"
                className="group inline-flex min-h-[46px] items-center gap-2 border-b border-[#E6E2DA]/35 py-2 text-xs font-medium tracking-[0.14em] text-[#E6E2DA]/88 transition-colors duration-200 hover:border-[#A6824A] hover:text-[#A6824A] whitespace-nowrap"
              >
                <span>EXPLORE WHAT WE DO</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            {/* Quiet Philosophy Footnote (Desktop Editorial Poise) */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 hidden border-t border-[#A6824A]/18 pt-4 font-serif text-sm italic text-[#E6E2DA]/55 lg:block"
            >
              Lubb (لُبّ) — the core. Different capabilities connected around one clearer path forward.
            </motion.p>
          </div>

          {/* RIGHT SIDE: The Animated LUBB Business Ecosystem Illustration */}
          <div className="min-w-0">
            <LubbEcosystemIllustration />
          </div>
        </div>

        {/* Bottom Architectural Scroll Meridian */}
        <div className="flex items-center justify-between border-t border-[#A6824A]/18 pt-4 font-mono text-[10px] tracking-[0.18em] sm:text-[11px]">
          <span className="text-[#E6E2DA]/45">
            RIYADH · AMSTERDAM · INTERNATIONAL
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
