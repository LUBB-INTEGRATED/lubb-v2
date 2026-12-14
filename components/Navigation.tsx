'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';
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
    label: 'Home',
    href: '/',
    descriptor: 'The Architecture of Essence — studio overview',
    previewImage: '/images/lubb_hero_sculpture_1797278127189.jpg',
    accent: 'emerald' as const,
  },
  {
    number: '02',
    label: 'Selected Work',
    href: '/work',
    descriptor: 'Curated demonstration concepts across brand, software & AI',
    previewImage: '/images/work_brand_system_1797278127275.jpg',
    accent: 'burgundy' as const,
  },
  {
    number: '03',
    label: 'Services & Capabilities',
    href: '/services',
    descriptor: 'Seven integrated disciplines under one architectural roof',
    previewImage: '/images/work_enterprise_platform_1797278129022.jpg',
    accent: 'emerald' as const,
  },
  {
    number: '04',
    label: 'AI & Automation',
    href: '/services/ai-and-automation',
    descriptor: 'Custom AI agents, grounded support & workflow orchestration',
    previewImage: '/images/work_ai_orchestration_1797278129967.jpg',
    accent: 'gold' as const,
  },
  {
    number: '05',
    label: 'Our Process',
    href: '/process',
    descriptor: 'Six-stage delivery methodology from discovery to evolution',
    previewImage: '/images/work_digital_flagship_1797278131808.jpg',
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
    label: 'Insights & Contact',
    href: '/contact',
    descriptor: 'Start a project or request a tailored architectural proposal',
    previewImage: '/images/lubb_hero_sculpture_1797278127189.jpg',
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
    const onScroll = () => setScrolled(window.scrollY > 28);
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          menuOpen
            ? 'border-b border-[#A6824A]/20 bg-transparent'
            : scrolled
              ? 'border-b border-[#A6824A]/18 bg-[#101111]/86 backdrop-blur-md'
              : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-20 md:px-12">
          {/* Zone 1: Architectural Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setOpenForPath(null)}
            className="font-display text-xl font-semibold tracking-[0.28em] text-[#E6E2DA] transition-colors hover:text-[#A6824A] whitespace-nowrap shrink-0 md:text-2xl"
            aria-label="LUBB Integrated Home"
          >
            LUBB
          </Link>

          {/* Zone 2: Minimal Kinetic Rolling Nav Links */}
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
                  className={`lubb-roll-link text-sm font-medium tracking-wide whitespace-nowrap shrink-0 ${
                    active ? 'text-[#A6824A]' : 'text-[#E6E2DA]/80'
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

          {/* Zone 3: Single Primary Action + Index Drawer Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <MagneticButton className="hidden md:inline-block">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#A6824A]/50 bg-[#154230]/90 px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#E6E2DA] transition-colors duration-200 hover:border-[#A6824A] hover:bg-[#154230] whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setOpenForPath(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="lubb-index-curtain"
              aria-label={menuOpen ? 'Close navigation index' : 'Open navigation index'}
              className="inline-flex h-11 items-center gap-2.5 border border-[#A6824A]/30 bg-[#101111]/75 px-3.5 text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A] whitespace-nowrap shrink-0"
            >
              <span className="hidden font-mono text-[11px] tracking-[0.18em] sm:inline">
                {menuOpen ? 'CLOSE' : 'INDEX'}
              </span>
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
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
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0e100f] text-[#E6E2DA]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 lubb-gradient-emerald-atmosphere opacity-55"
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
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.04,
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

                {/* Right Dynamic Visual Preview Stage (Desktop) */}
                <div className="hidden lg:col-span-5 lg:block">
                  <div className="space-y-6">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#A6824A]/30 bg-[#101111]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activePreview.number}
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                          className="relative h-full w-full"
                        >
                          <ResilientImage
                            src={activePreview.previewImage}
                            alt={activePreview.label}
                            sizes="40vw"
                            fallbackTitle={activePreview.label}
                            fallbackAccent={activePreview.accent}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#101111]/75 via-transparent to-transparent" />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-[#A6824A]/20 pt-4">
                      <p className="font-serif text-xl italic text-[#E6E2DA]">
                        {activePreview.descriptor}
                      </p>
                      <span className="font-mono text-[11px] text-[#A6824A]">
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
