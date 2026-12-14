'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '@/lib/site-data';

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
      className="relative border-b border-[#A6824A]/18 bg-[#101111] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Margin Rail */}
          <div className="flex flex-col justify-between lg:col-span-4 lg:border-r lg:border-[#A6824A]/18 lg:pr-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
                08 / PARTNER PERSPECTIVES
              </p>
              <h2
                id="testimonials-heading"
                className="mt-4 text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.05] tracking-[-0.02em] text-[#E6E2DA]"
              >
                <span className="font-display font-medium">Good Work Builds</span>{' '}
                <span className="font-serif font-light italic text-[#A6824A]">
                  Lasting Relationships.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#E6E2DA]/65">
                LUBB publishes strictly authentic, client-approved endorsements. These structured slots remain openly marked as placeholders until verified partner statements are approved for publication.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous partner perspective slot"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#A6824A]/35 text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next partner perspective slot"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#A6824A]/35 text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-3 font-mono text-xs tabular-nums text-[#A6824A]">
                0{index + 1} / 0{TESTIMONIAL_PLACEHOLDERS.length}
              </span>
            </div>
          </div>

          {/* Right Unboxed Editorial Quote Stage */}
          <div className="flex flex-col justify-between lg:col-span-8 lg:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#A6824A]">
                  <span>{active.slotLabel.toUpperCase()}</span>
                  <span aria-hidden="true" className="text-[#E6E2DA]/35">
                    ·
                  </span>
                  <span className="text-[#E6E2DA]/60">
                    {active.regionFocus.toUpperCase()}
                  </span>
                </div>

                <blockquote className="mt-7 font-serif text-[clamp(1.6rem,2.9vw,2.6rem)] font-light italic leading-[1.38] text-[#E6E2DA]">
                  “{active.placeholderStatement}”
                </blockquote>

                <div className="mt-10 flex flex-col gap-4 border-t border-[#A6824A]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-sm font-medium text-[#E6E2DA]/88">
                      Attribution Pending Client Publication Approval
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#E6E2DA]/52">
                      {active.sectorFocus}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#A6824A] transition-colors hover:text-[#E6E2DA] whitespace-nowrap"
                  >
                    <span>REQUEST PRIVATE REFERENCES</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
