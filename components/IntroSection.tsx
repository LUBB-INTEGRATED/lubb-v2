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
      className="border-b border-[#303533] bg-[#101112] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUBB_VIEWPORT}
            transition={{ duration: 0.6, ease: LUBB_EASE }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-xs tabular-nums text-[#1FB29A]">
              01. Introduction
            </p>
            <h2
              id="intro-heading"
              className="mt-4 font-display text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F2F0E9]"
            >
              More than a digital agency. One integrated partner from first idea to measurable scale.
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUBB_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: LUBB_EASE }}
            className="space-y-5 lg:col-span-4"
          >
            <p className="lubb-copy text-sm leading-relaxed text-[#A3A5A0]">
              Disconnected agencies fragment momentum. LUBB aligns strategic clarity, creative craft, software engineering, and growth under a single roof.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F0E9] transition-colors hover:text-[#1FB29A]"
            >
              <span>About LUBB</span>
              <ArrowUpRight className="h-4 w-4 text-[#1FB29A]" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* 4 Connected Disciplines Strip */}
        <div className="mt-16 grid gap-6 border-t border-[#303533] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUBB_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: LUBB_EASE }}
              className="space-y-2.5"
            >
              <span className="font-mono text-xs tabular-nums text-[#1FB29A]">
                {pillar.number}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#F2F0E9]">
                {pillar.title}
              </h3>
              <p className="lubb-copy text-sm leading-relaxed text-[#A3A5A0]">
                {pillar.line}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
