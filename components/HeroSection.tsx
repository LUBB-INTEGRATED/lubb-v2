'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { LUBB_EASE } from '@/lib/motion';

const PILLARS = [
  {
    id: 'strategy',
    num: '01',
    label: 'Strategy',
    headline: 'Market clarity & product roadmap',
    caption: 'Positioning, transformation architecture, and measurable milestones.',
    href: '/services',
  },
  {
    id: 'creative',
    num: '02',
    label: 'Creative',
    headline: 'Distinctive brand & digital experience',
    caption: 'Identity systems, art direction, and conversion-focused UI/UX.',
    href: '/services/design-and-branding',
  },
  {
    id: 'technology',
    num: '03',
    label: 'Technology',
    headline: 'Custom software & applied AI',
    caption: 'Web platforms, mobile products, API ecosystems, and intelligent automation.',
    href: '/services/custom-software-and-web-applications',
  },
  {
    id: 'growth',
    num: '04',
    label: 'Growth',
    headline: 'Sustained demand & analytics',
    caption: 'Technical SEO, performance campaigns, conversion optimization, and attribution.',
    href: '/services/digital-marketing-and-seo',
  },
] as const;

type PillarId = (typeof PILLARS)[number]['id'];

function HeroFocalVisual({
  activeId,
  onSelect,
  onPauseChange,
}: {
  activeId: PillarId;
  onSelect: (id: PillarId) => void;
  onPauseChange: (paused: boolean) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const activePillar = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <div
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
      className="overflow-hidden rounded-2xl border border-[#B49A70]/22 bg-[#19181A]"
    >
      {/* Interactive Pillar Switcher */}
      <div
        role="tablist"
        aria-label="Preview LUBB integrated capabilities"
        className="grid grid-cols-4 border-b border-[#2A282B] bg-[#161517]"
      >
        {PILLARS.map((pillar) => {
          const isActive = pillar.id === activeId;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(pillar.id)}
              className={`relative flex min-h-[48px] items-center justify-center gap-1.5 px-2 py-3 text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-[#F4EFE8]'
                  : 'text-[#A9A29B] hover:text-[#F4EFE8]'
              }`}
            >
              <span className="hidden font-mono text-[10px] tabular-nums text-[#B49A70] sm:inline">
                {pillar.num}
              </span>
              <span>{pillar.label}</span>
              {isActive && (
                <motion.span
                  layoutId="hero-pillar-indicator"
                  transition={{ duration: 0.3, ease: LUBB_EASE }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#713B46]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Unified Visual Viewport */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#111112] p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-grid-subtle opacity-60"
        />

        <AnimatePresence mode="wait">
          {activeId === 'strategy' && (
            <motion.div
              key="hero-strategy"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: LUBB_EASE }}
              className="relative z-10 flex h-full flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-[#2A282B] pb-3">
                <span className="text-xs font-medium text-[#F4EFE8]">
                  Mavera Hospitality · Growth Roadmap
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[#B06C7A]">
                  Riyadh · Q1–Q4
                </span>
              </div>

              {/* Connected Strategic Phase Diagram */}
              <div className="my-auto grid grid-cols-3 gap-3 py-4">
                {[
                  { phase: '01', name: 'Venue Market Audit', progress: 100 },
                  { phase: '02', name: 'Booking Platform', progress: 84 },
                  { phase: '03', name: 'Multi-Hall Scale', progress: 62 },
                ].map((stage, idx) => (
                  <motion.div
                    key={stage.phase}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.4, ease: LUBB_EASE }}
                    className="rounded-xl border border-[#2A282B] bg-[#19181A] p-3.5"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-[#A9A29B]">
                      Phase {stage.phase}
                    </span>
                    <p className="mt-1.5 text-xs font-semibold text-[#F4EFE8]">
                      {stage.name}
                    </p>
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#242124]">
                      <motion.div
                        initial={prefersReducedMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: stage.progress / 100 }}
                        transition={{ delay: 0.15 + idx * 0.1, duration: 0.6, ease: LUBB_EASE }}
                        style={{ transformOrigin: 'left' }}
                        className={`h-full w-full ${
                          idx === 0 ? 'bg-[#B06C7A]' : 'bg-[#713B46]'
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Strategic Alignment Strip */}
              <div className="grid grid-cols-3 gap-3 border-t border-[#2A282B] pt-3.5">
                <div>
                  <span className="block text-[11px] text-[#A9A29B]">Bookings</span>
                  <span className="mt-0.5 block font-mono text-xs font-medium tabular-nums text-[#F4EFE8]">
                    1,428 Managed
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#A9A29B]">Monthly Volume</span>
                  <span className="mt-0.5 block font-mono text-xs font-medium tabular-nums text-[#F4EFE8]">
                    SAR 487,200
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-[#A9A29B]">Occupancy</span>
                  <span className="mt-0.5 block font-mono text-xs font-medium tabular-nums text-[#B06C7A]">
                    76% Active
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeId === 'creative' && (
            <motion.div
              key="hero-creative"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: LUBB_EASE }}
              className="relative z-10 grid h-full grid-cols-12 gap-3"
            >
              {/* Brand Photography Showcase */}
              <div className="relative col-span-7 overflow-hidden rounded-xl border border-[#2A282B] bg-[#19181A]">
                <ResilientImage
                  src="/images/work_nukhbat_branding_1797339734370.jpg"
                  alt="Nukhbat Heritage Holdings deep burgundy embossed brand dossier and cream stationery"
                  priority
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  fallbackTitle="Nukhbat Identity"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111112]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <span className="text-xs font-medium text-[#F4EFE8]">
                    Nukhbat · Brand System
                  </span>
                  <span className="font-mono text-[10px] text-[#B06C7A]">
                    Identity &amp; Flagship
                  </span>
                </div>
              </div>

              {/* Typography & Swatch Spec Column */}
              <div className="col-span-5 flex flex-col justify-between gap-3">
                <div className="flex-1 rounded-xl border border-[#2A282B] bg-[#19181A] p-3.5">
                  <span className="font-mono text-[10px] text-[#A9A29B]">
                    Type System
                  </span>
                  <p className="mt-2 font-serif text-4xl italic text-[#F4EFE8]">
                    Aa
                  </p>
                  <p className="mt-1 text-[11px] text-[#A9A29B]">
                    Display · Serif · Sans
                  </p>
                </div>

                <div className="rounded-xl border border-[#2A282B] bg-[#19181A] p-3.5">
                  <span className="font-mono text-[10px] text-[#A9A29B]">
                    Identity Palette
                  </span>
                  <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                    <span className="h-5 rounded bg-[#713B46]" />
                    <span className="h-5 rounded bg-[#14231E]" />
                    <span className="h-5 rounded bg-[#F2EEE5]" />
                    <span className="h-5 rounded bg-[#B49A70]" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeId === 'technology' && (
            <motion.div
              key="hero-technology"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: LUBB_EASE }}
              className="relative z-10 flex h-full flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between rounded-xl border border-[#2A282B] bg-[#19181A] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[#F4EFE8]">
                  Mavera · Operations Platform
                </span>
                <span className="font-mono text-[10px] text-[#B06C7A]">
                  Riyadh Live
                </span>
              </div>

              <div className="grid flex-1 grid-cols-12 gap-3">
                <div className="col-span-7 flex flex-col justify-between rounded-xl border border-[#2A282B] bg-[#19181A] p-4">
                  <div>
                    <span className="font-mono text-[10px] text-[#A9A29B]">
                      Active Hall Modules
                    </span>
                    <div className="mt-3 space-y-2">
                      {[
                        { label: 'Main Hall Booking', state: 'Confirmed' },
                        { label: 'Garden Hall Calendar', state: 'Synced' },
                        { label: 'AI Concierge Triage', state: 'Active' },
                      ].map((row, idx) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between rounded-lg bg-[#222023] px-3 py-2 text-xs"
                        >
                          <span className="text-[#F4EFE8]">{row.label}</span>
                          <span
                            className={`font-mono text-[10px] ${
                              idx === 0 ? 'text-[#1FB29A]' : 'text-[#A9A29B]'
                            }`}
                          >
                            {row.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between overflow-hidden rounded-xl border border-[#2A282B] bg-[#19181A] p-3">
                  <span className="font-mono text-[10px] text-[#A9A29B]">
                    Venue Booking App
                  </span>
                  <div className="relative my-2 flex-1 overflow-hidden rounded-lg border border-[#2A282B] bg-[#111112]">
                    <ResilientImage
                      src="/images/work_mavera_hospitality_1797339736308.jpg"
                      alt="Mavera private hospitality hall reception lobby"
                      sizes="(max-width: 1024px) 40vw, 18vw"
                      fallbackTitle="Mavera Venue"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111112]/75 via-transparent to-transparent" />
                  </div>
                  <span className="font-mono text-[10px] tabular-nums text-[#F4EFE8]">
                    SAR 487.2K · 76% Occ.
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeId === 'growth' && (
            <motion.div
              key="hero-growth"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: LUBB_EASE }}
              className="relative z-10 flex h-full flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs font-medium text-[#F4EFE8]">
                    RabwaTech · Pipeline Growth
                  </span>
                  <span className="block text-[11px] text-[#A9A29B]">
                    142,390 Sessions · 3.4% Demo Conversion
                  </span>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#1FB29A]">
                  +142% Organic Pipeline
                </span>
              </div>

              <svg
                viewBox="0 0 420 130"
                className="my-2 h-[120px] w-full overflow-visible"
                role="img"
                aria-label="RabwaTech organic pipeline growth trajectory"
              >
                {[30, 70, 110].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="420"
                    y2={y}
                    stroke="#2A282B"
                    strokeWidth="1"
                  />
                ))}
                <motion.path
                  d="M 0 108 C 70 102, 110 82, 175 74 C 245 66, 290 42, 345 28 C 375 21, 398 18, 420 12"
                  fill="none"
                  stroke="#1FB29A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0.15 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: LUBB_EASE }}
                />
                {[
                  { x: 175, y: 74 },
                  { x: 345, y: 28 },
                  { x: 420, y: 12 },
                ].map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    fill="#111112"
                    stroke="#1FB29A"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              <div className="grid grid-cols-3 gap-3 border-t border-[#2A282B] pt-3">
                {[
                  { k: 'Technical SEO', v: 'Indexed EN / AR' },
                  { k: 'Pipeline Routing', v: 'Automated' },
                  { k: 'Attribution', v: 'Full Funnel' },
                ].map((m) => (
                  <div key={m.k}>
                    <span className="block text-[10px] text-[#A9A29B]">{m.k}</span>
                    <span className="mt-0.5 block font-mono text-[11px] text-[#F4EFE8]">
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quiet Context Bar */}
      <div className="flex items-center justify-between gap-4 border-t border-[#2A282B] bg-[#161517] px-5 py-3.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[#F4EFE8]">
            {activePillar.headline}
          </p>
          <p className="truncate text-xs text-[#A9A29B]">{activePillar.caption}</p>
        </div>
        <Link
          href={activePillar.href}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#F4EFE8] transition-colors hover:text-[#B06C7A] whitespace-nowrap shrink-0"
        >
          <span>Explore</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#B06C7A]" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActivePillarIndex((prev) => (prev + 1) % PILLARS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused]);

  const activeId = PILLARS[activePillarIndex]?.id ?? 'strategy';

  return (
    <section
      aria-label="LUBB Integrated — Business, Creative and Technology Partner"
      className="relative flex min-h-[calc(100svh-1px)] flex-col justify-center overflow-hidden bg-[#111112] pb-16 pt-28 text-[#F4EFE8] md:pb-24 md:pt-36"
    >
      {/* Subtle Deep Burgundy Ambient Glow & Restrained Technical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dark-ambient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-grid-subtle opacity-35"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* LEFT: Minimalist Confident Copy */}
          <div className="lg:col-span-6">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: LUBB_EASE }}
              className="font-mono text-xs tracking-[0.14em] text-[#A9A29B]"
            >
              Strategy <span className="text-[#B49A70]">·</span> Creative{' '}
              <span className="text-[#B49A70]">·</span> Technology{' '}
              <span className="text-[#B49A70]">·</span> Growth
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: LUBB_EASE }}
              className="mt-5 font-display text-[clamp(2.55rem,4.7vw,4.45rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F4EFE8]"
            >
              We build the systems that move ambitious businesses{' '}
              <span className="font-serif font-normal italic text-[#B06C7A]">
                forward.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: LUBB_EASE }}
              className="lubb-copy mt-6 max-w-[48ch] text-base leading-[1.7] text-[#A9A29B] md:text-lg"
            >
              LUBB is an integrated business, creative, and technology partner connecting strategy, design, custom engineering, and growth inside one studio.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: LUBB_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link href="/contact" className="lubb-btn-primary">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a href="#capabilities" className="lubb-btn-secondary">
                <span>Explore Capabilities</span>
              </a>
            </motion.div>

            {/* Quiet Regional Anchor */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32, ease: LUBB_EASE }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#B49A70]/20 pt-5 text-xs text-[#A9A29B]"
            >
              <span>Saudi Arabia</span>
              <span aria-hidden="true" className="text-[#B49A70]">
                ·
              </span>
              <span>Netherlands</span>
              <span aria-hidden="true" className="text-[#B49A70]">
                ·
              </span>
              <span>International Partnerships</span>
            </motion.div>
          </div>

          {/* RIGHT: Single Dominant Interactive Capability Stage */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: LUBB_EASE }}
            className="min-w-0 lg:col-span-6"
          >
            <HeroFocalVisual
              activeId={activeId}
              onSelect={(id) => {
                const idx = PILLARS.findIndex((p) => p.id === id);
                if (idx >= 0) {
                  setActivePillarIndex(idx);
                  setPaused(true);
                }
              }}
              onPauseChange={setPaused}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
