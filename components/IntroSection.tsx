'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { LUBB_EASE, LUBB_VIEWPORT } from '@/lib/motion';

const FOUR_PILLARS = [
  {
    number: '01',
    title: 'Strategy',
    line: 'Clear commercial positioning, product direction, and digital roadmaps.',
  },
  {
    number: '02',
    title: 'Creative',
    line: 'Distinctive brand identities, art direction, and effortless UI/UX.',
  },
  {
    number: '03',
    title: 'Technology',
    line: 'Bespoke websites, custom software, SaaS platforms, and applied AI.',
  },
  {
    number: '04',
    title: 'Growth',
    line: 'Technical SEO, performance acquisition, automation, and analytics.',
  },
];

export default function IntroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="relative overflow-hidden border-b border-[#141211]/12 bg-[#EFEAE1] py-24 text-[#141211] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-cream-ambient"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUBB_VIEWPORT}
            transition={{ duration: 0.6, ease: LUBB_EASE }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-xs tabular-nums text-[#6E222B]">
              01. Introduction
            </p>
            <h2
              id="intro-heading"
              className="mt-4 font-display text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#141211]"
            >
              More than a digital agency. One integrated{' '}
              <span className="font-serif font-normal italic text-[#6E222B]">
                partner
              </span>{' '}
              from first idea to measurable scale.
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUBB_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: LUBB_EASE }}
            className="space-y-5 lg:col-span-4 lg:border-l lg:border-[#141211]/12 lg:pl-8"
          >
            <p className="text-sm leading-relaxed text-[#5C554E]">
              Disconnected agencies fragment momentum. LUBB aligns strategic clarity, creative craft, software engineering, and growth under a single roof.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141211] transition-colors hover:text-[#6E222B]"
            >
              <span>About LUBB</span>
              <ArrowUpRight className="h-4 w-4 text-[#6E222B]" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* 4 Connected Disciplines Strip */}
        <div className="mt-16 grid gap-6 border-t border-[#141211]/12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUBB_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: LUBB_EASE }}
              className="space-y-2.5"
            >
              <span className="font-mono text-xs tabular-nums text-[#6E222B]">
                {pillar.number}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#141211]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#5C554E]">
                {pillar.line}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
