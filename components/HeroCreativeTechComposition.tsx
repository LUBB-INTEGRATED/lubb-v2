'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import ResilientImage from './ResilientImage';

export type DisciplineKey = 'brand' | 'web' | 'product' | 'ai';

export interface HeroDisciplineMeta {
  key: DisciplineKey;
  index: string;
  label: string;
  shortLabel: string;
  href: string;
}

export const HERO_DISCIPLINES: HeroDisciplineMeta[] = [
  {
    key: 'brand',
    index: '01',
    label: 'Brand Identity',
    shortLabel: 'Brand',
    href: '/work/brand-identity-and-editorial-flagship-concept',
  },
  {
    key: 'web',
    index: '02',
    label: 'Digital Experiences',
    shortLabel: 'Web',
    href: '/work/luxury-digital-flagship-and-commerce-concept',
  },
  {
    key: 'product',
    index: '03',
    label: 'Digital Products',
    shortLabel: 'Product',
    href: '/work/enterprise-web-platform-and-analytics-concept',
  },
  {
    key: 'ai',
    index: '04',
    label: 'Artificial Intelligence',
    shortLabel: 'AI',
    href: '/work/ai-agent-and-workflow-automation-concept',
  },
];

const PRODUCT_VIEWS = {
  operations: {
    caption: 'Workflow Throughput · Concept',
    primaryMetric: '98.4%',
    primaryLabel: 'SLA Adherence',
    secondaryMetric: '1.8s',
    secondaryLabel: 'Median Sync',
    path: 'M 0 64 C 34 60, 52 52, 86 44 C 120 36, 148 39, 182 26 C 216 14, 244 20, 280 10',
    area: 'M 0 64 C 34 60, 52 52, 86 44 C 120 36, 148 39, 182 26 C 216 14, 244 20, 280 10 L 280 82 L 0 82 Z',
    points: [
      { cx: 86, cy: 44 },
      { cx: 182, cy: 26 },
      { cx: 280, cy: 10 },
    ],
  },
  growth: {
    caption: 'Organic Reach · Concept',
    primaryMetric: '3.4×',
    primaryLabel: 'Qualified Pipeline',
    secondaryMetric: 'KSA · NL',
    secondaryLabel: 'Active Regions',
    path: 'M 0 70 C 38 66, 62 58, 96 49 C 132 40, 160 28, 198 22 C 232 16, 252 12, 280 6',
    area: 'M 0 70 C 38 66, 62 58, 96 49 C 132 40, 160 28, 198 22 C 232 16, 252 12, 280 6 L 280 82 L 0 82 Z',
    points: [
      { cx: 96, cy: 49 },
      { cx: 198, cy: 22 },
      { cx: 280, cy: 6 },
    ],
  },
} as const;

const AI_WORKFLOW_STEPS = [
  {
    id: 'context',
    step: '01',
    title: 'Context Retrieval',
    detail: 'Reads inquiry, market (KSA / NL), and internal service catalog.',
  },
  {
    id: 'scope',
    step: '02',
    title: 'Scope Architecture',
    detail: 'Drafts phased brand, web, and automation deliverables.',
  },
  {
    id: 'sync',
    step: '03',
    title: 'CRM & Team Handoff',
    detail: 'Routes structured brief to creative & engineering leads.',
  },
] as const;

interface HeroCreativeTechCompositionProps {
  focusedDiscipline: DisciplineKey | null;
  onFocusDiscipline: (key: DisciplineKey | null) => void;
}

function BrandIdentityModule({
  isHighlighted,
  compact = false,
}: {
  isHighlighted: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden bg-[#141514] transition-colors duration-300 ${
        isHighlighted
          ? 'ring-1 ring-[#A6824A]/65'
          : 'ring-1 ring-[#A6824A]/20 hover:ring-[#A6824A]/45'
      } shadow-[0_24px_64px_rgba(0,0,0,0.68)]`}
    >
      <Link
        href="/work/brand-identity-and-editorial-flagship-concept"
        data-cursor="explore"
        className="block focus-visible:outline-none"
        aria-label="01 Brand Identity — View brand monograph demonstration concept"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#101111] ${
            compact ? 'aspect-[4/3]' : 'aspect-[4/5]'
          }`}
        >
          <ResilientImage
            src="/images/hero_brand_identity_1797284593673.jpg"
            alt="Deep burgundy cloth-bound brand monograph with antique gold foil geometric mark, cotton stationery, and brass scale bar"
            priority
            sizes="(max-width: 1024px) 100vw, 24vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            fallbackTitle="Brand Identity"
            fallbackAccent="burgundy"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101111]/75 via-transparent to-transparent"
          />
        </div>

        {/* Integrated Monograph Colour & Typography Specimen Strip */}
        <div className="border-t border-[#A6824A]/18 bg-[#121313] px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#A6824A] tabular-nums">
              01 BRAND IDENTITY
            </span>
            <ArrowUpRight
              className="h-3 w-3 text-[#A6824A]/75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            {/* Editorial Colour Study Swatches */}
            <div className="flex items-center gap-1" aria-label="Brand palette colour study">
              <span className="h-2.5 w-4 bg-[#5D1E21]" title="Deep Burgundy #5D1E21" />
              <span className="h-2.5 w-4 bg-[#154230]" title="Emerald #154230" />
              <span className="h-2.5 w-4 bg-[#A6824A]" title="Antique Gold #A6824A" />
              <span className="h-2.5 w-4 bg-[#E6E2DA]" title="Soft Cream #E6E2DA" />
            </div>
            <span className="font-serif text-[11px] italic text-[#E6E2DA]/72 whitespace-nowrap">
              Print · Identity · Type
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function DigitalExperienceBrowserModule({
  isHighlighted,
}: {
  isHighlighted: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden bg-[#121413] transition-colors duration-300 ${
        isHighlighted
          ? 'ring-1 ring-[#A6824A]/65'
          : 'ring-1 ring-[#A6824A]/22 hover:ring-[#A6824A]/45'
      } shadow-[0_28px_76px_rgba(0,0,0,0.72)]`}
    >
      {/* Restrained Architectural Browser Chrome */}
      <div className="flex items-center justify-between border-b border-[#A6824A]/18 bg-[#151716] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 bg-[#E6E2DA]/30" />
          <span className="h-1.5 w-1.5 bg-[#A6824A]/45" />
          <span className="h-1.5 w-1.5 bg-[#154230]" />
        </div>
        <span className="truncate font-mono text-[10px] tracking-[0.14em] text-[#E6E2DA]/55">
          noor-pavilion.concept / editorial-flagship
        </span>
        <span className="font-mono text-[9px] tracking-[0.18em] text-[#A6824A]/85 whitespace-nowrap">
          02 WEB
        </span>
      </div>

      {/* Live Contemporary Luxury Website Interface Viewport */}
      <Link
        href="/work/luxury-digital-flagship-and-commerce-concept"
        data-cursor="explore"
        aria-label="02 Digital Experiences — View flagship website demonstration concept"
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#101111]"
      >
        <ResilientImage
          src="/images/hero_editorial_pavilion_1797285444119.jpg"
          alt="Contemporary dark concrete and basalt pavilion over calm water illuminated with warm antique gold interior light"
          priority
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          fallbackTitle="Digital Experiences"
          fallbackAccent="emerald"
        />

        {/* Measured Contrast Scrim for Crisp In-Browser Interface Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101111]/88 via-[#101111]/25 to-[#101111]/55"
        />

        {/* In-Browser Live Website UI Layer */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
          {/* Mockup Site Navigation */}
          <div className="flex items-center justify-between border-b border-[#E6E2DA]/15 pb-2.5 text-[#E6E2DA]">
            <span className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#E6E2DA]">
              NOOR PAVILION
            </span>
            <div className="hidden items-center gap-4 font-sans text-[10px] tracking-[0.06em] text-[#E6E2DA]/70 sm:flex">
              <span>Residences</span>
              <span>Architecture</span>
              <span>Journal</span>
            </div>
            <span className="font-mono text-[9px] tracking-[0.16em] text-[#A6824A]">
              EN · AR
            </span>
          </div>

          {/* Mockup Site Hero Statement (offset right on desktop to clear Brand plate overlap) */}
          <div className="flex items-end justify-between gap-4 pl-0 lg:pl-14">
            <div className="max-w-xs">
              <p className="font-mono text-[9px] tracking-[0.18em] text-[#A6824A]">
                02 DIGITAL EXPERIENCES · CONCEPT
              </p>
              <p className="mt-1 font-serif text-xl font-light italic leading-[1.08] text-[#E6E2DA] sm:text-2xl">
                Spaces shaped by stillness &amp; light.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 border-b border-[#A6824A]/65 pb-0.5 font-mono text-[10px] tracking-[0.14em] text-[#E6E2DA] whitespace-nowrap">
              <span>VIEW</span>
              <ArrowUpRight className="h-3 w-3 text-[#A6824A]" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function DigitalProductsModule({
  isHighlighted,
}: {
  isHighlighted: boolean;
}) {
  const [view, setView] = useState<'operations' | 'growth'>('operations');
  const prefersReducedMotion = useReducedMotion();
  const data = PRODUCT_VIEWS[view];

  return (
    <div
      className={`relative overflow-hidden bg-[#131514] p-4 transition-colors duration-300 ${
        isHighlighted
          ? 'ring-1 ring-[#A6824A]/65'
          : 'ring-1 ring-[#A6824A]/22 hover:ring-[#A6824A]/45'
      } shadow-[0_26px_68px_rgba(0,0,0,0.74)]`}
    >
      {/* Top Bar: Discipline Label + Live Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A6824A]/18 pb-2.5">
        <Link
          href="/work/enterprise-web-platform-and-analytics-concept"
          className="group inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.14em] text-[#A6824A] hover:text-[#E6E2DA] whitespace-nowrap xl:text-[10px]"
        >
          <span>03 DIGITAL PRODUCTS</span>
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <div
          role="group"
          aria-label="Switch demonstration analytics view"
          className="flex items-center gap-0.5 bg-[#101111] p-0.5"
        >
          {(['operations', 'growth'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setView(mode)}
              aria-pressed={view === mode}
              className={`px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap ${
                view === mode
                  ? 'bg-[#154230] text-[#E6E2DA]'
                  : 'text-[#E6E2DA]/52 hover:text-[#E6E2DA]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Live Tabular Metrics */}
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-display text-xl font-medium tracking-tight text-[#E6E2DA] tabular-nums">
            {data.primaryMetric}
          </p>
          <p className="font-mono text-[9px] tracking-[0.12em] text-[#E6E2DA]/55">
            {data.primaryLabel}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-sm font-medium text-[#A6824A] tabular-nums">
            {data.secondaryMetric}
          </p>
          <p className="font-mono text-[9px] tracking-[0.12em] text-[#E6E2DA]/55">
            {data.secondaryLabel}
          </p>
        </div>
      </div>

      {/* Precision Architectural SVG Data Visualization */}
      <div className="mt-3 border-t border-[#A6824A]/14 pt-2.5">
        <svg
          viewBox="0 0 280 82"
          className="h-[68px] w-full overflow-visible"
          role="img"
          aria-label={`Interactive software demonstration chart for ${data.caption}`}
        >
          <defs>
            <linearGradient id="lubbEmeraldChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#154230" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#154230" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Hairline Architectural Grid */}
          <line x1="0" y1="20" x2="280" y2="20" stroke="#A6824A" strokeOpacity="0.12" strokeWidth="1" />
          <line x1="0" y1="48" x2="280" y2="48" stroke="#A6824A" strokeOpacity="0.12" strokeWidth="1" />
          <line x1="0" y1="76" x2="280" y2="76" stroke="#A6824A" strokeOpacity="0.18" strokeWidth="1" />

          {/* Area Fill */}
          <motion.path
            key={`area-${view}`}
            d={data.area}
            fill="url(#lubbEmeraldChartFill)"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Primary Spline Curve */}
          <motion.path
            key={`line-${view}`}
            d={data.path}
            fill="none"
            stroke="#A6824A"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0.15, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Precision Data Node Markers */}
          {data.points.map((pt, i) => (
            <g key={`${view}-${i}`}>
              <circle cx={pt.cx} cy={pt.cy} r="3.2" fill="#101111" stroke="#E6E2DA" strokeWidth="1.4" />
            </g>
          ))}
        </svg>

        <div className="mt-1.5 flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#E6E2DA]/45">
          <span>{data.caption.toUpperCase()}</span>
          <span>CUSTOM SOFTWARE</span>
        </div>
      </div>
    </div>
  );
}

function ArtificialIntelligenceModule({
  isHighlighted,
}: {
  isHighlighted: boolean;
}) {
  const [activeStep, setActiveStep] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || manualOverride) return;
    const interval = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % AI_WORKFLOW_STEPS.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, manualOverride]);

  const current = AI_WORKFLOW_STEPS[activeStep] ?? AI_WORKFLOW_STEPS[0];

  return (
    <div
      className={`relative overflow-hidden bg-[#111715] p-4 transition-colors duration-300 ${
        isHighlighted
          ? 'ring-1 ring-[#A6824A]/70'
          : 'ring-1 ring-[#154230] hover:ring-[#A6824A]/50'
      } shadow-[0_26px_68px_rgba(0,0,0,0.74)]`}
    >
      {/* Subtle Top Emerald-to-Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#154230] via-[#A6824A]/80 to-[#154230]"
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A6824A]/18 pb-2.5">
        <Link
          href="/work/ai-agent-and-workflow-automation-concept"
          className="group inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.14em] text-[#A6824A] hover:text-[#E6E2DA] whitespace-nowrap xl:text-[10px]"
        >
          <span>04 ARTIFICIAL INTELLIGENCE</span>
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        <span className="font-mono text-[9px] tracking-[0.12em] text-[#E6E2DA]/45 whitespace-nowrap">
          WORKFLOW
        </span>
      </div>

      {/* Grounded Executive Workflow Prompt */}
      <p className="mt-3 font-serif text-sm italic leading-snug text-[#E6E2DA]">
        “Qualify inbound project brief, propose architecture, and route regional leads.”
      </p>

      {/* Interactive 3-Step Grounded AI Orchestration Trace */}
      <div className="mt-3 space-y-1.5" role="tablist" aria-label="AI workflow steps">
        {AI_WORKFLOW_STEPS.map((item, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveStep(idx);
                setManualOverride(true);
              }}
              className={`flex w-full items-center justify-between gap-3 px-2.5 py-1.5 text-left transition-colors ${
                isActive
                  ? 'bg-[#154230]/55 text-[#E6E2DA]'
                  : 'bg-[#101111]/55 text-[#E6E2DA]/58 hover:text-[#E6E2DA]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    isActive ? 'text-[#A6824A]' : 'text-[#E6E2DA]/35'
                  }`}
                >
                  {item.step}
                </span>
                <span className="truncate text-[11px] font-medium">{item.title}</span>
              </span>
              <span
                className={`font-mono text-[9px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#A6824A]' : 'text-[#E6E2DA]/30'
                }`}
              >
                {isActive ? 'ACTIVE' : 'READY'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Structured Explanation */}
      <div className="mt-2.5 border-t border-[#A6824A]/16 pt-2">
        <AnimatePresence mode="wait">
          <motion.p
            key={current.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] leading-relaxed text-[#E6E2DA]/72"
          >
            {current.detail}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function HeroCreativeTechComposition({
  focusedDiscipline,
  onFocusDiscipline,
}: HeroCreativeTechCompositionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mobileTab, setMobileTab] = useState<DisciplineKey>('web');

  // Very subtle desktop pointer depth (compositor transform only, damped)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 26, mass: 0.7 });
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 26, mass: 0.7 });

  const focalX = useTransform(smoothX, [-1, 1], [-3, 3]);
  const focalY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const midX = useTransform(smoothX, [-1, 1], [6, -6]);
  const midY = useTransform(smoothY, [-1, 1], [4, -4]);
  const frontX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const frontY = useTransform(smoothY, [-1, 1], [5, -5]);

  // Controlled scroll transition
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollFocalY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const scrollFrontY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set((e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1);
      rawY.set((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* =====================================================================
          DESKTOP COHESIVE LAYERED COMPOSITION (lg and above)
          All 4 connected disciplines visible simultaneously as one tableau
         ===================================================================== */}
      <div className="relative hidden min-h-[550px] w-full lg:block xl:min-h-[590px]">
        {/* Unifying Architectural Registration Hairlines (visually binds all 4 planes) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-[#A6824A]/14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[34%] top-0 bottom-0 w-px bg-[#A6824A]/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[56%] h-px bg-[#A6824A]/12"
        />

        {/* LAYER 1 (Focal Center-Right): 02 DIGITAL EXPERIENCES — Browser Composition */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReducedMotion ? undefined : { y: scrollFocalY }}
          onMouseEnter={() => onFocusDiscipline('web')}
          onMouseLeave={() => onFocusDiscipline(null)}
          className="absolute right-0 top-[5%] z-10 w-[78%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: focalX, y: focalY }}>
            <DigitalExperienceBrowserModule isHighlighted={focusedDiscipline === 'web'} />
          </motion.div>
        </motion.div>

        {/* LAYER 2 (Upper-Left Interlocking Portrait): 01 BRAND IDENTITY */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReducedMotion ? undefined : { y: scrollFrontY }}
          onMouseEnter={() => onFocusDiscipline('brand')}
          onMouseLeave={() => onFocusDiscipline(null)}
          className="absolute left-0 top-0 z-20 w-[32%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: midX, y: midY }}>
            <BrandIdentityModule isHighlighted={focusedDiscipline === 'brand'} />
          </motion.div>
        </motion.div>

        {/* LAYER 3 (Lower-Left Interlocking Landscape): 03 DIGITAL PRODUCTS */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReducedMotion ? undefined : { y: scrollFrontY }}
          onMouseEnter={() => onFocusDiscipline('product')}
          onMouseLeave={() => onFocusDiscipline(null)}
          className="absolute bottom-0 left-[4%] z-30 w-[47%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: frontX, y: frontY }}>
            <DigitalProductsModule isHighlighted={focusedDiscipline === 'product'} />
          </motion.div>
        </motion.div>

        {/* LAYER 4 (Lower-Right Interlocking Module): 04 ARTIFICIAL INTELLIGENCE */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          style={prefersReducedMotion ? undefined : { y: scrollFrontY }}
          onMouseEnter={() => onFocusDiscipline('ai')}
          onMouseLeave={() => onFocusDiscipline(null)}
          className="absolute bottom-[3%] right-0 z-30 w-[46%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: midX, y: frontY }}>
            <ArtificialIntelligenceModule isHighlighted={focusedDiscipline === 'ai'} />
          </motion.div>
        </motion.div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET DEDICATED COMPOSITION (< lg)
          Purpose-built editorial showcase deck (not a shrunk desktop collage)
         ===================================================================== */}
      <div className="lg:hidden">
        {/* Clean 4-Discipline Segmented Hairline Bar (min-h 44px touch targets) */}
        <div
          role="tablist"
          aria-label="Explore LUBB Creative and Technology Disciplines"
          className="grid grid-cols-4 border-y border-[#A6824A]/22"
        >
          {HERO_DISCIPLINES.map((item) => {
            const active = mobileTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(item.key)}
                className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 px-1 py-2 text-center transition-colors ${
                  active ? 'text-[#E6E2DA]' : 'text-[#E6E2DA]/52 hover:text-[#E6E2DA]/80'
                }`}
              >
                <span className="font-mono text-[9px] tabular-nums text-[#A6824A]">
                  {item.index}
                </span>
                <span className="text-[11px] font-medium whitespace-nowrap">
                  {item.shortLabel}
                </span>
                {active && (
                  <motion.span
                    layoutId="mobile-hero-tab-line"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#A6824A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Full-Width Tailored Mobile Showcase Frame */}
        <div className="mt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileTab}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {mobileTab === 'brand' && <BrandIdentityModule isHighlighted compact />}
              {mobileTab === 'web' && <DigitalExperienceBrowserModule isHighlighted />}
              {mobileTab === 'product' && <DigitalProductsModule isHighlighted />}
              {mobileTab === 'ai' && <ArtificialIntelligenceModule isHighlighted />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tablet Secondary Row: Surface Complementary Tech + Creative Context Side-by-Side */}
        <div className="mt-4 hidden gap-4 sm:grid sm:grid-cols-2">
          {mobileTab !== 'product' && <DigitalProductsModule isHighlighted={false} />}
          {mobileTab !== 'ai' && <ArtificialIntelligenceModule isHighlighted={false} />}
          {(mobileTab === 'product' || mobileTab === 'ai') && (
            <BrandIdentityModule isHighlighted={false} compact />
          )}
        </div>
      </div>
    </div>
  );
}
