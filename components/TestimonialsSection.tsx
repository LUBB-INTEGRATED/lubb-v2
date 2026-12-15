'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '@/lib/site-data';
import { LUBB_EASE } from '@/lib/motion';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const active = CLIENT_TESTIMONIALS[index];

  const step = (delta: number) => {
    setIndex(
      (prev) =>
        (prev + delta + CLIENT_TESTIMONIALS.length) % CLIENT_TESTIMONIALS.length
    );
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-b border-[#2A282B] bg-[#111112] py-24 text-[#F4EFE8] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dark-ambient opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Rail */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B06C7A]">
                Client Perspectives
              </p>
              <h2
                id="testimonials-heading"
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F4EFE8]"
              >
                Partnerships built on{' '}
                <span className="font-serif font-normal italic text-[#B06C7A]">
                  measurable trust.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A9A29B]">
                Direct perspectives from leadership teams across Saudi Arabia and the Netherlands who partnered with LUBB from strategy to launch.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous client perspective"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2A282B] bg-[#19181A] text-[#F4EFE8] transition-colors duration-200 hover:border-[#713B46] hover:bg-[#713B46] hover:text-[#F4EFE8]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next client perspective"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2A282B] bg-[#19181A] text-[#F4EFE8] transition-colors duration-200 hover:border-[#713B46] hover:bg-[#713B46] hover:text-[#F4EFE8]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-3 font-mono text-xs tabular-nums text-[#B49A70]">
                0{index + 1} / 0{CLIENT_TESTIMONIALS.length}
              </span>
            </div>
          </div>

          {/* Right Quote Card */}
          <div className="lg:col-span-8">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#B49A70]/25 bg-[#19181A] p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: LUBB_EASE }}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-[#B06C7A]">{active.company}</span>
                    <span aria-hidden="true" className="text-[#B49A70]">
                      ·
                    </span>
                    <span className="text-[#A9A29B]">{active.region}</span>
                    <span aria-hidden="true" className="text-[#B49A70]">
                      ·
                    </span>
                    <span className="tabular-nums text-[#B49A70]">
                      {active.impactMetric}
                    </span>
                  </div>

                  <blockquote className="mt-6 font-serif text-[clamp(1.45rem,2.4vw,2.15rem)] font-normal italic leading-[1.38] text-[#F4EFE8]">
                    “{active.quote}”
                  </blockquote>

                  <div className="mt-9 flex flex-col gap-4 border-t border-[#2A282B] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-base font-medium text-[#F4EFE8]">
                        {active.author}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#A9A29B]">
                        {active.role} · {active.engagement}
                      </p>
                    </div>

                    <Link
                      href={`/work/${active.caseStudySlug}`}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F4EFE8] transition-colors hover:text-[#B06C7A] whitespace-nowrap"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B06C7A]" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
