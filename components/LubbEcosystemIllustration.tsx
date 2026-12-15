'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export type EcosystemCapabilityId =
  | 'branding'
  | 'websites'
  | 'software'
  | 'ai'
  | 'marketing'
  | 'infrastructure';

export interface EcosystemCapability {
  id: EcosystemCapabilityId;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  href: string;
  conduitPath: string;
}

export const ECOSYSTEM_CAPABILITIES: EcosystemCapability[] = [
  {
    id: 'branding',
    index: '01',
    title: 'Branding & Design',
    shortTitle: 'Branding',
    summary: 'Identity systems, typography, colour architecture, and tactile brand direction.',
    href: '/services/design-and-branding',
    conduitPath: 'M 178 122 L 246 122 L 246 254 L 318 274',
  },
  {
    id: 'websites',
    index: '02',
    title: 'Websites & Digital Experiences',
    shortTitle: 'Websites',
    summary: 'Editorial flagship websites, responsive layouts, and conversion-focused digital presence.',
    href: '/services/website-design-and-development',
    conduitPath: 'M 426 140 L 426 226 L 388 260',
  },
  {
    id: 'software',
    index: '03',
    title: 'Software & Applications',
    shortTitle: 'Software',
    summary: 'Bespoke business dashboards, structured operational tools, and scalable web apps.',
    href: '/services/custom-software-and-web-applications',
    conduitPath: 'M 526 252 L 466 252 L 466 286 L 414 286',
  },
  {
    id: 'ai',
    index: '04',
    title: 'AI & Automation',
    shortTitle: 'AI & Auto',
    summary: 'Intelligent assistants, grounded retrieval, and automated business workflows.',
    href: '/services/ai-and-automation',
    conduitPath: 'M 492 436 L 440 436 L 440 322 L 404 314',
  },
  {
    id: 'marketing',
    index: '05',
    title: 'Marketing & Growth',
    shortTitle: 'Growth',
    summary: 'International SEO, measurable campaigns, audience intelligence, and pipeline momentum.',
    href: '/services/digital-marketing-and-seo',
    conduitPath: 'M 322 444 L 322 384 L 344 338',
  },
  {
    id: 'infrastructure',
    index: '06',
    title: 'Digital Infrastructure',
    shortTitle: 'Infrastructure',
    summary: 'Connected cloud systems, API integrations, reliability, and security foundations.',
    href: '/services/digital-infrastructure',
    conduitPath: 'M 186 334 L 248 334 L 248 304 L 306 304',
  },
];

const NARRATIVE_PHASES = [
  { id: 'core', index: 'I', label: 'The Core' },
  { id: 'capabilities', index: 'II', label: 'Capabilities' },
  { id: 'connection', index: 'III', label: 'Connection' },
  { id: 'growth', index: 'IV', label: 'Growth' },
] as const;

export default function LubbEcosystemIllustration() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<EcosystemCapabilityId | null>(null);
  const [activePhase, setActivePhase] = useState(0);

  const navigateTo = (href: string) => {
    router.push(href);
  };

  const handleSvgKeyDown = (e: React.KeyboardEvent, href: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      router.push(href);
    }
  };

  // Mirrors the 16s CSS choreography quietly for the editorial phase legend (4s per chapter)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActivePhase((prev) => (prev + 1) % NARRATIVE_PHASES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const inspectedCapability = hoveredId
    ? ECOSYSTEM_CAPABILITIES.find((c) => c.id === hoveredId) ?? null
    : null;

  return (
    <div className="relative w-full">
      {/* =====================================================================
          DESKTOP ARCHITECTURAL ECOSYSTEM ILLUSTRATION (lg and above)
          Original custom SVG + CSS 16s 4-phase seamless narrative
         ===================================================================== */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block"
      >
        <div className="relative w-full">
          <svg
            viewBox="0 0 720 590"
            className="h-auto w-full select-none overflow-visible"
            role="img"
            aria-label="The LUBB Business Ecosystem: a central architectural business core connected to six capabilities — Branding and Design, Websites and Digital Experiences, Software and Applications, AI and Automation, Marketing and Growth, and Digital Infrastructure"
          >
            <defs>
              {/* Subtle Emerald Ecosystem Depth Radial */}
              <radialGradient id="lubbEcoDepth" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#154230" stopOpacity="0.46" />
                <stop offset="56%" stopColor="#154230" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#101111" stopOpacity="0" />
              </radialGradient>

              {/* Antique Gold Metallic Accent */}
              <linearGradient id="lubbGoldLine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A6824A" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#E6E2DA" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#A6824A" stopOpacity="0.85" />
              </linearGradient>

              {/* Emerald Architectural Face */}
              <linearGradient id="lubbEmeraldFace" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#265B43" />
                <stop offset="100%" stopColor="#154230" />
              </linearGradient>

              {/* Burgundy Selective Creative Face */}
              <linearGradient id="lubbBurgundyFace" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6D2428" />
                <stop offset="100%" stopColor="#4A1719" />
              </linearGradient>

              {/* Software Spline Area Fill */}
              <linearGradient id="lubbChartArea" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#265B43" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#154230" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* ── SUBTLE ARCHITECTURAL COORDINATE BED ── */}
            <circle cx="360" cy="295" r="245" fill="url(#lubbEcoDepth)" />
            <circle
              cx="360"
              cy="295"
              r="186"
              fill="none"
              stroke="#A6824A"
              strokeOpacity="0.1"
              strokeWidth="0.75"
              strokeDasharray="3 6"
            />
            <circle
              cx="360"
              cy="295"
              r="98"
              fill="none"
              stroke="#A6824A"
              strokeOpacity="0.16"
              strokeWidth="0.75"
            />
            {/* Quiet Isometric Architectural Reference Axes */}
            <line
              x1="196"
              y1="295"
              x2="524"
              y2="295"
              stroke="#A6824A"
              strokeOpacity="0.08"
              strokeWidth="0.75"
            />
            <line
              x1="360"
              y1="158"
              x2="360"
              y2="432"
              stroke="#A6824A"
              strokeOpacity="0.08"
              strokeWidth="0.75"
            />

            {/* ── PHASE 3: MEANINGFUL CONNECTION CONDUITS TO CENTRAL BUSINESS CORE ── */}
            <g aria-hidden="true">
              {ECOSYSTEM_CAPABILITIES.map((cap, idx) => {
                const isFocused = hoveredId === cap.id;
                const isDimmed = hoveredId !== null && hoveredId !== cap.id;
                return (
                  <g key={`conduit-${cap.id}`}>
                    {/* Static Structural Foundation Track */}
                    <path
                      d={cap.conduitPath}
                      fill="none"
                      stroke={isFocused ? '#A6824A' : '#265B43'}
                      strokeOpacity={isFocused ? 0.85 : isDimmed ? 0.14 : 0.34}
                      strokeWidth={isFocused ? 1.5 : 1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all duration-300"
                    />
                    {/* Animated Phase 3 Integration Signal Flow */}
                    <path
                      d={cap.conduitPath}
                      fill="none"
                      stroke="url(#lubbGoldLine)"
                      strokeWidth={isFocused ? 1.8 : 1.25}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lubb-eco-conduit-flow"
                      style={{
                        animationDelay: `${idx * 0.28}s`,
                        opacity: isDimmed ? 0.12 : undefined,
                      }}
                    />
                  </g>
                );
              })}
            </g>

            {/* ── PHASE 1 & PHASE 4: CENTRAL ARCHITECTURAL BUSINESS CORE ("LUBB" / لُبّ) ── */}
            <g aria-label="Central LUBB Business Core">
              {/* Phase 4 Expansion / Growth Halo */}
              <circle
                cx="360"
                cy="295"
                r="74"
                fill="none"
                stroke="#265B43"
                strokeWidth="1.2"
                className="lubb-eco-growth-ring"
              />
              <circle
                cx="360"
                cy="295"
                r="58"
                fill="none"
                stroke="#A6824A"
                strokeOpacity="0.4"
                strokeWidth="0.85"
                className="lubb-eco-growth-ring"
                style={{ animationDelay: '0.35s' }}
              />

              {/* Phase 4 Upward Growth Axis Above Core */}
              <g className="lubb-eco-growth-rise">
                <line
                  x1="360"
                  y1="252"
                  x2="360"
                  y2="206"
                  stroke="url(#lubbGoldLine)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 353 214 L 360 205 L 367 214"
                  fill="none"
                  stroke="#A6824A"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Architectural Isometric Modular Core */}
              <g className="lubb-eco-core-pulse">
                {/* Base Foundation Plinth */}
                <polygon
                  points="360,342 418,313 360,284 302,313"
                  fill="#141716"
                  stroke="#A6824A"
                  strokeOpacity="0.34"
                  strokeWidth="0.9"
                />
                {/* Left Vertical Structural Wall */}
                <polygon
                  points="302,295 360,324 360,342 302,313"
                  fill="#0E2D21"
                  stroke="#265B43"
                  strokeOpacity="0.55"
                  strokeWidth="0.75"
                />
                {/* Right Vertical Structural Wall */}
                <polygon
                  points="418,295 360,324 360,342 418,313"
                  fill="#154230"
                  stroke="#265B43"
                  strokeOpacity="0.6"
                  strokeWidth="0.75"
                />
                {/* Main Emerald Modular Deck */}
                <polygon
                  points="360,266 418,295 360,324 302,295"
                  fill="url(#lubbEmeraldFace)"
                  stroke="#A6824A"
                  strokeOpacity="0.62"
                  strokeWidth="1"
                />
                {/* Inner Chamfered Sanctuary Ring */}
                <polygon
                  points="360,275 400,295 360,315 320,295"
                  fill="#101111"
                  fillOpacity="0.72"
                  stroke="#A6824A"
                  strokeOpacity="0.45"
                  strokeWidth="0.85"
                />
                {/* Innermost "Lubb" (Essence) Faceted Nucleus */}
                <polygon
                  points="360,263 375,278 360,293 345,278"
                  fill="#E6E2DA"
                  stroke="#A6824A"
                  strokeWidth="1.15"
                />
                <polygon
                  points="360,263 375,278 360,281"
                  fill="#A6824A"
                  fillOpacity="0.42"
                />
              </g>

              {/* Six Connection Socket Nodes on Core Perimeter */}
              {[
                [318, 274],
                [388, 260],
                [414, 286],
                [404, 314],
                [344, 338],
                [306, 304],
              ].map(([cx, cy], i) => (
                <circle
                  key={`socket-${i}`}
                  cx={cx}
                  cy={cy}
                  r="2.6"
                  fill="#101111"
                  stroke="#A6824A"
                  strokeWidth="1.2"
                />
              ))}

              {/* Core Architectural Caption */}
              <text
                x="360"
                y="362"
                textAnchor="middle"
                fill="#A6824A"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                letterSpacing="2.2"
              >
                LUBB · CORE
              </text>
              <text
                x="360"
                y="375"
                textAnchor="middle"
                fill="#E6E2DA"
                fillOpacity="0.48"
                fontFamily="var(--font-serif)"
                fontStyle="italic"
                fontSize="10.5"
              >
                Unified Business Objective
              </text>
            </g>

            {/* ── ELEMENT 01: BRANDING & DESIGN (Upper-Left, Monograph + Swatches, Burgundy Accent) ── */}
            <g
              role="link"
              tabIndex={0}
              onClick={() => navigateTo('/services/design-and-branding')}
              onKeyDown={(e) => handleSvgKeyDown(e, '/services/design-and-branding')}
              onMouseEnter={() => setHoveredId('branding')}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId('branding')}
              onBlur={() => setHoveredId(null)}
              aria-label="01 Branding and Design — Explore service"
              className="group cursor-pointer"
            >
              <g
                className="lubb-eco-cap-1 transition-opacity duration-300"
                style={{ opacity: hoveredId && hoveredId !== 'branding' ? 0.45 : 1 }}
              >
                {/* Fanning Tactile Colour Swatches */}
                <g className="lubb-eco-swatch">
                  <rect
                    x="126"
                    y="48"
                    width="44"
                    height="24"
                    fill="#E6E2DA"
                    stroke="#101111"
                    strokeWidth="1"
                  />
                  <rect
                    x="126"
                    y="75"
                    width="44"
                    height="24"
                    fill="#A6824A"
                    stroke="#101111"
                    strokeWidth="1"
                  />
                  <rect
                    x="126"
                    y="102"
                    width="44"
                    height="24"
                    fill="#154230"
                    stroke="#A6824A"
                    strokeOpacity="0.4"
                    strokeWidth="0.75"
                  />
                </g>

                {/* Deep Burgundy Brand Monograph Cover */}
                <rect
                  x="28"
                  y="36"
                  width="104"
                  height="118"
                  fill="url(#lubbBurgundyFace)"
                  stroke="#A6824A"
                  strokeOpacity={hoveredId === 'branding' ? 0.95 : 0.45}
                  strokeWidth={hoveredId === 'branding' ? 1.4 : 0.9}
                />
                {/* Spine Crease Line */}
                <line
                  x1="40"
                  y1="36"
                  x2="40"
                  y2="154"
                  stroke="#101111"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                {/* Editorial Serif Specimen "Aa" */}
                <text
                  x="56"
                  y="92"
                  fill="#E6E2DA"
                  fontFamily="var(--font-serif)"
                  fontStyle="italic"
                  fontSize="34"
                  fontWeight="300"
                >
                  Aa
                </text>
                {/* Geometric Foil Emblem */}
                <polygon
                  points="108,54 117,63 108,72 99,63"
                  fill="none"
                  stroke="#A6824A"
                  strokeWidth="1.1"
                />
                {/* Typography Grid Hairlines */}
                <line x1="56" y1="112" x2="116" y2="112" stroke="#E6E2DA" strokeOpacity="0.4" strokeWidth="1" />
                <line x1="56" y1="122" x2="100" y2="122" stroke="#A6824A" strokeOpacity="0.7" strokeWidth="1" />
                <line x1="56" y1="132" x2="88" y2="132" stroke="#E6E2DA" strokeOpacity="0.25" strokeWidth="1" />

                {/* Capability Label */}
                <text
                  x="28"
                  y="172"
                  fill="#A6824A"
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  01 BRANDING &amp; DESIGN
                </text>
              </g>
            </g>

            {/* ── ELEMENT 02: WEBSITES & DIGITAL EXPERIENCES (Upper-Right, Browser + Mobile) ── */}
            <g
              role="link"
              tabIndex={0}
              onClick={() => navigateTo('/services/website-design-and-development')}
              onKeyDown={(e) => handleSvgKeyDown(e, '/services/website-design-and-development')}
              onMouseEnter={() => setHoveredId('websites')}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId('websites')}
              onBlur={() => setHoveredId(null)}
              aria-label="02 Websites and Digital Experiences — Explore service"
              className="group cursor-pointer"
            >
              <g
                className="lubb-eco-cap-2 transition-opacity duration-300"
                style={{ opacity: hoveredId && hoveredId !== 'websites' ? 0.45 : 1 }}
              >
                {/* Architectural Browser Frame */}
                <rect
                  x="292"
                  y="20"
                  width="178"
                  height="104"
                  fill="#141615"
                  stroke="#A6824A"
                  strokeOpacity={hoveredId === 'websites' ? 0.95 : 0.35}
                  strokeWidth={hoveredId === 'websites' ? 1.4 : 0.9}
                />
                {/* Browser Top Bar */}
                <line x1="292" y1="36" x2="470" y2="36" stroke="#A6824A" strokeOpacity="0.22" strokeWidth="0.8" />
                <rect x="300" y="26" width="3.5" height="3.5" fill="#E6E2DA" fillOpacity="0.35" />
                <rect x="307" y="26" width="3.5" height="3.5" fill="#A6824A" fillOpacity="0.6" />
                <rect x="314" y="26" width="3.5" height="3.5" fill="#265B43" />
                <line x1="330" y1="28" x2="392" y2="28" stroke="#E6E2DA" strokeOpacity="0.2" strokeWidth="1.2" />

                {/* Editorial Website Content Inside Browser */}
                <rect
                  x="304"
                  y="46"
                  width="92"
                  height="46"
                  fill="url(#lubbEmeraldFace)"
                  className="lubb-eco-browser-mask"
                />
                <line x1="304" y1="104" x2="380" y2="104" stroke="#E6E2DA" strokeOpacity="0.5" strokeWidth="1.5" />
                <line x1="304" y1="112" x2="354" y2="112" stroke="#A6824A" strokeOpacity="0.7" strokeWidth="1" />
                <line x1="406" y1="54" x2="444" y2="54" stroke="#E6E2DA" strokeOpacity="0.65" strokeWidth="1.5" />
                <line x1="406" y1="64" x2="438" y2="64" stroke="#E6E2DA" strokeOpacity="0.3" strokeWidth="1" />
                <line x1="406" y1="72" x2="432" y2="72" stroke="#E6E2DA" strokeOpacity="0.25" strokeWidth="1" />

                {/* Overlapping Responsive Mobile Viewport */}
                <rect
                  x="448"
                  y="56"
                  width="50"
                  height="78"
                  fill="#101111"
                  stroke="#A6824A"
                  strokeOpacity={hoveredId === 'websites' ? 0.95 : 0.5}
                  strokeWidth="1"
                />
                <rect x="455" y="66" width="36" height="24" fill="#154230" className="lubb-eco-browser-mask" />
                <line x1="455" y1="100" x2="486" y2="100" stroke="#E6E2DA" strokeOpacity="0.55" strokeWidth="1.3" />
                <line x1="455" y1="108" x2="478" y2="108" stroke="#A6824A" strokeOpacity="0.75" strokeWidth="1" />
                <line x1="455" y1="116" x2="482" y2="116" stroke="#E6E2DA" strokeOpacity="0.28" strokeWidth="1" />

                {/* Capability Label */}
                <text
                  x="292"
                  y="144"
                  fill="#A6824A"
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  02 WEBSITES &amp; EXPERIENCES
                </text>
              </g>
            </g>

            {/* ── ELEMENT 03: SOFTWARE & APPLICATIONS (Mid-Right, Structured App + Live Chart) ── */}
            <g
              role="link"
              tabIndex={0}
              onClick={() => navigateTo('/services/custom-software-and-web-applications')}
              onKeyDown={(e) => handleSvgKeyDown(e, '/services/custom-software-and-web-applications')}
              onMouseEnter={() => setHoveredId('software')}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId('software')}
              onBlur={() => setHoveredId(null)}
              aria-label="03 Software and Applications — Explore service"
              className="group cursor-pointer"
            >
              <g
                className="lubb-eco-cap-3 transition-opacity duration-300"
                style={{ opacity: hoveredId && hoveredId !== 'software' ? 0.45 : 1 }}
              >
                {/* Application Container */}
                <rect
                  x="526"
                  y="180"
                  width="168"
                  height="110"
                  fill="#131615"
                  stroke="#A6824A"
                  strokeOpacity={hoveredId === 'software' ? 0.95 : 0.35}
                  strokeWidth={hoveredId === 'software' ? 1.4 : 0.9}
                />
                {/* Left Sidebar Rail */}
                <line x1="554" y1="180" x2="554" y2="290" stroke="#A6824A" strokeOpacity="0.2" strokeWidth="0.8" />
                <rect x="534" y="192" width="12" height="2" fill="#A6824A" />
                <rect x="534" y="202" width="10" height="2" fill="#E6E2DA" fillOpacity="0.35" />
                <rect x="534" y="212" width="12" height="2" fill="#E6E2DA" fillOpacity="0.35" />
                <rect x="534" y="222" width="8" height="2" fill="#265B43" />

                {/* Structured Metric Cells */}
                <rect x="564" y="190" width="54" height="24" fill="#101111" stroke="#A6824A" strokeOpacity="0.2" strokeWidth="0.7" />
                <line x1="570" y1="199" x2="594" y2="199" stroke="#E6E2DA" strokeOpacity="0.7" strokeWidth="1.5" />
                <line x1="570" y1="206" x2="606" y2="206" stroke="#A6824A" strokeOpacity="0.6" strokeWidth="1" />

                <rect x="626" y="190" width="58" height="24" fill="#101111" stroke="#A6824A" strokeOpacity="0.2" strokeWidth="0.7" />
                <line x1="632" y1="199" x2="660" y2="199" stroke="#E6E2DA" strokeOpacity="0.7" strokeWidth="1.5" />
                <line x1="632" y1="206" x2="672" y2="206" stroke="#265B43" strokeWidth="1.2" />

                {/* Data Grid + Live Spline Chart */}
                <line x1="564" y1="242" x2="684" y2="242" stroke="#A6824A" strokeOpacity="0.12" strokeWidth="0.7" />
                <line x1="564" y1="262" x2="684" y2="262" stroke="#A6824A" strokeOpacity="0.12" strokeWidth="0.7" />
                <line x1="564" y1="278" x2="684" y2="278" stroke="#A6824A" strokeOpacity="0.22" strokeWidth="0.7" />

                <path
                  d="M 564 274 C 584 270, 594 258, 614 252 C 632 247, 646 250, 660 236 C 670 228, 678 228, 684 224 L 684 278 L 564 278 Z"
                  fill="url(#lubbChartArea)"
                />
                <path
                  d="M 564 274 C 584 270, 594 258, 614 252 C 632 247, 646 250, 660 236 C 670 228, 678 228, 684 224"
                  fill="none"
                  stroke="#A6824A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="lubb-eco-chart-draw"
                />
                <circle cx="614" cy="252" r="2.2" fill="#101111" stroke="#E6E2DA" strokeWidth="1.1" />
                <circle cx="660" cy="236" r="2.2" fill="#101111" stroke="#E6E2DA" strokeWidth="1.1" />
                <circle cx="684" cy="224" r="2.5" fill="#A6824A" />

                {/* Capability Label */}
                <text
                  x="526"
                  y="307"
                  fill="#A6824A"
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  03 SOFTWARE &amp; APPS
                </text>
              </g>
            </g>

            {/* ── ELEMENT 04: AI & AUTOMATION (Lower-Right, Assistant Prompt + 3-Stage Workflow) ── */}
            <g
              role="link"
              tabIndex={0}
              onClick={() => navigateTo('/services/ai-and-automation')}
              onKeyDown={(e) => handleSvgKeyDown(e, '/services/ai-and-automation')}
              onMouseEnter={() => setHoveredId('ai')}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId('ai')}
              onBlur={() => setHoveredId(null)}
              aria-label="04 AI and Automation — Explore service"
              className="group cursor-pointer"
            >
              <g
                className="lubb-eco-cap-4 transition-opacity duration-300"
                style={{ opacity: hoveredId && hoveredId !== 'ai' ? 0.45 : 1 }}
              >
                {/* Left Assistant Prompt Interface */}
                <rect
                  x="492"
                  y="404"
                  width="92"
                  height="92"
                  fill="#111815"
                  stroke="#A6824A"
                  strokeOpacity={hoveredId === 'ai' ? 0.95 : 0.4}
                  strokeWidth={hoveredId === 'ai' ? 1.4 : 0.9}
                />
                {/* Prompt Emblem Diamond */}
                <polygon
                  points="508,420 513,425 508,430 503,425"
                  fill="#A6824A"
                />
                <line x1="520" y1="425" x2="572" y2="425" stroke="#E6E2DA" strokeOpacity="0.7" strokeWidth="1.3" />
                <line x1="504" y1="442" x2="570" y2="442" stroke="#E6E2DA" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="504" y1="452" x2="562" y2="452" stroke="#E6E2DA" strokeOpacity="0.28" strokeWidth="1" />
                <rect x="504" y="468" width="68" height="16" fill="#154230" fillOpacity="0.7" stroke="#A6824A" strokeOpacity="0.45" strokeWidth="0.75" />
                <line x1="512" y1="476" x2="554" y2="476" stroke="#E6E2DA" strokeOpacity="0.85" strokeWidth="1.2" />

                {/* Bridge from Assistant to Automated Actions */}
                <line x1="584" y1="450" x2="602" y2="450" stroke="#A6824A" strokeOpacity="0.65" strokeWidth="1" />

                {/* Right 3-Step Sequential Automated Workflow */}
                <g className="lubb-eco-ai-step-1">
                  <rect x="602" y="398" width="86" height="26" fill="#141816" stroke="#265B43" strokeWidth="0.9" />
                  <circle cx="613" cy="411" r="2.2" fill="#A6824A" />
                  <text x="622" y="414" fill="#E6E2DA" fontFamily="var(--font-mono)" fontSize="7.5" letterSpacing="1.2">
                    ANALYZE
                  </text>
                </g>
                <line x1="645" y1="424" x2="645" y2="436" stroke="#A6824A" strokeOpacity="0.45" strokeWidth="0.9" />

                <g className="lubb-eco-ai-step-2">
                  <rect x="602" y="436" width="86" height="26" fill="#154230" fillOpacity="0.65" stroke="#A6824A" strokeOpacity="0.65" strokeWidth="0.9" />
                  <circle cx="613" cy="449" r="2.2" fill="#E6E2DA" />
                  <text x="622" y="452" fill="#E6E2DA" fontFamily="var(--font-mono)" fontSize="7.5" letterSpacing="1.2">
                    ROUTE
                  </text>
                </g>
                <line x1="645" y1="462" x2="645" y2="474" stroke="#A6824A" strokeOpacity="0.45" strokeWidth="0.9" />

                <g className="lubb-eco-ai-step-3">
                  <rect x="602" y="474" width="86" height="26" fill="#141816" stroke="#265B43" strokeWidth="0.9" />
                  <circle cx="613" cy="487" r="2.2" fill="#A6824A" />
                  <text x="622" y="490" fill="#E6E2DA" fontFamily="var(--font-mono)" fontSize="7.5" letterSpacing="1.2">
                    EXECUTE
                  </text>
                </g>

                {/* Capability Label */}
                <text
                  x="492"
                  y="520"
                  fill="#A6824A"
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  04 AI &amp; AUTOMATION
                </text>
              </g>
            </g>

            {/* ── ELEMENT 05: MARKETING & GROWTH (Lower-Center-Left, Audience Arcs + Ascending Trajectory) ── */}
            <g
              role="link"
              tabIndex={0}
              onClick={() => navigateTo('/services/digital-marketing-and-seo')}
              onKeyDown={(e) => handleSvgKeyDown(e, '/services/digital-marketing-and-seo')}
              onMouseEnter={() => setHoveredId('marketing')}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId('marketing')}
              onBlur={() => setHoveredId(null)}
              aria-label="05 Marketing and Growth — Explore service"
              className="group cursor-pointer"
            >
              <g
                className="lubb-eco-cap-5 transition-opacity duration-300"
                style={{ opacity: hoveredId && hoveredId !== 'marketing' ? 0.45 : 1 }}
              >
                <rect
                  x="220"
                  y="444"
                  width="192"
                  height="96"
                  fill="#141615"
                  stroke="#A6824A"
                  strokeOpacity={hoveredId === 'marketing' ? 0.95 : 0.35}
                  strokeWidth={hoveredId === 'marketing' ? 1.4 : 0.9}
                />

                {/* Audience Reach Concentric Arcs (Left Side) */}
                <circle cx="258" cy="494" r="26" fill="none" stroke="#265B43" strokeOpacity="0.65" strokeWidth="0.9" />
                <circle cx="258" cy="494" r="16" fill="none" stroke="#A6824A" strokeOpacity="0.6" strokeWidth="0.9" />
                <circle cx="258" cy="494" r="5" fill="#154230" stroke="#E6E2DA" strokeWidth="1" />

                {/* Ascending Stepped Growth Columns (Right Side) */}
                <line x1="302" y1="524" x2="398" y2="524" stroke="#A6824A" strokeOpacity="0.28" strokeWidth="0.8" />
                <rect x="308" y="502" width="14" height="22" fill="#154230" className="lubb-eco-bar-rise" />
                <rect x="330" y="488" width="14" height="36" fill="#265B43" className="lubb-eco-bar-rise" style={{ animationDelay: '0.2s' }} />
                <rect x="352" y="474" width="14" height="50" fill="#265B43" className="lubb-eco-bar-rise" style={{ animationDelay: '0.4s' }} />
                <rect x="374" y="460" width="14" height="64" fill="#A6824A" fillOpacity="0.88" className="lubb-eco-bar-rise" style={{ animationDelay: '0.6s' }} />

                {/* Upward Trajectory Vector */}
                <path
                  d="M 304 494 L 336 478 L 364 468 L 392 452"
                  fill="none"
                  stroke="#E6E2DA"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
                <path
                  d="M 385 452 L 393 451 L 391 459"
                  fill="none"
                  stroke="#E6E2DA"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Capability Label */}
                <text
                  x="220"
                  y="558"
                  fill="#A6824A"
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  05 MARKETING &amp; GROWTH
                </text>
              </g>
            </g>

            {/* ── ELEMENT 06: DIGITAL INFRASTRUCTURE (Middle-Left, Stacked Cloud Strata + Security Shield) ── */}
            <g
              role="link"
              tabIndex={0}
              onClick={() => navigateTo('/services/digital-infrastructure')}
              onKeyDown={(e) => handleSvgKeyDown(e, '/services/digital-infrastructure')}
              onMouseEnter={() => setHoveredId('infrastructure')}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId('infrastructure')}
              onBlur={() => setHoveredId(null)}
              aria-label="06 Digital Infrastructure — Explore service"
              className="group cursor-pointer"
            >
              <g
                className="lubb-eco-cap-6 transition-opacity duration-300"
                style={{ opacity: hoveredId && hoveredId !== 'infrastructure' ? 0.45 : 1 }}
              >
                {/* Three Stacked Isometric Infrastructure Strata */}
                <g className="lubb-eco-infra-sync">
                  {/* Bottom Stratum */}
                  <polygon
                    points="106,386 178,360 106,334 34,360"
                    fill="#141716"
                    stroke="#A6824A"
                    strokeOpacity={hoveredId === 'infrastructure' ? 0.9 : 0.35}
                    strokeWidth="0.9"
                  />
                  {/* Middle Stratum */}
                  <polygon
                    points="106,364 178,338 106,312 34,338"
                    fill="#154230"
                    fillOpacity="0.65"
                    stroke="#A6824A"
                    strokeOpacity={hoveredId === 'infrastructure' ? 0.95 : 0.48}
                    strokeWidth="0.95"
                  />
                  {/* Top Stratum */}
                  <polygon
                    points="106,342 178,316 106,290 34,316"
                    fill="#121514"
                    stroke="#A6824A"
                    strokeOpacity={hoveredId === 'infrastructure' ? 0.95 : 0.55}
                    strokeWidth="1"
                  />
                </g>

                {/* Vertical Sync Conduits Between Strata */}
                <line x1="76" y1="322" x2="76" y2="366" stroke="#A6824A" strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="2 2" />
                <line x1="136" y1="322" x2="136" y2="366" stroke="#A6824A" strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="2 2" />

                {/* Geometric Security Shield Crown */}
                <path
                  d="M 106 268 L 122 274 L 122 290 C 122 301 114 309 106 314 C 98 309 90 301 90 290 L 90 274 Z"
                  fill="#154230"
                  stroke="#A6824A"
                  strokeWidth="1.15"
                />
                <path
                  d="M 100 291 L 104.5 295.5 L 113 286.5"
                  fill="none"
                  stroke="#E6E2DA"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Capability Label */}
                <text
                  x="26"
                  y="408"
                  fill="#A6824A"
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  06 DIGITAL INFRASTRUCTURE
                </text>
              </g>
            </g>
          </svg>

          {/* Quiet Editorial Narrative & Inspection Strip Below Desktop Illustration */}
          <div className="mt-2 flex items-center justify-between gap-6 border-t border-[#A6824A]/18 pt-3.5">
            {inspectedCapability ? (
              <div className="flex min-w-0 items-baseline gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#A6824A] whitespace-nowrap shrink-0 tabular-nums">
                  {inspectedCapability.index} · {inspectedCapability.title.toUpperCase()}
                </span>
                <span className="truncate text-xs text-[#E6E2DA]/72">
                  {inspectedCapability.summary}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.16em]">
                {NARRATIVE_PHASES.map((phase, i) => (
                  <span
                    key={phase.id}
                    className={`transition-colors duration-500 whitespace-nowrap ${
                      !prefersReducedMotion && activePhase === i
                        ? 'text-[#A6824A]'
                        : 'text-[#E6E2DA]/40'
                    }`}
                  >
                    {phase.index}. {phase.label.toUpperCase()}
                  </span>
                ))}
              </div>
            )}

            <span className="font-mono text-[10px] tracking-[0.16em] text-[#E6E2DA]/42 whitespace-nowrap shrink-0">
              SELECT ANY CAPABILITY
            </span>
          </div>
        </div>
      </motion.div>

      {/* =====================================================================
          MOBILE & TABLET RECOMPOSED ECOSYSTEM (< lg)
          Purpose-built vertical core-to-capabilities diagram (not shrunk SVG)
         ===================================================================== */}
      <div className="lg:hidden">
        {/* Centered Architectural Core Header */}
        <div className="relative flex flex-col items-center border-t border-[#A6824A]/20 pt-6 pb-5">
          <svg
            viewBox="0 0 180 108"
            className="h-24 w-44"
            role="img"
            aria-label="LUBB Business Core"
          >
            <circle cx="90" cy="54" r="44" fill="none" stroke="#A6824A" strokeOpacity="0.18" strokeWidth="0.9" />
            <circle cx="90" cy="54" r="34" fill="none" stroke="#265B43" strokeOpacity="0.55" strokeWidth="1" className="lubb-eco-growth-ring" />
            <polygon points="90,82 128,62 90,42 52,62" fill="#141716" stroke="#A6824A" strokeOpacity="0.35" strokeWidth="0.9" />
            <polygon points="90,34 128,54 90,74 52,54" fill="#154230" stroke="#A6824A" strokeOpacity="0.7" strokeWidth="1" />
            <polygon points="90,32 101,43 90,54 79,43" fill="#E6E2DA" stroke="#A6824A" strokeWidth="1.1" />
            <line x1="90" y1="24" x2="90" y2="8" stroke="#A6824A" strokeWidth="1.1" />
            <path d="M 85 13 L 90 7 L 95 13" fill="none" stroke="#A6824A" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6824A]">
            LUBB · CONNECTED BUSINESS CORE
          </p>
          {/* Vertical Spine Connecting Core to the 6 Capabilities */}
          <span aria-hidden="true" className="mt-3 h-5 w-px bg-[#A6824A]/40" />
        </div>

        {/* Recomposed Spine-Connected Capability Blueprint (Unboxed Hairline Architecture, Touch >= 48px) */}
        <div className="divide-y divide-[#A6824A]/18 border-y border-[#A6824A]/20 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:divide-y-0">
          {ECOSYSTEM_CAPABILITIES.map((cap) => (
            <Link
              key={cap.id}
              href={cap.href}
              className="group flex min-h-[72px] items-center justify-between gap-4 py-4 transition-colors sm:border-b sm:border-[#A6824A]/16"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                {/* Distinct Bespoke Miniature Visual Representation per Capability */}
                <svg
                  viewBox="0 0 38 30"
                  aria-hidden="true"
                  className="h-7 w-9 shrink-0"
                >
                  {cap.id === 'branding' && (
                    <>
                      <rect x="2" y="3" width="20" height="24" fill="#5D1E21" stroke="#A6824A" strokeWidth="0.9" />
                      <rect x="24" y="6" width="11" height="5" fill="#E6E2DA" />
                      <rect x="24" y="13" width="11" height="5" fill="#A6824A" />
                      <rect x="24" y="20" width="11" height="5" fill="#154230" />
                    </>
                  )}
                  {cap.id === 'websites' && (
                    <>
                      <rect x="2" y="4" width="26" height="20" fill="#141615" stroke="#A6824A" strokeWidth="0.9" />
                      <rect x="5" y="10" width="14" height="10" fill="#154230" />
                      <rect x="25" y="10" width="11" height="16" fill="#101111" stroke="#A6824A" strokeWidth="0.9" />
                    </>
                  )}
                  {cap.id === 'software' && (
                    <>
                      <rect x="2" y="4" width="34" height="22" fill="#131615" stroke="#A6824A" strokeOpacity="0.65" strokeWidth="0.9" />
                      <line x1="9" y1="4" x2="9" y2="26" stroke="#A6824A" strokeOpacity="0.35" strokeWidth="0.8" />
                      <path d="M 13 21 L 19 16 L 25 18 L 32 10" fill="none" stroke="#A6824A" strokeWidth="1.3" strokeLinecap="round" />
                    </>
                  )}
                  {cap.id === 'ai' && (
                    <>
                      <polygon points="8,11 12,15 8,19 4,15" fill="#A6824A" />
                      <line x1="12" y1="15" x2="20" y2="15" stroke="#A6824A" strokeWidth="0.9" />
                      <rect x="20" y="4" width="15" height="6" fill="#141816" stroke="#265B43" strokeWidth="0.8" />
                      <rect x="20" y="12" width="15" height="6" fill="#154230" stroke="#A6824A" strokeWidth="0.8" />
                      <rect x="20" y="20" width="15" height="6" fill="#141816" stroke="#265B43" strokeWidth="0.8" />
                    </>
                  )}
                  {cap.id === 'marketing' && (
                    <>
                      <rect x="5" y="18" width="5" height="8" fill="#154230" />
                      <rect x="13" y="14" width="5" height="12" fill="#265B43" />
                      <rect x="21" y="10" width="5" height="16" fill="#265B43" />
                      <rect x="29" y="5" width="5" height="21" fill="#A6824A" />
                    </>
                  )}
                  {cap.id === 'infrastructure' && (
                    <>
                      <polygon points="19,25 35,19 19,13 3,19" fill="#141716" stroke="#A6824A" strokeOpacity="0.5" strokeWidth="0.85" />
                      <polygon points="19,19 35,13 19,7 3,13" fill="#154230" stroke="#A6824A" strokeWidth="0.95" />
                    </>
                  )}
                </svg>

                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#A6824A] tabular-nums">
                      {cap.index}
                    </span>
                    <span className="truncate text-sm font-medium text-[#E6E2DA] group-hover:text-[#A6824A]">
                      {cap.title}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#E6E2DA]/62">
                    {cap.summary}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#A6824A]/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
