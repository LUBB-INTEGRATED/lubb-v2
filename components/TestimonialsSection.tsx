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
      className="relative border-b border-[#303533] bg-[#17191A] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Rail */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
                Testimonials
              </p>
              <h2
                id="testimonials-heading"
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F2F0E9]"
              >
                Partnerships built on measurable trust.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A3A5A0]">
                LUBB publishes strictly verified, client-approved endorsements. Structured slots below remain transparently marked until public attribution is cleared.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous partner perspective"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#303533] bg-[#1D2020] text-[#F2F0E9] transition-colors duration-200 hover:border-[#1FB29A] hover:bg-[#1FB29A] hover:text-[#101112]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next partner perspective"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#303533] bg-[#1D2020] text-[#F2F0E9] transition-colors duration-200 hover:border-[#1FB29A] hover:bg-[#1FB29A] hover:text-[#101112]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-3 font-mono text-xs tabular-nums text-[#1FB29A]">
                0{index + 1} / 0{TESTIMONIAL_PLACEHOLDERS.length}
              </span>
            </div>
          </div>

          {/* Right Quote Card */}
          <div className="lg:col-span-8">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#303533] bg-[#1D2020] p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: LUBB_EASE }}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-[#1FB29A]">{active.slotLabel}</span>
                    <span aria-hidden="true" className="text-[#303533]">
                      ·
                    </span>
                    <span className="text-[#A3A5A0]">{active.regionFocus}</span>
                  </div>

                  <blockquote className="mt-6 font-display text-[clamp(1.35rem,2.4vw,2.15rem)] font-normal leading-[1.35] tracking-[-0.015em] text-[#F2F0E9]">
                    “{active.placeholderStatement}”
                  </blockquote>

                  <div className="mt-9 flex flex-col gap-4 border-t border-[#303533] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-sm font-medium text-[#F2F0E9]">
                        Attribution Pending Client Approval
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#A3A5A0]">
                        {active.sectorFocus}
                      </p>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#1FB29A] transition-colors hover:text-[#25C7AC] whitespace-nowrap"
                    >
                      <span>Request Private References</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
