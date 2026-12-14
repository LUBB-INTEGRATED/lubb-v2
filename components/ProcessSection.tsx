'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STAGES } from '@/lib/site-data';

export default function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = PROCESS_STAGES[activeStage];

  return (
    <section
      id="process"
      aria-labelledby="process-section-heading"
      className="relative border-b border-[#A6824A]/18 bg-[#101111] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              06 / ARCHITECTURAL DELIVERY SEQUENCE
            </p>
            <h2
              id="process-section-heading"
              className="mt-4 text-[clamp(2.4rem,5vw,4.7rem)] leading-[1.01] tracking-[-0.025em] text-[#E6E2DA]"
            >
              <span className="font-display font-medium">From First Idea to</span>{' '}
              <span className="font-serif font-light italic text-[#A6824A]">
                What’s Next.
              </span>
            </h2>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <Link
              href="/process"
              className="lubb-roll-link py-1 text-sm font-medium text-[#E6E2DA]/85 whitespace-nowrap"
            >
              <span className="lubb-roll-link-primary">
                Full Delivery Methodology
              </span>
              <span aria-hidden="true" className="lubb-roll-link-secondary">
                Full Delivery Methodology
              </span>
            </Link>
          </div>
        </div>

        {/* Connected Horizontal Architectural Timeline Rail */}
        <div className="mt-16">
          {/* Animated Precision Progress Rule */}
          <div
            aria-hidden="true"
            className="relative mb-6 h-px w-full bg-[#A6824A]/20"
          >
            <motion.div
              className="absolute left-0 top-0 h-[1.5px] bg-[#A6824A]"
              animate={{
                width: `${((activeStage + 1) / PROCESS_STAGES.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 6 Clean Unboxed Architectural Stage Selectors */}
          <div
            role="tablist"
            aria-label="Six Stages of the LUBB Delivery Process"
            className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const selected = idx === activeStage;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStage(idx)}
                  className={`group border-t pt-4 text-left transition-colors duration-200 ${
                    selected
                      ? 'border-[#A6824A] text-[#E6E2DA]'
                      : 'border-[#E6E2DA]/12 text-[#E6E2DA]/52 hover:border-[#A6824A]/55 hover:text-[#E6E2DA]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[11px] tabular-nums ${
                      selected ? 'text-[#A6824A]' : 'text-[#E6E2DA]/40'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span className="mt-2.5 block font-display text-lg font-medium tracking-tight md:text-xl">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Unboxed Architectural Stage Specification Spread */}
          <div className="mt-12 border-t border-[#A6824A]/22 pt-10 md:pt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-[#A6824A]">
                    PHASE {current.number} / 06
                  </span>
                  <h3 className="mt-3 font-serif text-4xl font-light italic text-[#E6E2DA] md:text-5xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-[#E6E2DA]/88">
                    {current.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-[#A6824A]/18 lg:pl-12">
                  <p className="lubb-dark-copy text-base leading-[1.8] text-[#E6E2DA]/76">
                    {current.detail}
                  </p>

                  <div className="mt-9 border-t border-[#A6824A]/18 pt-6">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6824A]">
                      STAGE OUTPUTS
                    </p>
                    <div className="mt-4 grid gap-6 sm:grid-cols-3">
                      {current.keyOutputs.map((output, i) => (
                        <div key={output} className="space-y-1.5">
                          <span className="block font-mono text-[11px] tabular-nums text-[#A6824A]/75">
                            0{i + 1}
                          </span>
                          <span className="block text-sm text-[#E6E2DA]/88">
                            {output}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#A6824A]/15 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage((prev) => (prev + 1) % PROCESS_STAGES.length)
                      }
                      className="font-mono text-[11px] tracking-[0.16em] text-[#A6824A] transition-colors hover:text-[#E6E2DA]"
                    >
                      NEXT STAGE → 0{((activeStage + 1) % PROCESS_STAGES.length) + 1}
                    </button>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6E2DA]/75 hover:text-[#A6824A]"
                    >
                      <span>Begin Stage 01 Discovery</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
