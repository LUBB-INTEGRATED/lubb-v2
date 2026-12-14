import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#101111] px-6 py-32">
      <div className="max-w-xl border border-[#A6824A]/30 bg-[#141615] p-10 text-center md:p-14">
        <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A] tabular-nums">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#E6E2DA] md:text-5xl">
          This Page Has Moved or Does Not Exist.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#E6E2DA]/72">
          Return to the LUBB Integrated homepage or explore our seven digital capabilities.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#A6824A] bg-[#154230] px-6 py-3 text-sm font-medium text-[#E6E2DA] transition-colors hover:bg-[#1e5a42]"
          >
            <span>Return Home</span>
            <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="border border-[#E6E2DA]/25 px-6 py-3 text-sm font-medium text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A]"
          >
            Contact Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
