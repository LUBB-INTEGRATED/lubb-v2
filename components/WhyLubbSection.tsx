'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { WHY_LUBB_PILLARS } from '@/lib/site-data';

export default function WhyLubbSection() {
  return (
    <section
      id="why-lubb"
      data-surface="cream"
      aria-labelledby="why-lubb-heading"
      className="relative border-b border-[#101111]/15 bg-[#E6E2DA] py-28 text-[#101111] md:py-36 lg:py-44"
    >
      {/* Subtle Travertine Dither Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-light opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Monograph Thesis */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#5D1E21]">
              05 / EDITORIAL INTERMISSION · WHY LUBB
            </p>

            <h2
              id="why-lubb-heading"
              className="mt-5 text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[1.01] tracking-[-0.025em] text-[#101111]"
            >
              <span className="block font-display font-medium">One Partner.</span>
              <span className="block font-serif font-normal italic text-[#5D1E21]">
                A Complete Digital Ecosystem.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-[1.75] text-[#101111]/76">
              Strategy, design, custom software, applied AI, and resilient infrastructure reach their highest expression when authored together by a single accountable studio.
            </p>

            <div className="mt-10 border-t border-[#101111]/16 pt-6">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#101111]/55">
                PARTNERSHIP PRINCIPLE
              </p>
              <p className="mt-2 font-serif text-xl italic text-[#101111]">
                “We build enduring digital architecture—never disposable agency deliverables.”
              </p>

              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2.5 border-b border-[#5D1E21] pb-2 text-sm font-semibold text-[#101111] transition-colors hover:text-[#5D1E21]"
              >
                <span>Read Our Studio Approach</span>
                <ArrowUpRight className="h-4 w-4 text-[#5D1E21]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Unboxed Eight-Chapter Monograph Ledger */}
          <div className="border-t border-[#101111]/18 lg:col-span-7">
            {WHY_LUBB_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.04, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid gap-4 border-b border-[#101111]/16 py-8 sm:grid-cols-12 sm:items-baseline md:py-10"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-xs tabular-nums text-[#A6824A]">
                    {pillar.number}
                  </span>
                </div>

                <div className="sm:col-span-4">
                  <h3 className="font-display text-xl font-medium tracking-tight text-[#101111] md:text-2xl">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-sm leading-[1.75] text-[#101111]/74 sm:col-span-6">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
