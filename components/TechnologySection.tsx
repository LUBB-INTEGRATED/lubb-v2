'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TECHNOLOGY_CATEGORIES } from '@/lib/site-data';

export default function TechnologySection() {
  const [activeId, setActiveId] = useState(TECHNOLOGY_CATEGORIES[0].id);
  const current =
    TECHNOLOGY_CATEGORIES.find((cat) => cat.id === activeId) ||
    TECHNOLOGY_CATEGORIES[0];

  return (
    <section
      id="technology"
      aria-labelledby="technology-section-heading"
      className="relative border-b border-[#A6824A]/18 bg-[#0e100f] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              07 / ENGINEERING ECOSYSTEM
            </p>
            <h2
              id="technology-section-heading"
              className="mt-4 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-[#E6E2DA]"
            >
              <span className="font-display font-medium">Built With the</span>{' '}
              <span className="font-serif font-light italic text-[#A6824A]">
                Right Technology.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="lubb-dark-copy text-sm leading-relaxed text-[#E6E2DA]/70">
              Proven, maintainable architectures chosen for security, Core Web Vitals, and cross-border scalability across Saudi Arabia, Europe, and global cloud infrastructure.
            </p>
          </div>
        </div>

        {/* Unboxed Horizontal Architectural Category Bar */}
        <div
          role="tablist"
          aria-label="Technology Stack Domains"
          className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-[#A6824A]/22 py-4"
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
                className={`relative pb-1 font-mono text-[11px] tracking-[0.12em] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#A6824A]'
                    : 'text-[#E6E2DA]/55 hover:text-[#E6E2DA]'
                }`}
              >
                <span className="mr-1.5 text-[#A6824A]/60">0{idx + 1}</span>
                {category.label}
                {isActive && (
                  <motion.span
                    layoutId="tech-category-rule"
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-px bg-[#A6824A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Unboxed Architectural Technology Specification Ledger */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6824A]">
                  ACTIVE DOMAIN
                </p>
                <h3 className="mt-3 font-serif text-3xl italic text-[#E6E2DA] md:text-4xl">
                  {current.label}
                </h3>
                <p className="lubb-dark-copy mt-4 text-sm leading-relaxed text-[#E6E2DA]/72">
                  {current.summary}
                </p>
              </div>

              <div className="divide-y divide-[#A6824A]/18 border-y border-[#A6824A]/18 lg:col-span-8">
                {current.technologies.map((tech, idx) => (
                  <div
                    key={tech.name}
                    className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#A6824A] sm:col-span-2">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-lg font-medium text-[#E6E2DA] sm:col-span-4">
                      {tech.name}
                    </span>
                    <p className="text-sm text-[#E6E2DA]/70 sm:col-span-6">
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
