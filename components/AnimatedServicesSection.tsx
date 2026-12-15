'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { LUBB_EASE, LUBB_VIEWPORT } from '@/lib/motion';

/* ============================================================================
   01. STRATEGY — Animated Strategic Workspace (Roadmap, Metrics & Diagram)
   ============================================================================ */
const STRATEGY_NODES = [
  { id: 'audit', label: 'Audit', x: 52, y: 58 },
  { id: 'position', label: 'Position', x: 162, y: 26 },
  { id: 'architect', label: 'Architect', x: 274, y: 66 },
  { id: 'scale', label: 'Scale', x: 382, y: 30 },
];

const STRATEGY_PATH =
  'M 52 58 C 96 58, 118 26, 162 26 C 206 26, 230 66, 274 66 C 318 66, 340 30, 382 30';

function StrategyWorkspaceVisual({ hovered }: { hovered: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(
      () => setActiveNode((prev) => (prev + 1) % STRATEGY_NODES.length),
      hovered ? 1600 : 2800
    );
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, hovered]);

  const milestones = [
    { label: 'Commercial Positioning', pct: 92, q: 'Q1' },
    { label: 'Product Roadmap', pct: 76, q: 'Q2' },
    { label: 'Transformation Rollout', pct: 58, q: 'Q3' },
  ];

  return (
    <div className="relative flex h-[280px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#303533] bg-[#101112] p-4 sm:h-[300px] sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-grid-subtle opacity-55"
      />

      {/* Top Workspace Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#303533] pb-2.5">
        <span className="text-xs font-medium text-[#F2F0E9]">
          Strategic Workspace
        </span>
        <span className="font-mono text-[10px] tabular-nums text-[#1FB29A]">
          Stage 0{activeNode + 1} / 04 · {STRATEGY_NODES[activeNode].label}
        </span>
      </div>

      {/* Connected Node Diagram */}
      <div className="relative z-10 my-1">
        <svg
          viewBox="0 0 434 94"
          className="h-[84px] w-full overflow-visible"
          role="img"
          aria-label="Connected strategic roadmap diagram"
        >
          <path
            d={STRATEGY_PATH}
            fill="none"
            stroke="#303533"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <motion.path
            d={STRATEGY_PATH}
            fill="none"
            stroke="#1FB29A"
            strokeWidth="2"
            strokeLinecap="round"
            initial={false}
            animate={{
              pathLength: prefersReducedMotion ? 1 : (activeNode + 0.15) / 3.15,
            }}
            transition={{ duration: 0.6, ease: LUBB_EASE }}
          />
          {STRATEGY_NODES.map((node, idx) => {
            const isCurrent = idx === activeNode;
            const isReached = idx <= activeNode;
            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? 14 : 9}
                  fill={isCurrent ? '#1D2020' : '#101112'}
                  stroke={isReached ? '#1FB29A' : '#303533'}
                  strokeWidth={isCurrent ? '1.5' : '1'}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: isCurrent ? 1.06 : 1 }
                  }
                  transition={{ duration: 0.35, ease: LUBB_EASE }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="3"
                  fill={isReached ? '#1FB29A' : '#A3A5A0'}
                />
                <text
                  x={node.x}
                  y={node.y + 24}
                  textAnchor="middle"
                  fill={isCurrent ? '#F2F0E9' : '#A3A5A0'}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Roadmap Bars + Alignment KPIs */}
      <div className="relative z-10 grid grid-cols-12 items-end gap-3 border-t border-[#303533] pt-3">
        <div className="col-span-8 space-y-2">
          {milestones.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="truncate text-[#A3A5A0]">{item.label}</span>
                <span className="font-mono tabular-nums text-[#F2F0E9]">
                  {item.q}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#252928]">
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0.25 }}
                  whileInView={{ scaleX: item.pct / 100 }}
                  viewport={LUBB_VIEWPORT}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.1,
                    ease: LUBB_EASE,
                  }}
                  style={{ transformOrigin: 'left' }}
                  className={`h-full w-full ${
                    idx === activeNode % 3 ? 'bg-[#1FB29A]' : 'bg-[#F2F0E9]/55'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-4 rounded-lg border border-[#303533] bg-[#1D2020] p-2.5 text-right">
          <span className="block text-[10px] text-[#A3A5A0]">Roadmap Clarity</span>
          <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[#1FB29A]">
            4 Tracks
          </span>
          <span className="block text-[10px] text-[#A3A5A0]">Unified KPIs</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   02. CREATIVE — Animated Brand Identity, Typography, Colors & Website Mockup
   ============================================================================ */
const CREATIVE_FRAMES = [
  {
    id: 'flagship',
    image: '/images/hero_flagship_lifestyle_1797326212059.jpg',
    alt: 'Editorial flagship website direction preview',
    label: 'Web Experience',
    caption: 'Atelier Solis · Digital Flagship',
  },
  {
    id: 'identity',
    image: '/images/hero_brand_monograph_warm_1797326209821.jpg',
    alt: 'Tactile brand identity monograph and stationery preview',
    label: 'Brand System',
    caption: 'Print & Identity Guidelines',
  },
] as const;

function CreativeStudioVisual({ hovered }: { hovered: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(
      () => setFrameIdx((prev) => (prev + 1) % CREATIVE_FRAMES.length),
      hovered ? 2400 : 4200
    );
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, hovered]);

  const activeFrame = CREATIVE_FRAMES[frameIdx];

  return (
    <div className="relative grid h-[280px] w-full grid-cols-12 gap-3 overflow-hidden rounded-xl border border-[#303533] bg-[#101112] p-4 sm:h-[300px] sm:p-5">
      {/* Left Identity Specimen Stack */}
      <div className="col-span-5 flex flex-col justify-between gap-2.5">
        {/* Monogram & Typography Card */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: hovered ? -2 : 0 }
          }
          transition={{ duration: 0.35, ease: LUBB_EASE }}
          className="flex flex-1 flex-col justify-between rounded-lg border border-[#303533] bg-[#1D2020] p-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9.5px] text-[#A3A5A0]">Identity</span>
            <span className="font-mono text-[9.5px] text-[#1FB29A]">Grid 8px</span>
          </div>
          <div className="my-1 flex items-baseline justify-between">
            <span className="font-display text-3xl font-semibold tracking-tight text-[#F2F0E9]">
              Aa
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#303533] bg-[#252928] font-display text-xs font-bold tracking-[0.12em] text-[#F2F0E9]">
              LB
            </div>
          </div>
          <span className="truncate text-[10px] text-[#A3A5A0]">
            Display · Sans · Guidelines
          </span>
        </motion.div>

        {/* Animated Palette Specimen */}
        <div className="rounded-lg border border-[#303533] bg-[#1D2020] p-3">
          <div className="flex items-center justify-between text-[9.5px] text-[#A3A5A0]">
            <span>Palette</span>
            <span className="font-mono tabular-nums text-[#F2F0E9]">04 Tokens</span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {[
              { hex: '#101112', ring: true },
              { hex: '#252928', ring: false },
              { hex: '#F2F0E9', ring: false },
              { hex: '#1FB29A', ring: false },
            ].map((swatch, idx) => (
              <motion.span
                key={swatch.hex}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: hovered ? (idx % 2 === 0 ? -2 : 1) : 0 }
                }
                transition={{ duration: 0.35, delay: idx * 0.04, ease: LUBB_EASE }}
                style={{ backgroundColor: swatch.hex }}
                className={`block h-6 rounded ${
                  swatch.ring ? 'ring-1 ring-[#303533]' : ''
                }`}
                title={swatch.hex}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Website & Brand Application Mockup */}
      <div className="col-span-7 flex flex-col overflow-hidden rounded-lg border border-[#303533] bg-[#1D2020]">
        <div className="flex items-center justify-between border-b border-[#303533] bg-[#17191A] px-3 py-2">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#303533]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#303533]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#1FB29A]" />
          </div>
          <span className="font-mono text-[9.5px] text-[#A3A5A0]">
            {activeFrame.label}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-[#101112]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFrame.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: hovered ? 1.03 : 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.5, ease: LUBB_EASE }}
              className="relative h-full w-full"
            >
              <ResilientImage
                src={activeFrame.image}
                alt={activeFrame.alt}
                sizes="(max-width: 1024px) 60vw, 24vw"
                fallbackTitle={activeFrame.label}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101112]/82 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                <span className="truncate text-[11px] font-medium text-[#F2F0E9]">
                  {activeFrame.caption}
                </span>
                <span className="font-mono text-[9.5px] tabular-nums text-[#1FB29A]">
                  0{frameIdx + 1}/02
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   03. TECHNOLOGY — Animated Application Interface, Components & AI Interactions
   ============================================================================ */
const TECH_TASKS = [
  { name: 'Custom Web Platform', meta: 'Next.js · Edge SSR', status: 'Live' },
  { name: 'SaaS Portal & RBAC', meta: 'TypeScript · API', status: 'Synced' },
  { name: 'AI Workflow Agent', meta: 'Grounded Retrieval', status: 'Active' },
] as const;

function TechnologyProductVisual({ hovered }: { hovered: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(
      () => setActiveRow((prev) => (prev + 1) % TECH_TASKS.length),
      hovered ? 1500 : 2600
    );
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, hovered]);

  return (
    <div className="relative grid h-[280px] w-full grid-cols-12 gap-3 overflow-hidden rounded-xl border border-[#303533] bg-[#101112] p-4 sm:h-[300px] sm:p-5">
      {/* Main Product Application Shell */}
      <div className="col-span-8 flex flex-col justify-between overflow-hidden rounded-lg border border-[#303533] bg-[#1D2020] p-3.5">
        <div className="flex items-center justify-between border-b border-[#303533] pb-2.5">
          <span className="text-xs font-medium text-[#F2F0E9]">
            Product &amp; AI Architecture
          </span>
          <span className="font-mono text-[9.5px] text-[#1FB29A]">
            v2 · Production
          </span>
        </div>

        {/* Interactive Component Rows */}
        <div className="my-2 space-y-2">
          {TECH_TASKS.map((task, idx) => {
            const isSelected = idx === activeRow;
            return (
              <motion.div
                key={task.name}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x: isSelected ? 3 : 0 }
                }
                transition={{ duration: 0.3, ease: LUBB_EASE }}
                className={`flex items-center justify-between rounded-md border px-2.5 py-2 transition-colors ${
                  isSelected
                    ? 'border-[#1FB29A]/60 bg-[#252928]'
                    : 'border-[#303533] bg-[#17191A]'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium text-[#F2F0E9]">
                    {task.name}
                  </p>
                  <p className="truncate font-mono text-[9.5px] text-[#A3A5A0]">
                    {task.meta}
                  </p>
                </div>
                <span
                  className={`font-mono text-[9.5px] whitespace-nowrap ${
                    isSelected ? 'text-[#1FB29A]' : 'text-[#A3A5A0]'
                  }`}
                >
                  {task.status}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Response Pipeline Bar */}
        <div className="flex items-center justify-between border-t border-[#303533] pt-2 text-[10px]">
          <span className="text-[#A3A5A0]">Automated API Pipeline</span>
          <span className="font-mono tabular-nums text-[#F2F0E9]">
            99.9% Uptime SLA
          </span>
        </div>
      </div>

      {/* Paired Mobile Screen Mockup */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: hovered ? -4 : 0 }
        }
        transition={{ duration: 0.4, ease: LUBB_EASE }}
        className="col-span-4 flex flex-col justify-between rounded-lg border border-[#303533] bg-[#17191A] p-3"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] text-[#A3A5A0]">Mobile App</span>
          <span className="h-1 w-5 rounded-full bg-[#303533]" aria-hidden="true" />
        </div>

        <div className="my-2 space-y-2">
          <div className="rounded-md border border-[#303533] bg-[#1D2020] p-2">
            <span className="block font-mono text-[8.5px] text-[#1FB29A]">
              AI Assistant
            </span>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-full rounded bg-[#252928]" />
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleX: [0.45, 0.9, 0.65] }
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'left' }}
                className="h-1.5 w-full rounded bg-[#1FB29A]/70"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-10 rounded-md border border-[#303533] bg-[#1D2020] p-1.5">
              <span className="block font-mono text-[8px] text-[#A3A5A0]">iOS</span>
              <span className="mt-1 block font-mono text-[9px] text-[#F2F0E9]">Ready</span>
            </div>
            <div className="h-10 rounded-md border border-[#303533] bg-[#1D2020] p-1.5">
              <span className="block font-mono text-[8px] text-[#A3A5A0]">Web</span>
              <span className="mt-1 block font-mono text-[9px] text-[#1FB29A]">Synced</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#303533] pt-2 font-mono text-[9px] text-[#A3A5A0]">
          <span>SDK</span>
          <span className="text-[#F2F0E9]">API · AI</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   04. GROWTH — Animated Analytics Dashboard, Charts & Conversion Indicators
   ============================================================================ */
const GROWTH_SERIES = [
  {
    period: 'Organic SEO',
    lift: '+142%',
    path: 'M 0 74 C 48 70, 88 58, 138 48 C 194 38, 240 24, 290 16 C 324 11, 348 8, 370 6',
    area: 'M 0 74 C 48 70, 88 58, 138 48 C 194 38, 240 24, 290 16 C 324 11, 348 8, 370 6 L 370 86 L 0 86 Z',
    bars: [86, 72, 94],
  },
  {
    period: 'Paid & Funnel',
    lift: '+68%',
    path: 'M 0 78 C 52 72, 92 64, 148 52 C 202 40, 248 30, 300 20 C 330 14, 352 10, 370 8',
    area: 'M 0 78 C 52 72, 92 64, 148 52 C 202 40, 248 30, 300 20 C 330 14, 352 10, 370 8 L 370 86 L 0 86 Z',
    bars: [74, 92, 84],
  },
] as const;

function GrowthAnalyticsVisual({ hovered }: { hovered: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [seriesIdx, setSeriesIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(
      () => setSeriesIdx((prev) => (prev + 1) % GROWTH_SERIES.length),
      hovered ? 2200 : 3800
    );
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, hovered]);

  const active = GROWTH_SERIES[seriesIdx];
  const channels = ['Technical SEO', 'Performance Media', 'CRM Automation'];

  return (
    <div className="relative flex h-[280px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#303533] bg-[#101112] p-4 sm:h-[300px] sm:p-5">
      {/* Top KPI Row */}
      <div className="flex items-center justify-between gap-2 border-b border-[#303533] pb-2.5">
        <div>
          <span className="block text-xs font-medium text-[#F2F0E9]">
            Acquisition &amp; Conversion
          </span>
          <span className="block text-[10px] text-[#A3A5A0]">
            {active.period} · Illustrative model
          </span>
        </div>

        <div className="text-right">
          <span className="block font-mono text-base font-semibold tabular-nums text-[#1FB29A]">
            {active.lift}
          </span>
          <span className="block font-mono text-[9.5px] text-[#A3A5A0]">
            Qualified Demand
          </span>
        </div>
      </div>

      {/* Animated Conversion Curve */}
      <div className="my-1">
        <svg
          viewBox="0 0 370 88"
          className="h-[88px] w-full overflow-visible"
          role="img"
          aria-label="Animated analytics conversion chart"
        >
          <defs>
            <linearGradient id="lubbTealCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1FB29A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1FB29A" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[22, 52, 82].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="370"
              y2={y}
              stroke="#303533"
              strokeWidth="1"
            />
          ))}
          <motion.path
            key={`area-${seriesIdx}`}
            d={active.area}
            fill="url(#lubbTealCurveFill)"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          />
          <motion.path
            key={`line-${seriesIdx}`}
            d={active.path}
            fill="none"
            stroke="#1FB29A"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0.12 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: LUBB_EASE }}
          />
          <circle
            cx="370"
            cy={seriesIdx === 0 ? 6 : 8}
            r="4"
            fill="#101112"
            stroke="#1FB29A"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Channel Attribution Bars */}
      <div className="grid grid-cols-3 gap-3 border-t border-[#303533] pt-3">
        {channels.map((name, idx) => (
          <div key={name} className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="truncate text-[#A3A5A0]">{name}</span>
              <span className="font-mono tabular-nums text-[#F2F0E9]">
                {active.bars[idx]}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#252928]">
              <motion.div
                initial={false}
                animate={{ scaleX: active.bars[idx] / 100 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: LUBB_EASE }}
                style={{ transformOrigin: 'left' }}
                className={`h-full w-full ${
                  idx === 2 ? 'bg-[#1FB29A]' : 'bg-[#F2F0E9]/65'
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN SECTION — FOUR ANIMATED CAPABILITY CARDS
   ============================================================================ */
const CAPABILITY_CARDS = [
  {
    number: '01',
    id: 'strategy',
    title: 'Strategy',
    description:
      'Business strategy, digital transformation, product strategy and consulting.',
    href: '/services',
    cta: 'Explore Strategy',
  },
  {
    number: '02',
    id: 'creative',
    title: 'Creative',
    description:
      'Branding, visual identity, UI/UX and digital experiences.',
    href: '/services/design-and-branding',
    cta: 'Explore Creative',
  },
  {
    number: '03',
    id: 'technology',
    title: 'Technology',
    description:
      'Web development, mobile applications, custom software, SaaS and AI integration.',
    href: '/services/custom-software-and-web-applications',
    cta: 'Explore Technology',
  },
  {
    number: '04',
    id: 'growth',
    title: 'Growth',
    description:
      'Digital marketing, SEO, performance marketing, automation and analytics.',
    href: '/services/digital-marketing-and-seo',
    cta: 'Explore Growth',
  },
] as const;

export default function AnimatedServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[#303533] bg-[#17191A] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Section Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tabular-nums text-[#1FB29A]">
              02. Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F2F0E9]"
            >
              Four disciplines. One integrated system.
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="lubb-copy max-w-md text-sm leading-relaxed text-[#A3A5A0]">
              Every capability is designed to reinforce the others—turning strategic clarity into high-craft experiences, resilient software, and compounding demand.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1FB29A] transition-colors hover:text-[#25C7AC]"
            >
              <span>View all capabilities</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 2x2 Visual-First Animated Service Cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {CAPABILITY_CARDS.map((card, idx) => {
            const isHovered = hoveredCard === card.id;

            return (
              <motion.article
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={LUBB_VIEWPORT}
                transition={{
                  duration: 0.6,
                  delay: (idx % 2) * 0.08,
                  ease: LUBB_EASE,
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group flex flex-col justify-between rounded-2xl border border-[#303533] bg-[#1D2020] p-6 transition-colors duration-200 hover:border-[#F2F0E9]/25 sm:p-7"
              >
                {/* Header & Description */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#1FB29A]">
                      {card.number}
                    </span>
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#A3A5A0] transition-colors group-hover:text-[#1FB29A]"
                    >
                      <span>{card.cta}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F2F0E9] sm:text-[1.75rem]">
                    {card.title}
                  </h3>

                  <p className="lubb-copy mt-2 max-w-lg text-sm leading-relaxed text-[#A3A5A0]">
                    {card.description}
                  </p>
                </div>

                {/* Live Animated Capability Visual */}
                <div className="mt-6">
                  {card.id === 'strategy' && (
                    <StrategyWorkspaceVisual hovered={isHovered} />
                  )}
                  {card.id === 'creative' && (
                    <CreativeStudioVisual hovered={isHovered} />
                  )}
                  {card.id === 'technology' && (
                    <TechnologyProductVisual hovered={isHovered} />
                  )}
                  {card.id === 'growth' && (
                    <GrowthAnalyticsVisual hovered={isHovered} />
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
