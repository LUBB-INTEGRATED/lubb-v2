'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '@/lib/site-data';
import { LUBB_EASE } from '@/lib/motion';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const active = TESTIMONIAL_PLACEHOLDERS[index];

  const step = (delta: number) => {
    setIndex(
      (prev) =>
        (prev + delta + TESTIMONIAL_PLACEHOLDERS.length) %
        TESTIMONIAL_PLACEHOLDERS.length
    );
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-b border-[#2A2729] bg-[#0E0E10] py-24 text-[#F4EFE8] md:py-32"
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
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45B67]">
                Testimonials
              </p>
              <h2
                id="testimonials-heading"
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F4EFE8]"
              >
                Partnerships built on{' '}
                <span className="font-serif font-normal italic text-[#B45B67]">
                  measurable trust.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A9A29B]">
                LUBB publishes strictly verified, client-approved endorsements. Structured slots below remain transparently marked until public attribution is cleared.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous partner perspective"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2A2729] bg-[#171618] text-[#F4EFE8] transition-colors duration-200 hover:border-[#B45B67] hover:bg-[#6E222B] hover:text-[#F4EFE8]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next partner perspective"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2A2729] bg-[#171618] text-[#F4EFE8] transition-colors duration-200 hover:border-[#B45B67] hover:bg-[#6E222B] hover:text-[#F4EFE8]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-3 font-mono text-xs tabular-nums text-[#B45B67]">
                0{index + 1} / 0{TESTIMONIAL_PLACEHOLDERS.length}
              </span>
            </div>
          </div>

          {/* Right Quote Card */}
          <div className="lg:col-span-8">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#2A2729] bg-[#171618] p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: LUBB_EASE }}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-[#B45B67]">{active.slotLabel}</span>
                    <span aria-hidden="true" className="text-[#2A2729]">
                      ·
                    </span>
                    <span className="text-[#A9A29B]">{active.regionFocus}</span>
                  </div>

                  <blockquote className="mt-6 font-serif text-[clamp(1.55rem,2.6vw,2.35rem)] font-normal italic leading-[1.35] text-[#F4EFE8]">
                    “{active.placeholderStatement}”
                  </blockquote>

                  <div className="mt-9 flex flex-col gap-4 border-t border-[#2A2729] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-sm font-medium text-[#F4EFE8]">
                        Attribution Pending Client Approval
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#A9A29B]">
                        {active.sectorFocus}
                      </p>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F4EFE8] transition-colors hover:text-[#B45B67] whitespace-nowrap"
                    >
                      <span>Request Private References</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B45B67]" aria-hidden="true" />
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
