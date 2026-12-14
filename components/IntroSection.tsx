'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const INTEGRATED_DISCIPLINES = [
  { num: '01', label: 'Creative Thinking', note: 'Original conceptual territory' },
  { num: '02', label: 'Strategic Design', note: 'Systems built for longevity' },
  { num: '03', label: 'Modern Engineering', note: 'Resilient full-stack craft' },
  { num: '04', label: 'Artificial Intelligence', note: 'Grounded operational leverage' },
  { num: '05', label: 'Digital Marketing', note: 'Commercial search authority' },
  { num: '06', label: 'Business Automation', note: 'Connected tool ecosystems' },
  { num: '07', label: 'Digital Infrastructure', note: 'Hardened global stewardship' },
];

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.manifesto-mask-line', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.manifesto-fade', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifesto-prose',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="editorial-manifesto"
      ref={sectionRef}
      className="relative border-b border-[#A6824A]/18 bg-[#101111] py-28 md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Architectural Margin Rail */}
          <aside className="flex flex-col justify-between lg:col-span-3 lg:border-r lg:border-[#A6824A]/18 lg:pr-10">
            <div className="space-y-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
                01 / THE MANIFESTO
              </p>

              <div className="border-t border-[#A6824A]/18 pt-5">
                <p className="font-serif text-lg italic text-[#E6E2DA]/88">
                  Lubb <span className="not-italic text-[#A6824A]">(لُبّ)</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#E6E2DA]/58">
                  The core, the intellect, the pure essence of a discipline—stripped of noise and engineered for endurance.
                </p>
              </div>
            </div>

            <div className="mt-10 hidden border-t border-[#A6824A]/18 pt-5 lg:block">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#E6E2DA]/45">
                DUAL STUDIO AXIS
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#E6E2DA]/70">
                Dutch architectural restraint meets contemporary Arabian ambition.
              </p>
            </div>
          </aside>

          {/* Right Expansive Editorial Monograph Column */}
          <div className="lg:col-span-9 lg:pl-4">
            <h2 className="text-[clamp(2.4rem,5.2vw,4.9rem)] leading-[1.01] tracking-[-0.025em] text-[#E6E2DA]">
              <span className="block overflow-hidden pb-1">
                <span className="manifesto-mask-line block font-display font-medium">
                  More Than an Agency.
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="manifesto-mask-line block font-serif font-light italic text-[#A6824A]">
                  Your Digital Growth Partner.
                </span>
              </span>
            </h2>

            {/* Oversized Editorial Statement */}
            <div className="manifesto-prose mt-12 space-y-8 border-t border-[#A6824A]/20 pt-10 md:mt-16 md:pt-12">
              <p className="manifesto-fade font-serif text-[clamp(1.65rem,3vw,2.75rem)] font-normal leading-[1.32] text-[#E6E2DA]">
                Digital success is never built through disconnected services. It requires{' '}
                <span className="text-[#4a8d67]">strategy</span>,{' '}
                <span className="italic text-[#A6824A]">creativity</span>,{' '}
                <span className="text-[#4a8d67]">engineering</span>, and{' '}
                <span className="italic text-[#A6824A]">intelligent execution</span>{' '}
                conceived as one living architecture.
              </p>

              <div className="manifesto-fade grid gap-8 pt-2 md:grid-cols-12">
                <p className="lubb-dark-copy text-base leading-[1.8] text-[#E6E2DA]/74 md:col-span-8">
                  At LUBB, we bring brand identity, bespoke software, applied AI, and international growth under a single studio roof—helping ambitious organizations build unmistakable digital experiences, simplify complex operations, and move faster with lasting clarity.
                </p>

                <div className="flex items-end md:col-span-4 md:justify-end">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2.5 border-b border-[#A6824A]/50 pb-2 text-sm font-medium text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A]"
                  >
                    <span>Explore Our Philosophy</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A6824A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Unboxed Architectural Ledger (Zero Cards) */}
            <div className="manifesto-fade mt-16 border-t border-[#A6824A]/20 pt-8">
              <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {INTEGRATED_DISCIPLINES.map((item) => (
                  <div
                    key={item.num}
                    className="border-t border-[#E6E2DA]/10 pt-4"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#A6824A]">
                      {item.num}
                    </span>
                    <p className="mt-2 font-display text-sm font-medium text-[#E6E2DA]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-[#E6E2DA]/55">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
