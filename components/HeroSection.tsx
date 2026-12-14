'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import LivingMonolithScene, { type MonolithMode } from './LivingMonolithScene';
import MagneticButton from './MagneticButton';

const SCULPTURE_MODES: { id: MonolithMode; index: string; label: string }[] = [
  { id: 'monolith', index: '01', label: 'Monolith' },
  { id: 'exploded', index: '02', label: 'Essence' },
  { id: 'astrolabe', index: '03', label: 'Astrolabe' },
];

export default function HeroSection() {
  const [sculptureMode, setSculptureMode] = useState<MonolithMode>('monolith');

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#101111] pt-20">
      {/* Real-Time Physically-Lit 3D Architectural Sculpture */}
      <LivingMonolithScene mode={sculptureMode} />

      {/* Measured Bottom-Left Scrim preserving full sculpture clarity while ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(16,17,17,0.84)_0%,rgba(16,17,17,0.42)_44%,rgba(16,17,17,0)_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101111] via-[#101111]/72 to-transparent"
      />

      {/* Quiet Architectural Top Perimeter Meridian */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-5 md:px-12">
        <div className="flex items-center justify-between border-t border-[#A6824A]/20 pt-4 font-mono text-[11px] tracking-[0.18em]">
          <span className="text-[#A6824A]">
            INDEPENDENT DIGITAL INNOVATION AGENCY
          </span>
          <span className="hidden text-[#E6E2DA]/52 sm:inline">
            RIYADH · AMSTERDAM · INTERNATIONAL
          </span>
        </div>
      </div>

      {/* Main Monumental Gallery Composition — Generous Negative Space */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-8 pt-40 md:px-12 md:pb-12 lg:pt-28">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(3.35rem,8.4vw,8.2rem)] leading-[0.91] tracking-[-0.035em] text-[#E6E2DA]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="block font-display font-medium"
              >
                We Build
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block font-serif font-light italic lubb-gradient-signature-text lubb-animate-gradient"
              >
                What’s Next.
              </motion.span>
            </span>
          </h1>

          {/* Disciplined Single Editorial Line + Focused Action */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:gap-12"
          >
            <p className="lubb-dark-copy max-w-md text-base leading-[1.68] text-[#E6E2DA]/80 md:text-[1.0625rem]">
              Brand architecture, custom engineering, and applied AI—unified in one studio.
            </p>

            <div className="flex items-center gap-6 shrink-0">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border border-[#A6824A]/75 bg-[#154230] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[#E6E2DA] transition-colors duration-200 hover:border-[#A6824A] hover:bg-[#1d5840] whitespace-nowrap"
                >
                  <span>START A PROJECT</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Perimeter Rail: Sculpture Inspection Controls + Scroll Meridian */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#A6824A]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Quiet Sculpture State Switcher (zero viewport occlusion) */}
          <div
            role="group"
            aria-label="Inspect Living Monolith Architectural State"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#E6E2DA]/45">
              MONOLITH STATE
            </span>
            {SCULPTURE_MODES.map((item) => {
              const active = sculptureMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSculptureMode(item.id)}
                  aria-pressed={active}
                  className={`relative pb-0.5 font-mono text-[11px] tracking-[0.14em] transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#A6824A]'
                      : 'text-[#E6E2DA]/52 hover:text-[#E6E2DA]'
                  }`}
                >
                  <span className="mr-1.5 opacity-70">{item.index}</span>
                  <span>{item.label.toUpperCase()}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#A6824A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <a
            href="#editorial-manifesto"
            className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-[#E6E2DA]/68 transition-colors hover:text-[#A6824A] whitespace-nowrap"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
