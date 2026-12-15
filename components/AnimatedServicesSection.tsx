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
    <div className="relative flex h-[280px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#2A282B] bg-[#111112] p-4 sm:h-[300px] sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-grid-subtle opacity-50"
      />

      {/* Top Workspace Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#2A282B] pb-2.5">
        <span className="text-xs font-medium text-[#F4EFE8]">
          Mavera · Growth Roadmap
        </span>
        <span className="font-mono text-[10px] tabular-nums text-[#B49A70]">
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
            stroke="#2A282B"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <motion.path
            d={STRATEGY_PATH}
            fill="none"
            stroke="#B06C7A"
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
                  fill={isCurrent ? '#19181A' : '#111112'}
                  stroke={isReached ? '#B06C7A' : '#2A282B'}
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
                  fill={isReached ? '#B06C7A' : '#A9A29B'}
                />
                <text
                  x={node.x}
                  y={node.y + 24}
                  textAnchor="middle"
                  fill={isCurrent ? '#F4EFE8' : '#A9A29B'}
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
      <div className="relative z-10 grid grid-cols-12 items-end gap-3 border-t border-[#2A282B] pt-3">
        <div className="col-span-8 space-y-2">
          {milestones.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="truncate text-[#A9A29B]">{item.label}</span>
                <span className="font-mono tabular-nums text-[#F4EFE8]">
                  {item.q}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#242124]">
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
                    idx === activeNode % 3 ? 'bg-[#B06C7A]' : 'bg-[#713B46]/80'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-4 rounded-lg border border-[#2A282B] bg-[#19181A] p-2.5 text-right">
          <span className="block text-[10px] text-[#A9A29B]">Roadmap Clarity</span>
          <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[#F4EFE8]">
            4 Tracks
          </span>
          <span className="block text-[10px] text-[#B06C7A]">Unified KPIs</span>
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
    id: 'nukhbat',
    image: '/images/work_nukhbat_branding_1797339734370.jpg',
    alt: 'Nukhbat deep burgundy embossed brand dossier and cream stationery on travertine stone',
    label: 'Brand Identity',
    caption: 'Nukhbat · Monograph & Print',
  },
  {
    id: 'mavera',
    image: '/images/work_mavera_hospitality_1797339736308.jpg',
    alt: 'Mavera Riyadh hospitality venue lobby and architectural art direction',
    label: 'Web Flagship',
    caption: 'Mavera · Hospitality Experience',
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
    <div className="relative grid h-[280px] w-full grid-cols-12 gap-3 overflow-hidden rounded-xl border border-[#2A282B] bg-[#111112] p-4 sm:h-[300px] sm:p-5">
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
          className="flex flex-1 flex-col justify-between rounded-lg border border-[#2A282B] bg-[#19181A] p-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9.5px] text-[#A9A29B]">Identity</span>
            <span className="font-mono text-[9.5px] text-[#B49A70]">Grid 8px</span>
          </div>
          <div className="my-1 flex items-baseline justify-between">
            <span className="font-serif text-4xl italic tracking-tight text-[#F4EFE8]">
              Aa
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#B49A70]/55 bg-[#713B46] font-display text-xs font-bold tracking-[0.12em] text-[#F2EEE5]">
              LB
            </div>
          </div>
          <span className="truncate text-[10px] text-[#A9A29B]">
            Display · Serif · Guidelines
          </span>
        </motion.div>

        {/* Animated Burgundy, Cream & Champagne Gold Palette Specimen */}
        <div className="rounded-lg border border-[#2A282B] bg-[#19181A] p-3">
          <div className="flex items-center justify-between text-[9.5px] text-[#A9A29B]">
            <span>Palette</span>
            <span className="font-mono tabular-nums text-[#F4EFE8]">04 Tokens</span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {[
              { hex: '#713B46', ring: false },
              { hex: '#14231E', ring: true },
              { hex: '#F2EEE5', ring: false },
              { hex: '#B49A70', ring: false },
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
                  swatch.ring ? 'ring-1 ring-[#2A282B]' : ''
                }`}
                title={swatch.hex}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Website & Brand Application Mockup */}
      <div className="col-span-7 flex flex-col overflow-hidden rounded-lg border border-[#2A282B] bg-[#19181A]">
        <div className="flex items-center justify-between border-b border-[#2A282B] bg-[#161517] px-3 py-2">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2A282B]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#2A282B]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#B06C7A]" />
          </div>
          <span className="font-mono text-[9.5px] text-[#A9A29B]">
            {activeFrame.label}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-[#111112]">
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111112]/82 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                <span className="truncate text-[11px] font-medium text-[#F4EFE8]">
                  {activeFrame.caption}
                </span>
                <span className="font-mono text-[9.5px] tabular-nums text-[#B06C7A]">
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
  { name: 'Mavera Booking Engine', meta: '1,428 Halls · Live', status: 'Deployed' },
  { name: 'Van Dijk Trade Portal', meta: 'Headless EU Store', status: 'Synced' },
  { name: 'RabwaTech AI Triage', meta: 'Grounded CRM Flow', status: 'Active' },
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
    <div className="relative grid h-[280px] w-full grid-cols-12 gap-3 overflow-hidden rounded-xl border border-[#2A282B] bg-[#111112] p-4 sm:h-[300px] sm:p-5">
      {/* Main Product Application Shell */}
      <div className="col-span-8 flex flex-col justify-between overflow-hidden rounded-lg border border-[#2A282B] bg-[#19181A] p-3.5">
        <div className="flex items-center justify-between border-b border-[#2A282B] pb-2.5">
          <span className="text-xs font-medium text-[#F4EFE8]">
            Mavera · Operations Suite
          </span>
          <span className="font-mono text-[9.5px] text-[#B06C7A]">
            Production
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
                    ? 'border-[#B06C7A]/60 bg-[#222023]'
                    : 'border-[#2A282B] bg-[#161517]'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium text-[#F4EFE8]">
                    {task.name}
                  </p>
                  <p className="truncate font-mono text-[9.5px] text-[#A9A29B]">
                    {task.meta}
                  </p>
                </div>
                <span
                  className={`font-mono text-[9.5px] whitespace-nowrap ${
                    isSelected ? 'text-[#B06C7A]' : 'text-[#A9A29B]'
                  }`}
                >
                  {task.status}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Response Pipeline Bar */}
        <div className="flex items-center justify-between border-t border-[#2A282B] pt-2 text-[10px]">
          <span className="text-[#A9A29B]">Automated API Pipeline</span>
          <span className="font-mono tabular-nums text-[#F4EFE8]">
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
        className="col-span-4 flex flex-col justify-between rounded-lg border border-[#2A282B] bg-[#161517] p-3"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] text-[#A9A29B]">Mavera App</span>
          <span className="h-1 w-5 rounded-full bg-[#2A282B]" aria-hidden="true" />
        </div>

        <div className="my-2 flex flex-1 flex-col gap-2">
          <div className="relative flex-1 overflow-hidden rounded-md border border-[#2A282B] bg-[#19181A]">
            <ResilientImage
              src="/images/work_mavera_hospitality_1797339736308.jpg"
              alt="Mavera private hall mobile booking preview"
              sizes="(max-width: 1024px) 30vw, 14vw"
              fallbackTitle="Mavera"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111112]/80 via-transparent to-transparent" />
            <span className="absolute bottom-1.5 left-2 font-mono text-[8.5px] text-[#F4EFE8]">
              Main Hall
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-md border border-[#2A282B] bg-[#19181A] p-1.5">
              <span className="block font-mono text-[8px] text-[#A9A29B]">Occ.</span>
              <span className="mt-0.5 block font-mono text-[9px] tabular-nums text-[#F4EFE8]">76%</span>
            </div>
            <div className="rounded-md border border-[#2A282B] bg-[#19181A] p-1.5">
              <span className="block font-mono text-[8px] text-[#A9A29B]">Bookings</span>
              <span className="mt-0.5 block font-mono text-[9px] tabular-nums text-[#F4EFE8]">1,428</span>
            </div>
          </div>
        </div>

        <div className="rounded-md bg-[#1FB29A] px-2 py-1 text-center font-mono text-[9px] font-semibold text-[#111112]">
          Book Now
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
    <div className="relative flex h-[280px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#2A282B] bg-[#111112] p-4 sm:h-[300px] sm:p-5">
      {/* Top KPI Row */}
      <div className="flex items-center justify-between gap-2 border-b border-[#2A282B] pb-2.5">
        <div>
          <span className="block text-xs font-medium text-[#F4EFE8]">
            RabwaTech · Marketing Performance
          </span>
          <span className="block text-[10px] text-[#A9A29B]">
            {active.period} · 142,390 Sessions · 3.4% CVR
          </span>
        </div>

        <div className="text-right">
          <span className="block font-mono text-base font-semibold tabular-nums text-[#1FB29A]">
            {active.lift}
          </span>
          <span className="block font-mono text-[9.5px] text-[#A9A29B]">
            Qualified Pipeline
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
            <linearGradient id="lubbGrowthCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1FB29A" stopOpacity="0.20" />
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
              stroke="#2A282B"
              strokeWidth="1"
            />
          ))}
          <motion.path
            key={`area-${seriesIdx}`}
            d={active.area}
            fill="url(#lubbGrowthCurveFill)"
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
            fill="#111112"
            stroke="#1FB29A"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Channel Attribution Bars */}
      <div className="grid grid-cols-3 gap-3 border-t border-[#2A282B] pt-3">
        {channels.map((name, idx) => (
          <div key={name} className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="truncate text-[#A9A29B]">{name}</span>
              <span className="font-mono tabular-nums text-[#F4EFE8]">
                {active.bars[idx]}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#242124]">
              <motion.div
                initial={false}
                animate={{ scaleX: active.bars[idx] / 100 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: LUBB_EASE }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-[#F4EFE8]/55"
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
      className="relative overflow-hidden border-b border-[#2A282B] bg-[#111112] py-24 text-[#F4EFE8] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dark-ambient opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Section Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] tabular-nums text-[#B06C7A]">
              02. Our Services
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4EFE8]"
            >
              Four disciplines. One integrated system.
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="lubb-copy max-w-md text-sm leading-relaxed text-[#A9A29B]">
              Every capability is designed to reinforce the others—turning strategic clarity into high-craft experiences, resilient software, and compounding demand.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 border-b border-[#F4EFE8]/25 pb-1 text-sm font-medium text-[#F4EFE8] transition-colors hover:border-[#B06C7A] hover:text-[#B06C7A]"
            >
              <span>Explore All Services</span>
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
                className="group flex flex-col justify-between rounded-2xl border border-[#2A282B] bg-[#19181A] p-6 transition-colors duration-200 hover:border-[#B49A70]/45 sm:p-7"
              >
                {/* Header & Description */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#B49A70]">
                      {card.number}
                    </span>
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#A9A29B] transition-colors group-hover:text-[#F4EFE8]"
                    >
                      <span>{card.cta}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#B49A70] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F4EFE8] sm:text-[1.75rem]">
                    {card.title}
                  </h3>

                  <p className="lubb-copy mt-2 max-w-lg text-sm leading-relaxed text-[#A9A29B]">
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
