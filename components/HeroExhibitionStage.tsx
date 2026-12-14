'use client';

import { useEffect, useRef } from 'react';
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

export interface ExhibitionPlate {
  id: string;
  index: string;
  discipline: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  alt: string;
  accent: 'emerald' | 'burgundy' | 'gold';
  aspectHint: 'landscape' | 'portrait';
  demonstrationLabel: string;
}

export const EXHIBITION_PLATES: ExhibitionPlate[] = [
  {
    id: 'web-flagships',
    index: '01',
    discipline: 'Flagship Websites',
    shortLabel: 'Websites',
    title: 'Editorial & Commerce Web Architecture',
    subtitle: 'High-conversion digital flagships engineered for speed, poise, and search authority.',
    href: '/work/luxury-digital-flagship-and-commerce-concept',
    image: '/images/hero_web_flagship_1797284592691.jpg',
    alt: 'Minimalist luxury architectural website mockup displayed on an ultra-thin dark studio monitor with emerald lighting',
    accent: 'emerald',
    aspectHint: 'landscape',
    demonstrationLabel: 'Demonstration Concept · Web Experience',
  },
  {
    id: 'brand-systems',
    index: '02',
    discipline: 'Brand Systems',
    shortLabel: 'Branding',
    title: 'Identity, Monograph & Visual Direction',
    subtitle: 'Cohesive verbal and visual identities built to endure across physical and digital touchpoints.',
    href: '/work/brand-identity-and-editorial-flagship-concept',
    image: '/images/hero_brand_identity_1797284593673.jpg',
    alt: 'Deep burgundy linen brand monograph with antique gold geometric foil mark and cotton stationery system on dark stone',
    accent: 'burgundy',
    aspectHint: 'portrait',
    demonstrationLabel: 'Demonstration Concept · Brand Identity',
  },
  {
    id: 'applied-ai',
    index: '03',
    discipline: 'Applied AI',
    shortLabel: 'AI Systems',
    title: 'Intelligent Workflows & Decision Routing',
    subtitle: 'Custom AI assistants, grounded retrieval, and business automation tailored to live operations.',
    href: '/work/ai-agent-and-workflow-automation-concept',
    image: '/images/hero_ai_intelligence_1797284593869.jpg',
    alt: 'Frameless obsidian glass spatial interface visualizing AI orchestration pathways in antique gold and emerald',
    accent: 'gold',
    aspectHint: 'landscape',
    demonstrationLabel: 'Demonstration Concept · AI Automation',
  },
  {
    id: 'digital-products',
    index: '04',
    discipline: 'Digital Products',
    shortLabel: 'Products',
    title: 'Custom Platforms & Mobile Interfaces',
    subtitle: 'Bespoke web applications, client portals, and tactile mobile experiences built end to end.',
    href: '/work/enterprise-web-platform-and-analytics-concept',
    image: '/images/hero_mobile_commerce_1797284595975.jpg',
    alt: 'Matte black mobile device displaying an emerald and soft cream luxury digital commerce interface beside brushed brass',
    accent: 'emerald',
    aspectHint: 'portrait',
    demonstrationLabel: 'Demonstration Concept · Digital Product',
  },
];

interface HeroExhibitionStageProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  onInteractStart: () => void;
  onInteractEnd: () => void;
}

export default function HeroExhibitionStage({
  activeIndex,
  onSelect,
  onInteractStart,
  onInteractEnd,
}: HeroExhibitionStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const activePlate = EXHIBITION_PLATES[activeIndex] ?? EXHIBITION_PLATES[0];
  const nextIndex = (activeIndex + 1) % EXHIBITION_PLATES.length;
  const nextPlate = EXHIBITION_PLATES[nextIndex];
  const thirdIndex = (activeIndex + 2) % EXHIBITION_PLATES.length;
  const thirdPlate = EXHIBITION_PLATES[thirdIndex];

  // Controlled cursor-responsive spatial depth (compositor transform only)
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothX = useSpring(rawPointerX, { stiffness: 110, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawPointerY, { stiffness: 110, damping: 24, mass: 0.6 });

  const primaryX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const primaryY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const companionX = useTransform(smoothX, [-1, 1], [14, -14]);
  const companionY = useTransform(smoothY, [-1, 1], [10, -10]);
  const microX = useTransform(smoothX, [-1, 1], [-10, 10]);

  // Controlled scroll parallax
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const scrollPrimaryY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const scrollCompanionY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      rawPointerX.set(nx);
      rawPointerY.set(ny);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReducedMotion, rawPointerX, rawPointerY]);

  return (
    <div
      ref={stageRef}
      onMouseEnter={onInteractStart}
      onMouseLeave={onInteractEnd}
      className="relative w-full"
    >
      {/* Multi-Plane Asymmetric Exhibition Composition */}
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end lg:gap-7">
        {/* Plane 1: Dominant Curated Exhibition Plate */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: primaryX,
                  y: scrollPrimaryY,
                }
          }
          className="relative z-10 md:col-span-9 lg:col-span-9"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { y: primaryY }}
            className="group relative"
          >
            {/* Unboxed Architectural Registration Ticks (print-monograph crop marks) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-2 z-20 h-3 w-3 border-l border-t border-[#A6824A]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-2 z-20 h-3 w-3 border-r border-t border-[#A6824A]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-3 w-3 border-b border-l border-[#A6824A]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 z-20 h-3 w-3 border-b border-r border-[#A6824A]/65"
            />

            <Link
              href={activePlate.href}
              data-cursor="explore"
              aria-label={`${activePlate.title} — ${activePlate.demonstrationLabel}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#141615] sm:aspect-[16/11]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.03 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.2 : 0.78,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative h-full w-full"
                >
                  <ResilientImage
                    src={activePlate.image}
                    alt={activePlate.alt}
                    priority
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    fallbackTitle={activePlate.title}
                    fallbackAccent={activePlate.accent}
                  />
                  {/* Subtle Darkroom Edge Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101111]/70 via-[#101111]/10 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Meaningful Minimal AI Signal Pathway Overlay (visible when Applied AI plate is active) */}
              <AnimatePresence>
                {activePlate.id === 'applied-ai' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-4 pt-10"
                  >
                    <div className="flex items-center justify-between gap-2 border-t border-[#A6824A]/35 pt-3 font-mono text-[10px] tracking-[0.14em] text-[#E6E2DA]/85">
                      <span>INGEST</span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[#A6824A]/20 via-[#A6824A] to-[#A6824A]/20" />
                      <span>REASON</span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[#154230] via-[#A6824A] to-[#154230]" />
                      <span>AUTOMATE</span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[#A6824A]/20 via-[#E6E2DA]/70 to-[#A6824A]/20" />
                      <span className="text-[#A6824A]">VERIFY</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>

            {/* Unboxed Editorial Plate Metadata Footer */}
            <div className="mt-4 flex flex-col gap-2 border-t border-[#A6824A]/22 pt-3.5 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#A6824A] tabular-nums">
                  {activePlate.index} / 04 · {activePlate.demonstrationLabel.toUpperCase()}
                </p>
                <p className="mt-1 font-serif text-lg italic text-[#E6E2DA] md:text-xl">
                  {activePlate.title}
                </p>
              </div>
              <Link
                href={activePlate.href}
                className="group/link inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#E6E2DA]/72 transition-colors hover:text-[#A6824A] whitespace-nowrap"
              >
                <span>VIEW CONCEPT</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#A6824A] transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Plane 2: Asymmetric Offset Companion Plates (Desktop Interactive Depth) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: companionX,
                  y: scrollCompanionY,
                }
          }
          className="hidden flex-col gap-6 md:col-span-3 md:flex lg:-mt-14"
        >
          {/* Next Plate Interactive Preview */}
          <motion.button
            type="button"
            style={prefersReducedMotion ? undefined : { y: companionY }}
            onClick={() => onSelect(nextIndex)}
            data-cursor="inspect"
            aria-label={`Preview next discipline: ${nextPlate.discipline}`}
            className="group relative text-left"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151716]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={nextPlate.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.06 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { clipPath: 'inset(100% 0% 0% 0%)' }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.18 : 0.65,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative h-full w-full"
                >
                  <ResilientImage
                    src={nextPlate.image}
                    alt={nextPlate.alt}
                    sizes="22vw"
                    className="lubb-darkroom-media object-cover group-hover:scale-105"
                    fallbackTitle={nextPlate.discipline}
                    fallbackAccent={nextPlate.accent}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101111]/65 via-transparent to-transparent"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2 border-t border-[#A6824A]/20 pt-2">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#E6E2DA]/65 transition-colors group-hover:text-[#A6824A] whitespace-nowrap">
                NEXT · {nextPlate.index}
              </span>
              <span className="truncate font-serif text-sm italic text-[#E6E2DA]/85 transition-colors group-hover:text-[#E6E2DA]">
                {nextPlate.discipline}
              </span>
            </div>
          </motion.button>

          {/* Subtle Third Plate Micro-Preview (Creates 3-plane Exhibition Rhythm) */}
          <motion.button
            type="button"
            style={prefersReducedMotion ? undefined : { x: microX }}
            onClick={() => onSelect(thirdIndex)}
            aria-label={`Jump to discipline: ${thirdPlate.discipline}`}
            className="group hidden items-center gap-3 border-t border-[#A6824A]/18 pt-3 text-left lg:flex"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-[#151716]">
              <ResilientImage
                src={thirdPlate.image}
                alt={thirdPlate.alt}
                sizes="64px"
                className="lubb-darkroom-media object-cover group-hover:scale-110"
                fallbackAccent={thirdPlate.accent}
              />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#A6824A]/75 tabular-nums">
                {thirdPlate.index}
              </p>
              <p className="truncate text-xs font-medium text-[#E6E2DA]/70 transition-colors group-hover:text-[#E6E2DA]">
                {thirdPlate.discipline}
              </p>
            </div>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
