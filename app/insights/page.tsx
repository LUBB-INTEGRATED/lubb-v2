import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FinalCTASection from '@/components/FinalCTASection';
import ResilientImage from '@/components/ResilientImage';
import { INSIGHTS_ARTICLES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Insights – Perspectives & Digital Strategy',
  description:
    'Read LUBB Integrated’s perspectives on integrated digital architecture, practical AI automation, and international SEO across Saudi Arabia and the Netherlands.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#141211]/12 bg-[#EFEAE1] pb-20 pt-32 text-[#141211] md:pb-28 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-cream-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            surface="cream"
            items={[{ label: 'Home', href: '/' }, { label: 'Insights' }]}
          />

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6E222B]">
              Journal
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#141211]">
              Ideas, perspectives, and{' '}
              <span className="font-serif font-normal italic text-[#6E222B]">
                what comes next.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C554E]">
              Sample editorial articles exploring digital architecture, applied AI workflows, and international growth across Saudi Arabia and Europe.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {INSIGHTS_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#141211]/12 bg-[#F7F3EC] transition-colors hover:border-[#6E222B]/40"
              >
                <div>
                  {article.coverImage ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#141211]/10 bg-[#0E0E10]">
                      <ResilientImage
                        src={article.coverImage}
                        alt={article.coverAlt || article.title}
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        fallbackTitle={article.title}
                        className="transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] flex-col justify-between border-b border-[#141211]/10 bg-[#E6DFD3] p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E222B]">
                        LUBB Journal
                      </span>
                      <span className="font-serif text-3xl italic text-[#141211]">
                        {article.category}
                      </span>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#5C554E]">
                      <span className="text-[#6E222B]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-medium leading-snug text-[#141211] transition-colors group-hover:text-[#6E222B]">
                      <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#5C554E]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#141211]/10 px-6 py-4">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#141211] transition-colors hover:text-[#6E222B]"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-4 w-4 text-[#6E222B]" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
