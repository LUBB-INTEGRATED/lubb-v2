'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  AI_CAPABILITY_LIST,
  AI_WORKFLOW_BLUEPRINTS,
} from '@/lib/site-data';
import MagneticButton from './MagneticButton';

const NODE_COORDS = [
  { x: 110, y: 120 },
  { x: 370, y: 68 },
  { x: 630, y: 152 },
  { x: 890, y: 96 },
];

const SIGNAL_PATH =
  'M 110 120 C 210 120, 260 68, 370 68 C 480 68, 520 152, 630 152 C 740 152, 790 96, 890 96';

export default function AIAutomationSection() {
  const [selectedId, setSelectedId] = useState(AI_WORKFLOW_BLUEPRINTS[0].id);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const currentBlueprint =
    AI_WORKFLOW_BLUEPRINTS.find((w) => w.id === selectedId) ||
    AI_WORKFLOW_BLUEPRINTS[0];

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveNodeIndex((prev) => (prev + 1) % 4);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [selectedId, isPaused, prefersReducedMotion]);

  const handleSelectBlueprint = (id: string) => {
    setSelectedId(id);
    setActiveNodeIndex(0);
  };

  const activeNode = currentBlueprint.nodes[activeNodeIndex] || currentBlueprint.nodes[0];

  return (
    <section
      id="ai-automation"
      aria-labelledby="ai-automation-heading"
      className="relative overflow-hidden border-b border-[#A6824A]/22 lubb-gradient-dark-emerald py-28 md:py-36"
    >
      {/* Pure Deep Emerald Atmospheric Depth & Dithered Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-75"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top Monumental Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              04 / APPLIED INTELLIGENCE &amp; ORCHESTRATION
            </p>
            <h2
              id="ai-automation-heading"
              className="mt-4 text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[1.01] tracking-[-0.025em] text-[#E6E2DA]"
            >
              <span className="font-display font-medium">Make Your Business</span>{' '}
              <span className="font-serif font-light italic lubb-gradient-antique-gold-text">
                Work Smarter.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="lubb-dark-copy text-base leading-relaxed text-[#E6E2DA]/80">
              Beyond traditional digital solutions, we architect intelligent systems that automate operational bottlenecks, connect business tools cleanly, and keep human oversight at every critical decision gate.
            </p>
          </div>
        </div>

        {/* Unboxed Architectural Blueprint Selector Bar */}
        <div className="mt-14 flex flex-col gap-6 border-y border-[#A6824A]/25 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Interactive AI Workflow Blueprints"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {AI_WORKFLOW_BLUEPRINTS.map((workflow, idx) => {
              const active = workflow.id === selectedId;
              return (
                <button
                  key={workflow.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectBlueprint(workflow.id)}
                  className={`group relative pb-1.5 text-left transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#E6E2DA]'
                      : 'text-[#E6E2DA]/55 hover:text-[#E6E2DA]'
                  }`}
                >
                  <span className="mr-2 font-mono text-[11px] tabular-nums text-[#A6824A]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-sm font-medium tracking-tight md:text-base">
                    {workflow.title}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="ai-blueprint-underline"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#A6824A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume workflow signal' : 'Pause workflow signal'}
            className="inline-flex items-center gap-2 self-start border border-[#A6824A]/35 bg-[#101111]/70 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#E6E2DA]/80 transition-colors hover:border-[#A6824A] hover:text-[#A6824A] lg:self-auto"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
            )}
            <span>{isPaused ? 'RESUME FLOW' : 'PAUSE FLOW'}</span>
          </button>
        </div>

        {/* Live Interactive Architectural Signal Schematic Stage */}
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 8-Col Live Curved Signal Diagram */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden border border-[#A6824A]/28 bg-[#0e100f]/88 p-6 backdrop-blur-sm md:p-8">
              {/* Precision Coordinate Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A6824A]/18 pb-4 font-mono text-[11px] tracking-[0.16em]">
                <span className="text-[#A6824A]">
                  SCHEMATIC · {currentBlueprint.title.toUpperCase()}
                </span>
                <span className="text-[#E6E2DA]/50">
                  ACTIVE STAGE 0{activeNodeIndex + 1} / 04
                </span>
              </div>

              {/* Interactive SVG Signal Bus (Desktop & Tablet) */}
              <div className="relative mt-6 hidden sm:block">
                <svg
                  viewBox="0 0 1000 225"
                  className="h-auto w-full"
                  role="img"
                  aria-label={`${currentBlueprint.title} four-stage connected workflow schematic`}
                >
                  {/* Subtle Architectural Grid Lines */}
                  {[45, 110, 175].map((y) => (
                    <line
                      key={y}
                      x1="24"
                      y1={y}
                      x2="976"
                      y2={y}
                      stroke="rgba(230,226,218,0.06)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Base Hairline Bus */}
                  <path
                    d={SIGNAL_PATH}
                    fill="none"
                    stroke="rgba(166,130,74,0.28)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />

                  {/* Animated Progress Signal Beam */}
                  <motion.path
                    d={SIGNAL_PATH}
                    fill="none"
                    stroke="#A6824A"
                    strokeWidth="2"
                    initial={{ pathLength: 0.05 }}
                    animate={{ pathLength: (activeNodeIndex + 0.12) / 3.12 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Interactive Architectural Nodes */}
                  {NODE_COORDS.map((coord, idx) => {
                    const node = currentBlueprint.nodes[idx];
                    const isFocused = idx === activeNodeIndex;
                    const isReached = idx <= activeNodeIndex;

                    return (
                      <g
                        key={node.step}
                        className="cursor-pointer"
                        onClick={() => {
                          setActiveNodeIndex(idx);
                          setIsPaused(true);
                        }}
                      >
                        {/* Outer Calibration Ring */}
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r={isFocused ? 28 : 19}
                          fill={isFocused ? 'rgba(21,66,48,0.45)' : 'rgba(16,17,17,0.85)'}
                          stroke={isFocused ? '#A6824A' : 'rgba(166,130,74,0.38)'}
                          strokeWidth={isFocused ? '1.5' : '1'}
                        />
                        {/* Inner Core */}
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r={isFocused ? 5.5 : 3.5}
                          fill={isReached ? '#A6824A' : '#326044'}
                        />
                        {/* Stage Number */}
                        <text
                          x={coord.x}
                          y={coord.y - 38}
                          textAnchor="middle"
                          fill={isFocused ? '#A6824A' : 'rgba(230,226,218,0.55)'}
                          fontSize="11"
                          fontFamily="IBM Plex Mono, monospace"
                          letterSpacing="2"
                        >
                          {node.step}
                        </text>
                        {/* Node Label */}
                        <text
                          x={coord.x}
                          y={coord.y + 48}
                          textAnchor="middle"
                          fill={isFocused ? '#E6E2DA' : 'rgba(230,226,218,0.72)'}
                          fontSize="13.5"
                          fontFamily="Syne, sans-serif"
                          fontWeight={isFocused ? '600' : '400'}
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Clean Interactive Stage Buttons (Accessible & Touch-Ready on all viewports) */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#A6824A]/18 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                {currentBlueprint.nodes.map((node, idx) => {
                  const isFocused = idx === activeNodeIndex;
                  return (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => {
                        setActiveNodeIndex(idx);
                        setIsPaused(true);
                      }}
                      className={`border-t pt-3.5 text-left transition-colors ${
                        isFocused
                          ? 'border-[#A6824A] text-[#E6E2DA]'
                          : 'border-[#E6E2DA]/15 text-[#E6E2DA]/60 hover:border-[#A6824A]/60 hover:text-[#E6E2DA]'
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#A6824A]">
                        STAGE {node.step}
                      </span>
                      <span className="mt-1 block font-display text-sm font-medium">
                        {node.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#E6E2DA]/62">
                        {node.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4-Col Focused Node Readout & Practical Business Use Cases */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentBlueprint.id}-${activeNode.step}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[#A6824A]/35 pt-6"
              >
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#A6824A]">
                  FOCUSED NODE · {activeNode.step}
                </p>
                <h3 className="mt-3 font-serif text-3xl italic text-[#E6E2DA]">
                  {activeNode.label}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#E6E2DA]/88">
                  {activeNode.detail}
                </p>
                <p className="lubb-dark-copy mt-4 text-sm leading-relaxed text-[#E6E2DA]/72">
                  {currentBlueprint.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="border-t border-[#A6824A]/20 pt-6">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#A6824A]">
                PRACTICAL APPLICATIONS
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#E6E2DA]/78">
                {currentBlueprint.practicalUseCases.map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-mono text-[11px] tabular-nums text-[#A6824A]">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <MagneticButton>
                <Link
                  href="/services/ai-and-automation"
                  className="inline-flex items-center gap-2.5 border border-[#A6824A] bg-[#154230] px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[#E6E2DA] transition-colors hover:bg-[#1e5a42] whitespace-nowrap"
                >
                  <span>EXPLORE AI SOLUTIONS</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Unboxed 8-Capability Architectural Index */}
        <div className="mt-16 border-t border-[#A6824A]/22 pt-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 md:grid-cols-4">
            {AI_CAPABILITY_LIST.map((capability, idx) => (
              <div key={capability} className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tabular-nums text-[#A6824A]/85">
                  0{idx + 1}
                </span>
                <span className="font-display text-sm font-medium text-[#E6E2DA]/88">
                  {capability}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
