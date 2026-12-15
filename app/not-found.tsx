import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center border-b border-[#303533] bg-[#101112] px-6 py-32 text-[#F2F0E9]">
      <div className="max-w-xl rounded-2xl border border-[#303533] bg-[#1D2020] p-9 text-center md:p-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A] tabular-nums">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#F2F0E9] md:text-4xl">
          This page has moved or does not exist.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#A3A5A0]">
          Return to the LUBB homepage or explore our capabilities and selected work.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="group lubb-btn-primary">
            <span>Return Home</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link href="/contact" className="lubb-btn-secondary">
            <span>Contact Studio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
