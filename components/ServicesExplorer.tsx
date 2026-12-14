'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { SERVICES, type ServiceItem } from '@/lib/site-data';

function getDisciplineMeta(theme: ServiceItem['theme']) {
  switch (theme) {
    case 'burgundy':
      return {
        label: 'CREATIVE ATELIER',
        expandedWash:
          'bg-[linear-gradient(125deg,rgba(93,30,33,0.42)_0%,rgba(16,17,17,0.96)_62%)]',
        hoverWash: 'hover:bg-[#5D1E21]/14',
        ctaClass:
          'border-[#E6E2DA]/40 bg-[#5D1E21] text-[#E6E2DA] hover:bg-[#72262a] hover:border-[#A6824A]',
        strokeA: '#E6E2DA',
        strokeB: '#A6824A',
      };
    case 'emerald-gold':
      return {
        label: 'INTELLIGENCE & GROWTH',
        expandedWash:
          'bg-[linear-gradient(125deg,rgba(21,66,48,0.46)_0%,rgba(16,17,17,0.96)_65%)]',
        hoverWash: 'hover:bg-[#154230]/18',
        ctaClass:
          'border-[#A6824A]/70 bg-[#154230] text-[#E6E2DA] hover:bg-[#1c563f] hover:border-[#A6824A]',
        strokeA: '#A6824A',
        strokeB: '#326044',
      };
    case 'charcoal-gold':
      return {
        label: 'SYSTEMS & STEWARDSHIP',
        expandedWash:
          'bg-[linear-gradient(125deg,rgba(166,130,74,0.16)_0%,rgba(16,17,17,0.98)_65%)]',
        hoverWash: 'hover:bg-[#A6824A]/8',
        ctaClass:
          'border-[#A6824A]/70 bg-[#154230] text-[#E6E2DA] hover:bg-[#1c563f] hover:border-[#A6824A]',
        strokeA: '#A6824A',
        strokeB: '#E6E2DA',
      };
    case 'emerald':
    default:
      return {
        label: 'ENGINEERING STUDIO',
        expandedWash:
          'bg-[linear-gradient(125deg,rgba(21,66,48,0.44)_0%,rgba(16,17,17,0.96)_65%)]',
        hoverWash: 'hover:bg-[#154230]/18',
        ctaClass:
          'border-[#A6824A]/65 bg-[#154230] text-[#E6E2DA] hover:bg-[#1c563f] hover:border-[#A6824A]',
        strokeA: '#326044',
        strokeB: '#A6824A',
      };
  }
}

function DisciplineBlueprintMark({
  theme,
  strokeA,
  strokeB,
}: {
  theme: ServiceItem['theme'];
  strokeA: string;
  strokeB: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 140"
      className="h-24 w-24 opacity-60 md:h-28 md:w-28"
      fill="none"
    >
      <circle
        cx="70"
        cy="70"
        r="58"
        stroke={strokeB}
        strokeWidth="0.75"
        strokeDasharray="3 5"
      />
      {theme === 'burgundy' ? (
        <>
          <rect
            x="30"
            y="30"
            width="80"
            height="80"
            stroke={strokeA}
            strokeWidth="0.85"
            transform="rotate(14 70 70)"
          />
          <circle cx="70" cy="70" r="26" stroke={strokeB} strokeWidth="0.85" />
        </>
      ) : theme === 'emerald-gold' ? (
        <>
          <polygon
            points="70,18 118,70 70,122 22,70"
            stroke={strokeA}
            strokeWidth="0.9"
          />
          <polygon
            points="70,40 98,70 70,100 42,70"
            stroke={strokeB}
            strokeWidth="0.9"
          />
          <circle cx="70" cy="70" r="3.5" fill={strokeA} />
        </>
      ) : (
        <>
          <rect x="26" y="26" width="88" height="88" stroke={strokeA} strokeWidth="0.85" />
          <line x1="26" y1="26" x2="114" y2="114" stroke={strokeB} strokeWidth="0.65" />
          <line x1="114" y1="26" x2="26" y2="114" stroke={strokeB} strokeWidth="0.65" />
          <rect x="48" y="48" width="44" height="44" stroke={strokeB} strokeWidth="0.85" />
        </>
      )}
    </svg>
  );
}

export default function ServicesExplorer() {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-index-heading"
      className="relative border-b border-[#A6824A]/18 bg-[#101111] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Editorial Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              03 / KINETIC CAPABILITIES INDEX
            </p>
            <h2
              id="services-index-heading"
              className="mt-4 text-[clamp(2.4rem,5vw,4.7rem)] leading-[1.01] tracking-[-0.025em] text-[#E6E2DA]"
            >
              <span className="font-display font-medium">
                Everything Your Business Needs to
              </span>{' '}
              <span className="font-serif font-light italic text-[#A6824A]">
                Move Forward.
              </span>
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-4 lg:pb-1">
            <p className="lubb-dark-copy text-sm leading-relaxed text-[#E6E2DA]/70">
              One integrated team. Seven disciplines. Select any practice below to inspect its capabilities, business impact, and dedicated blueprint.
            </p>
            <Link
              href="/services"
              className="lubb-roll-link text-sm font-medium text-[#E6E2DA]"
            >
              <span className="lubb-roll-link-primary">View Complete Directory</span>
              <span aria-hidden="true" className="lubb-roll-link-secondary">
                View Complete Directory
              </span>
            </Link>
          </div>
        </div>

        {/* Full-Width Unboxed Kinetic Architectural Index */}
        <div className="mt-16 border-t border-[#A6824A]/25">
          {SERVICES.map((service) => {
            const isOpen = expandedId === service.id;
            const anyOpen = expandedId !== null;
            const meta = getDisciplineMeta(service.theme);

            return (
              <div
                key={service.id}
                className={`border-b border-[#A6824A]/20 transition-all duration-500 ${
                  isOpen
                    ? meta.expandedWash
                    : anyOpen
                      ? `${meta.hoverWash} opacity-65 hover:opacity-100`
                      : meta.hoverWash
                }`}
              >
                {/* Interactive Architectural Row Trigger */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`discipline-sheet-${service.id}`}
                  data-cursor="inspect"
                  onClick={() => toggleService(service.id)}
                  className="group grid w-full grid-cols-12 items-center gap-4 px-2 py-7 text-left transition-colors md:px-6 md:py-9"
                >
                  {/* Column 1: Index + Practice Label */}
                  <div className="col-span-3 flex flex-col gap-1 sm:col-span-2 lg:col-span-2">
                    <span className="font-mono text-xs tabular-nums text-[#A6824A]">
                      {service.number} / 07
                    </span>
                    <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#E6E2DA]/45 lg:block">
                      {meta.label}
                    </span>
                  </div>

                  {/* Column 2: Oversized Syne Title + Italic Essence */}
                  <div className="col-span-7 sm:col-span-8 lg:col-span-8">
                    <span
                      className={`block font-display text-[clamp(1.4rem,3vw,2.75rem)] font-medium leading-[1.08] tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'translate-x-1 text-[#E6E2DA]'
                          : 'text-[#E6E2DA]/90 group-hover:translate-x-2 group-hover:text-[#E6E2DA]'
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="mt-1.5 block font-serif text-base italic text-[#E6E2DA]/62 md:text-lg">
                      {service.tagline}
                    </span>
                  </div>

                  {/* Column 3: Count & Precision Plus/Close Affordance */}
                  <div className="col-span-2 flex items-center justify-end gap-4">
                    <span className="hidden font-mono text-[11px] tabular-nums text-[#E6E2DA]/50 xl:inline">
                      0{service.deliverables.length} ITEMS
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#A6824A] bg-[#A6824A]/15 text-[#A6824A]'
                          : 'border-[#A6824A]/30 text-[#E6E2DA]/75 group-hover:border-[#A6824A] group-hover:text-[#A6824A]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Inline Unboxed Architectural Spec Sheet */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`discipline-sheet-${service.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-10 border-t border-[#E6E2DA]/12 px-2 pb-10 pt-8 md:px-6 md:pb-12 lg:grid-cols-12">
                        {/* Left Column: Business Benefit & Architectural Blueprint Mark */}
                        <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:border-r lg:border-[#A6824A]/18 lg:pr-10">
                          <div>
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6824A]">
                              BUSINESS BENEFIT &amp; THESIS
                            </p>
                            <p className="mt-4 font-serif text-2xl leading-[1.35] text-[#E6E2DA]">
                              {service.editorialDetail}
                            </p>

                            <div className="mt-6 space-y-2.5 border-t border-[#E6E2DA]/12 pt-5">
                              {service.outcomes.map((outcome, i) => (
                                <p
                                  key={outcome}
                                  className="flex gap-3 text-sm leading-relaxed text-[#E6E2DA]/78"
                                >
                                  <span className="font-mono text-[11px] tabular-nums text-[#A6824A]">
                                    0{i + 1}
                                  </span>
                                  <span>{outcome}</span>
                                </p>
                              ))}
                            </div>
                          </div>

                          <div className="hidden items-center justify-between pt-2 lg:flex">
                            <DisciplineBlueprintMark
                              theme={service.theme}
                              strokeA={meta.strokeA}
                              strokeB={meta.strokeB}
                            />
                            <span className="font-mono text-[10px] tracking-[0.18em] text-[#E6E2DA]/40">
                              SPECIFICATION {service.number}
                            </span>
                          </div>
                        </div>

                        {/* Right Column: Complete Capabilities Ledger + Direct Route */}
                        <div className="flex flex-col justify-between lg:col-span-7 lg:pl-4">
                          <div>
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6824A]">
                              CAPABILITIES INCLUDED
                            </p>
                            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 md:grid-cols-3">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="border-b border-[#E6E2DA]/12 pb-3 text-sm text-[#E6E2DA]/88"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E2DA]/12 pt-7">
                            <Link
                              href={`/services/${service.slug}`}
                              className={`inline-flex items-center gap-2.5 border px-6 py-3.5 text-xs font-medium tracking-[0.12em] transition-colors whitespace-nowrap ${meta.ctaClass}`}
                            >
                              <span>EXPLORE {service.shortTitle.toUpperCase()}</span>
                              <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                            </Link>

                            <Link
                              href={`/contact?service=${encodeURIComponent(service.title)}`}
                              className="lubb-roll-link py-1 text-sm font-medium text-[#E6E2DA]/80"
                            >
                              <span className="lubb-roll-link-primary">
                                Discuss this discipline
                              </span>
                              <span
                                aria-hidden="true"
                                className="lubb-roll-link-secondary"
                              >
                                Discuss this discipline
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
