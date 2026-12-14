'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function FinalCTASection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-b border-[#A6824A]/25 lubb-gradient-dark-emerald py-28 md:py-40"
    >
      {/* Signature LUBB Gradient Precision Hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] lubb-gradient-signature"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-78"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#A6824A]">
              10 / COMMISSION A PARTNERSHIP
            </p>

            <h2
              id="final-cta-heading"
              className="mt-5 text-[clamp(2.85rem,6.8vw,6.4rem)] leading-[0.96] tracking-[-0.03em] text-[#E6E2DA]"
            >
              <span className="block font-display font-medium">
                Have Something Great
              </span>
              <span className="block font-serif font-light italic lubb-gradient-antique-gold-text">
                in Mind?
              </span>
            </h2>
          </div>

          <div className="space-y-7 lg:col-span-4 lg:pb-2">
            <p className="text-lg leading-relaxed text-[#E6E2DA]/84">
              Let’s turn your next big idea into something real.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border border-[#A6824A] bg-[#154230] px-8 py-4 text-xs font-medium tracking-[0.14em] text-[#E6E2DA] transition-colors hover:bg-[#1e5a42] whitespace-nowrap"
                >
                  <span>LET’S TALK</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <Link
                href="/services"
                className="lubb-roll-link py-2 text-sm font-medium text-[#E6E2DA]/88 whitespace-nowrap"
              >
                <span className="lubb-roll-link-primary">
                  Explore Our Services
                </span>
                <span aria-hidden="true" className="lubb-roll-link-secondary">
                  Explore Our Services
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
