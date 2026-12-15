'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TECHNOLOGY_CATEGORIES } from '@/lib/site-data';
import { LUBB_EASE } from '@/lib/motion';

export default function TechnologySection() {
  const [activeId, setActiveId] = useState(TECHNOLOGY_CATEGORIES[0].id);
  const current =
    TECHNOLOGY_CATEGORIES.find((cat) => cat.id === activeId) ||
    TECHNOLOGY_CATEGORIES[0];

  return (
    <section
      id="technology"
      aria-labelledby="technology-section-heading"
      className="relative border-b border-[#303533] bg-[#101112] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Engineering Ecosystem
            </p>
            <h2
              id="technology-section-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F2F0E9]"
            >
              Built with modern, maintainable technology.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#A3A5A0]">
              Proven architectures chosen for security, speed, and cross-border scalability across Saudi Arabia, Europe, and global cloud infrastructure.
            </p>
          </div>
        </div>

        {/* Horizontal Domain Tabs */}
        <div
          role="tablist"
          aria-label="Technology stack domains"
          className="mt-12 flex flex-wrap items-center gap-2 border-y border-[#303533] py-4"
        >
          {TECHNOLOGY_CATEGORIES.map((category, idx) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`rounded-lg px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#252928] text-[#F2F0E9] ring-1 ring-[#1FB29A]/60'
                    : 'text-[#A3A5A0] hover:bg-[#1D2020] hover:text-[#F2F0E9]'
                }`}
              >
                <span className="mr-1.5 text-[#1FB29A]">0{idx + 1}</span>
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Technology Card */}
        <div className="mt-8 rounded-2xl border border-[#303533] bg-[#1D2020] p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: LUBB_EASE }}
              className="grid gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1FB29A]">
                  Active Domain
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#F2F0E9] md:text-3xl">
                  {current.label}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A3A5A0]">
                  {current.summary}
                </p>
              </div>

              <div className="divide-y divide-[#303533] border-y border-[#303533] lg:col-span-8">
                {current.technologies.map((tech, idx) => (
                  <div
                    key={tech.name}
                    className="grid gap-3 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#1FB29A] sm:col-span-2">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-base font-medium text-[#F2F0E9] sm:col-span-4">
                      {tech.name}
                    </span>
                    <p className="text-sm text-[#A3A5A0] sm:col-span-6">
                      {tech.role}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
