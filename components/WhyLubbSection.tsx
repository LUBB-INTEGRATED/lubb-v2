'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers, Cpu, ShieldCheck, Globe2 } from 'lucide-react';
import { LUBB_EASE, LUBB_VIEWPORT } from '@/lib/motion';

const DIFFERENTIATORS = [
  {
    number: '01',
    icon: Layers,
    title: 'Four Disciplines, One Team',
    description:
      'Strategy, creative, technology, and growth operate inside one unified studio—eliminating handoff friction and fragmented vendors.',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'Engineering-Grade Execution',
    description:
      'Every interface is backed by maintainable software architecture, clean APIs, and applied AI built for long-term performance.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Commercial Accountability',
    description:
      'Design decisions tie directly to conversion, operational efficiency, and measurable market positioning rather than decoration.',
  },
  {
    number: '04',
    icon: Globe2,
    title: 'Cross-Border Fluency',
    description:
      'Rooted in Riyadh and Amsterdam with bilingual Arabic–English readiness, regional nuance, and international delivery standards.',
  },
] as const;

export default function WhyLubbSection() {
  return (
    <section
      id="why-lubb"
      aria-labelledby="why-lubb-heading"
      className="relative border-b border-[#303533] bg-[#101112] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Positioning Statement */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Why LUBB
            </p>
            <h2
              id="why-lubb-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.2vw,3.7rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F2F0E9]"
            >
              One partner. Built for lasting advantage.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#A3A5A0]">
              Conventional agencies stop at deliverables. LUBB connects brand clarity, technical execution, and commercial growth into a coherent system.
            </p>

            <div className="mt-8 border-t border-[#303533] pt-6">
              <Link href="/about" className="group lubb-btn-secondary">
                <span>About the Studio</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#1FB29A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right 2x2 High-Signal Differentiator Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={LUBB_VIEWPORT}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: LUBB_EASE,
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-[#303533] bg-[#1D2020] p-6 transition-colors duration-200 hover:border-[#1FB29A]/45 md:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#303533] bg-[#252928] text-[#1FB29A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#A3A5A0]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-[#F2F0E9]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3A5A0]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
