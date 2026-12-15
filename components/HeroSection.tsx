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
      className="overflow-hidden rounded-2xl border border-[#2A2729] bg-[#171618]"
    >
      {/* Interactive Pillar Switcher */}
      <div
        role="tablist"
        aria-label="Preview LUBB integrated capabilities"
        className="grid grid-cols-4 border-b border-[#2A2729] bg-[#141315]"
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
              <span className="hidden font-mono text-[10px] tabular-nums text-[#B45B67] sm:inline">
                {pillar.num}
              </span>
              <span>{pillar.label}</span>
              {isActive && (
                <motion.span
                  layoutId="hero-pillar-indicator"
                  transition={{ duration: 0.3, ease: LUBB_EASE }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B45B67]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Unified Visual Viewport */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0E0E10] p-5 sm:p-7">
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
              <div className="flex items-center justify-between border-b border-[#2A2729] pb-3">
                <span className="text-xs font-medium text-[#F4EFE8]">
                  Transformation Architecture
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[#B45B67]">
                  Q1 — Q4 Roadmap
                </span>
              </div>

              {/* Connected Strategic Phase Diagram */}
              <div className="my-auto grid grid-cols-3 gap-3 py-4">
                {[
                  { phase: '01', name: 'Discovery & Audit', progress: 100 },
                  { phase: '02', name: 'Product Strategy', progress: 78 },
                  { phase: '03', name: 'Market Rollout', progress: 44 },
                ].map((stage, idx) => (
                  <motion.div
                    key={stage.phase}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.4, ease: LUBB_EASE }}
                    className="rounded-xl border border-[#2A2729] bg-[#171618] p-3.5"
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
                          idx === 0 ? 'bg-[#B45B67]' : 'bg-[#7A353F]'
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Strategic Alignment Strip */}
              <div className="grid grid-cols-3 gap-3 border-t border-[#2A2729] pt-3.5">
                <div>
                  <span className="block text-[11px] text-[#A9A29B]">Scope</span>
                  <span className="mt-0.5 block font-mono text-xs font-medium text-[#F4EFE8]">
                    Brand + Platform
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#A9A29B]">Markets</span>
                  <span className="mt-0.5 block font-mono text-xs font-medium text-[#F4EFE8]">
                    KSA · NL · Global
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-[#A9A29B]">Alignment</span>
                  <span className="mt-0.5 block font-mono text-xs font-medium text-[#B45B67]">
                    Unified Model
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
              <div className="relative col-span-7 overflow-hidden rounded-xl border border-[#2A2729] bg-[#171618]">
                <ResilientImage
                  src="/images/hero_flagship_lifestyle_1797326212059.jpg"
                  alt="Editorial brand direction and flagship digital experience composition"
                  priority
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  fallbackTitle="Brand & Digital"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E10]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <span className="text-xs font-medium text-[#F4EFE8]">
                    Flagship Experience
                  </span>
                  <span className="font-mono text-[10px] text-[#B45B67]">
                    UI / Art Direction
                  </span>
                </div>
              </div>

              {/* Typography & Swatch Spec Column */}
              <div className="col-span-5 flex flex-col justify-between gap-3">
                <div className="flex-1 rounded-xl border border-[#2A2729] bg-[#171618] p-3.5">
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

                <div className="rounded-xl border border-[#2A2729] bg-[#171618] p-3.5">
                  <span className="font-mono text-[10px] text-[#A9A29B]">
                    Identity Palette
                  </span>
                  <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                    <span className="h-5 rounded bg-[#5D1E21]" />
                    <span className="h-5 rounded bg-[#14231E]" />
                    <span className="h-5 rounded bg-[#EFEAE1]" />
                    <span className="h-5 rounded bg-[#B89F8B]" />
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
              <div className="flex items-center justify-between rounded-xl border border-[#2A2729] bg-[#171618] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[#F4EFE8]">
                  Product Workspace &amp; AI Core
                </span>
                <span className="font-mono text-[10px] text-[#B45B67]">
                  API Synced
                </span>
              </div>

              <div className="grid flex-1 grid-cols-12 gap-3">
                <div className="col-span-7 flex flex-col justify-between rounded-xl border border-[#2A2729] bg-[#171618] p-4">
                  <div>
                    <span className="font-mono text-[10px] text-[#A9A29B]">
                      Application Modules
                    </span>
                    <div className="mt-3 space-y-2">
                      {[
                        { label: 'Next.js Web Platform', state: 'Deployed' },
                        { label: 'Client Portal & Auth', state: 'Active' },
                        { label: 'AI Intake Agent', state: 'Routing' },
                      ].map((row, idx) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between rounded-lg bg-[#201E21] px-3 py-2 text-xs"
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

                <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#2A2729] bg-[#171618] p-4">
                  <span className="font-mono text-[10px] text-[#A9A29B]">
                    Mobile Companion
                  </span>
                  <div className="my-2 space-y-2 rounded-lg border border-[#2A2729] bg-[#0E0E10] p-2.5">
                    <div className="h-2 w-12 rounded bg-[#B45B67]/85" />
                    <div className="h-1.5 w-full rounded bg-[#242124]" />
                    <div className="h-1.5 w-4/5 rounded bg-[#242124]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#A9A29B]">
                    iOS · Android · Web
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
                    Qualified Demand Trajectory
                  </span>
                  <span className="block text-[11px] text-[#A9A29B]">
                    Organic SEO · Paid Acquisition · Automation
                  </span>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#1FB29A]">
                  +38% Conversion Rate
                </span>
              </div>

              <svg
                viewBox="0 0 420 130"
                className="my-2 h-[120px] w-full overflow-visible"
                role="img"
                aria-label="Illustrative conversion and organic growth trajectory"
              >
                {[30, 70, 110].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="420"
                    y2={y}
                    stroke="#2A2729"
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
                    fill="#0E0E10"
                    stroke="#1FB29A"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              <div className="grid grid-cols-3 gap-3 border-t border-[#2A2729] pt-3">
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
      <div className="flex items-center justify-between gap-4 border-t border-[#2A2729] bg-[#141315] px-5 py-3.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[#F4EFE8]">
            {activePillar.headline}
          </p>
          <p className="truncate text-xs text-[#A9A29B]">{activePillar.caption}</p>
        </div>
        <Link
          href={activePillar.href}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#F4EFE8] transition-colors hover:text-[#B45B67] whitespace-nowrap shrink-0"
        >
          <span>Explore</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#B45B67]" aria-hidden="true" />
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
      className="relative flex min-h-[calc(100svh-1px)] flex-col justify-center overflow-hidden bg-[#0E0E10] pb-16 pt-28 text-[#F4EFE8] md:pb-24 md:pt-36"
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
              Strategy <span className="text-[#B45B67]">·</span> Creative{' '}
              <span className="text-[#B45B67]">·</span> Technology{' '}
              <span className="text-[#B45B67]">·</span> Growth
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: LUBB_EASE }}
              className="mt-5 font-display text-[clamp(2.55rem,4.7vw,4.45rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F4EFE8]"
            >
              We build the systems that move ambitious businesses{' '}
              <span className="font-serif font-normal italic text-[#B45B67]">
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
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#2A2729] pt-5 text-xs text-[#A9A29B]"
            >
              <span>Saudi Arabia</span>
              <span aria-hidden="true" className="text-[#6E222B]">
                ·
              </span>
              <span>Netherlands</span>
              <span aria-hidden="true" className="text-[#6E222B]">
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
