'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROCESS_STAGES } from '@/lib/site-data';
import { LUBB_EASE } from '@/lib/motion';

export default function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = PROCESS_STAGES[activeStage];

  return (
    <section
      id="approach"
      aria-labelledby="approach-section-heading"
      className="relative overflow-hidden border-b border-[#2A282B] bg-[#111112] py-24 text-[#F4EFE8] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dark-ambient opacity-75"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B06C7A]">
              Our Approach
            </p>
            <h2
              id="approach-section-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F4EFE8]"
            >
              Structured clarity from first brief to{' '}
              <span className="font-serif font-normal italic text-[#B06C7A]">
                scale.
              </span>
            </h2>
          </div>

          <Link
            href="/process"
            className="group inline-flex items-center gap-2 border-b border-[#F4EFE8]/25 pb-1 text-sm font-medium text-[#F4EFE8] transition-colors hover:border-[#B06C7A] hover:text-[#B06C7A] whitespace-nowrap"
          >
            <span>Explore full methodology</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#B06C7A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Connected Progress Bar */}
        <div className="mt-14">
          <div
            aria-hidden="true"
            className="relative mb-6 h-px w-full bg-[#2A282B]"
          >
            <motion.div
              className="absolute left-0 top-0 h-[2px] bg-[#713B46]"
              animate={{
                width: `${((activeStage + 1) / PROCESS_STAGES.length) * 100}%`,
              }}
              transition={{ duration: 0.4, ease: LUBB_EASE }}
            />
          </div>

          {/* 6 Stage Selectors */}
          <div
            role="tablist"
            aria-label="Six stages of the LUBB approach"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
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
                  className={`group rounded-xl border p-4 text-left transition-colors duration-200 ${
                    selected
                      ? 'border-[#B49A70]/55 bg-[#222023] text-[#F4EFE8]'
                      : 'border-[#2A282B] bg-[#19181A] text-[#A9A29B] hover:border-[#2A282B] hover:bg-[#222023]/70 hover:text-[#F4EFE8]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[11px] tabular-nums ${
                      selected ? 'text-[#B49A70]' : 'text-[#A9A29B]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span className="mt-2 block font-display text-base font-medium tracking-tight">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Specification Card */}
          <div className="mt-6 rounded-2xl border border-[#2A282B] bg-[#19181A] p-6 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: LUBB_EASE }}
                className="grid gap-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs uppercase tabular-nums tracking-[0.16em] text-[#B49A70]">
                    Phase {current.number} / 06
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#F4EFE8] md:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-[#F4EFE8]/88">
                    {current.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-[#2A282B] lg:pl-10">
                  <p className="text-sm leading-relaxed text-[#A9A29B] md:text-base">
                    {current.detail}
                  </p>

                  <div className="mt-8 border-t border-[#2A282B] pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9A29B]">
                      Core Outputs
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      {current.keyOutputs.map((output, i) => (
                        <div
                          key={output}
                          className="rounded-xl border border-[#2A282B] bg-[#161517] p-3.5"
                        >
                          <span className="block font-mono text-[11px] tabular-nums text-[#B49A70]">
                            0{i + 1}
                          </span>
                          <span className="mt-1.5 block text-sm text-[#F4EFE8]/90">
                            {output}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A282B] pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage((prev) => (prev + 1) % PROCESS_STAGES.length)
                      }
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#B06C7A] transition-colors hover:text-[#F4EFE8]"
                    >
                      <span>
                        Next Phase 0{((activeStage + 1) % PROCESS_STAGES.length) + 1}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4EFE8] transition-colors hover:text-[#B06C7A]"
                    >
                      <span>Start Discovery</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B06C7A]" aria-hidden="true" />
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
