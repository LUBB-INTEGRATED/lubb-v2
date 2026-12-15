'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function FinalCTASection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-y border-[#303533] bg-[#17191A] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Start a Partnership
            </p>
            <h2
              id="final-cta-heading"
              className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] font-medium leading-[1.01] tracking-[-0.03em] text-[#F2F0E9]"
            >
              Ready to build something built to last?
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-4 lg:pb-1">
            <p className="text-base leading-relaxed text-[#A3A5A0]">
              Connect strategy, creative, technology, and growth with a single accountable team.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link href="/contact" className="group lubb-btn-primary">
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <Link href="/services" className="lubb-btn-secondary">
                <span>Capabilities</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
