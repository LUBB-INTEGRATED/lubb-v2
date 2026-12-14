'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ResilientImage from './ResilientImage';

const PRIMARY_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
];

const INDEX_ROUTES = [
  {
    number: '01',
    label: 'Studio Overview',
    href: '/',
    descriptor: 'Strategy, design, engineering, and applied intelligence',
    previewImage: '/images/hero_web_flagship_1797284592691.jpg',
    accent: 'emerald' as const,
  },
  {
    number: '02',
    label: 'Selected Work',
    href: '/work',
    descriptor: 'Demonstration concepts across brand systems, web & AI',
    previewImage: '/images/hero_brand_identity_1797284593673.jpg',
    accent: 'burgundy' as const,
  },
  {
    number: '03',
    label: 'Services & Capabilities',
    href: '/services',
    descriptor: 'Seven integrated digital disciplines under one studio',
    previewImage: '/images/hero_mobile_commerce_1797284595975.jpg',
    accent: 'emerald' as const,
  },
  {
    number: '04',
    label: 'AI & Automation',
    href: '/services/ai-and-automation',
    descriptor: 'Custom AI assistants, grounded retrieval & workflow orchestration',
    previewImage: '/images/hero_ai_intelligence_1797284593869.jpg',
    accent: 'gold' as const,
  },
  {
    number: '05',
    label: 'Our Process',
    href: '/process',
    descriptor: 'Six-stage delivery methodology from discovery to evolution',
    previewImage: '/images/work_enterprise_platform_1797278129022.jpg',
    accent: 'emerald' as const,
  },
  {
    number: '06',
    label: 'About & Markets',
    href: '/about',
    descriptor: 'Saudi Arabia, the Netherlands, and international partnerships',
    previewImage: '/images/insight_editorial_cover_1797278131573.jpg',
    accent: 'emerald' as const,
  },
  {
    number: '07',
    label: 'Start a Project',
    href: '/contact',
    descriptor: 'Schedule a discovery conversation or request a tailored quote',
    previewImage: '/images/hero_web_flagship_1797284592691.jpg',
    accent: 'gold' as const,
  },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const menuOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const activePreview = INDEX_ROUTES[hoveredIndex] || INDEX_ROUTES[0];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          menuOpen
            ? 'border-b border-[#A6824A]/18 bg-transparent'
            : scrolled
              ? 'border-b border-[#A6824A]/18 bg-[#101111]/92 backdrop-blur-md'
              : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-20 md:px-12">
          {/* Zone 1: Sculptural Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setOpenForPath(null)}
            className="font-display text-lg font-semibold tracking-[0.34em] text-[#E6E2DA] transition-colors hover:text-[#A6824A] whitespace-nowrap shrink-0 md:text-xl"
            aria-label="LUBB Integrated Home"
          >
            LUBB
          </Link>

          {/* Zone 2: Clean Spaced Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-10 md:flex"
          >
            {PRIMARY_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`lubb-roll-link text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 ${
                    active ? 'text-[#A6824A]' : 'text-[#E6E2DA]/76'
                  }`}
                >
                  <span className="lubb-roll-link-primary">{item.label}</span>
                  <span aria-hidden="true" className="lubb-roll-link-secondary">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Full-Viewport Studio Index */}
          <div className="flex items-center gap-7 shrink-0">
            <Link
              href="/contact"
              className="group hidden items-center gap-1.5 border-b border-[#A6824A]/65 pb-1 text-[13px] font-medium tracking-[0.06em] text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A] whitespace-nowrap shrink-0 md:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#A6824A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setOpenForPath(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="lubb-index-curtain"
              aria-label={menuOpen ? 'Close navigation index' : 'Open navigation index'}
              className="inline-flex h-11 items-center gap-2 text-[#E6E2DA]/85 transition-colors hover:text-[#A6824A] whitespace-nowrap shrink-0"
            >
              <span className="font-mono text-[11px] tracking-[0.2em]">
                {menuOpen ? 'CLOSE' : 'INDEX'}
              </span>
              {menuOpen ? (
                <X className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Architectural Index Curtain */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="lubb-index-curtain"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0d0f0e] text-[#E6E2DA]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 lubb-dither-overlay opacity-70"
            />

            <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-6 pb-10 pt-28 md:px-12 md:pt-32">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                {/* Left Oversized Architectural Directory */}
                <nav
                  aria-label="Full Studio Index"
                  className="divide-y divide-[#A6824A]/18 border-y border-[#A6824A]/18 lg:col-span-7"
                >
                  {INDEX_ROUTES.map((route, idx) => (
                    <motion.div
                      key={route.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.06 + idx * 0.04,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={route.href}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onFocus={() => setHoveredIndex(idx)}
                        onClick={() => setOpenForPath(null)}
                        className="group flex items-baseline justify-between gap-6 py-4 transition-colors md:py-5"
                      >
                        <div className="flex items-baseline gap-5 md:gap-8">
                          <span className="font-mono text-xs tabular-nums text-[#A6824A]/80">
                            {route.number}
                          </span>
                          <span className="font-display text-2xl font-medium tracking-tight text-[#E6E2DA] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#A6824A] md:text-4xl">
                            {route.label}
                          </span>
                        </div>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#A6824A]/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A6824A]"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Right Editorial Visual Stage (Desktop) */}
                <div className="hidden lg:col-span-5 lg:block">
                  <div className="space-y-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101111]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-[#A6824A]/70"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b border-r border-[#A6824A]/70"
                      />
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activePreview.number}
                          initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                          animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                          className="relative h-full w-full"
                        >
                          <ResilientImage
                            src={activePreview.previewImage}
                            alt={activePreview.label}
                            sizes="40vw"
                            fallbackTitle={activePreview.label}
                            fallbackAccent={activePreview.accent}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#101111]/72 via-transparent to-transparent" />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 border-t border-[#A6824A]/20 pt-4">
                      <p className="font-serif text-xl italic text-[#E6E2DA]">
                        {activePreview.descriptor}
                      </p>
                      <span className="font-mono text-[11px] text-[#A6824A] whitespace-nowrap shrink-0 tabular-nums">
                        {activePreview.number} / 07
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Coordinates & Secondary Links */}
              <div className="mt-10 flex flex-col gap-6 border-t border-[#A6824A]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#E6E2DA]/68">
                  <Link
                    href="/industries"
                    onClick={() => setOpenForPath(null)}
                    className="hover:text-[#A6824A]"
                  >
                    Industries
                  </Link>
                  <Link
                    href="/insights"
                    onClick={() => setOpenForPath(null)}
                    className="hover:text-[#A6824A]"
                  >
                    Editorial Journal
                  </Link>
                  <Link
                    href="/request-a-quote"
                    onClick={() => setOpenForPath(null)}
                    className="hover:text-[#A6824A]"
                  >
                    Request a Quote
                  </Link>
                </div>

                <p className="font-mono text-[11px] tracking-[0.16em] text-[#A6824A]/85">
                  RIYADH 24.71°N · AMSTERDAM 52.37°N
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
