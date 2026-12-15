'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LUBB_EASE } from '@/lib/motion';

const NAV_LINKS = [
  { label: 'Capabilities', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Approach', href: '/process' },
  { label: 'About', href: '/about' },
];

const MOBILE_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Capabilities', href: '/services' },
  { label: 'Selected Work', href: '/work' },
  { label: 'Our Approach', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'border-b border-[#2A2729] bg-[#0E0E10]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 md:h-20 md:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <Link
            href="/"
            onClick={() => setOpenForPath(null)}
            className="font-display text-lg font-bold tracking-[0.26em] text-[#F4EFE8] transition-colors hover:text-[#F4EFE8]/80 whitespace-nowrap shrink-0 md:text-xl"
            aria-label="LUBB Home"
          >
            LUBB
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#F4EFE8]'
                      : 'text-[#A9A29B] hover:text-[#F4EFE8]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B45B67]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (green CTA) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="lubb-btn-primary hidden md:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-controls="lubb-mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2A2729] bg-[#171618] text-[#F4EFE8] transition-colors hover:border-[#B45B67] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="lubb-mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: LUBB_EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0E0E10] px-6 pb-10 pt-24 md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="divide-y divide-[#2A2729] border-y border-[#2A2729]"
            >
              {MOBILE_LINKS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  className="flex items-center justify-between py-4 text-lg font-medium text-[#F4EFE8] transition-colors hover:text-[#B45B67]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#B45B67]">
                      0{idx + 1}
                    </span>
                    <span className="font-display">{item.label}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A9A29B]" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <Link
                href="/contact"
                onClick={() => setOpenForPath(null)}
                className="lubb-btn-primary w-full"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-6 font-mono text-xs text-[#A9A29B]">
                Saudi Arabia · Netherlands · International
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
