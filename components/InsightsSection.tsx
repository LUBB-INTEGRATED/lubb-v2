import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '@/lib/site-data';
import ResilientImage from './ResilientImage';

export default function InsightsSection() {
  const [leadArticle, ...secondaryArticles] = INSIGHTS_ARTICLES;

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative border-b border-[#A6824A]/18 bg-[#101111] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
              09 / EDITORIAL JOURNAL
            </p>
            <h2
              id="insights-heading"
              className="mt-4 text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.01] tracking-[-0.025em] text-[#E6E2DA]"
            >
              <span className="font-display font-medium">
                Ideas, Perspectives &amp;
              </span>{' '}
              <span className="font-serif font-light italic text-[#A6824A]">
                What’s Next.
              </span>
            </h2>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <Link
              href="/insights"
              className="lubb-roll-link py-1 text-sm font-medium text-[#E6E2DA]/85 whitespace-nowrap"
            >
              <span className="lubb-roll-link-primary">Read All Insights</span>
              <span aria-hidden="true" className="lubb-roll-link-secondary">
                Read All Insights
              </span>
            </Link>
          </div>
        </div>

        {/* Unboxed Broadsheet Editorial Split */}
        <div className="mt-16 grid gap-12 border-t border-[#A6824A]/22 pt-12 lg:grid-cols-12">
          {/* Lead Visual Monograph Feature */}
          <article className="group lg:col-span-7 lg:border-r lg:border-[#A6824A]/18 lg:pr-12">
            <Link
              href={`/insights/${leadArticle.slug}`}
              data-cursor="explore"
              className="block"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151716]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-[#A6824A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b border-r border-[#A6824A]/65"
                />
                {leadArticle.coverImage && (
                  <ResilientImage
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt || leadArticle.title}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    fallbackTitle={leadArticle.title}
                    fallbackAccent="emerald"
                    className="lubb-darkroom-media group-hover:scale-[1.035]"
                  />
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#E6E2DA]/58">
                <span className="text-[#A6824A]">
                  {leadArticle.category.toUpperCase()}
                </span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readTime}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-tight text-[#E6E2DA] transition-colors group-hover:text-[#A6824A] md:text-3xl">
                {leadArticle.title}
              </h3>

              <p className="lubb-dark-copy mt-4 max-w-2xl text-sm leading-relaxed text-[#E6E2DA]/72">
                {leadArticle.excerpt}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A6824A]">
                <span>READ EDITORIAL</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </article>

          {/* Right Unboxed Reading Ledger */}
          <div className="flex flex-col justify-between divide-y divide-[#A6824A]/20 lg:col-span-5">
            {secondaryArticles.map((article, idx) => (
              <article
                key={article.slug}
                className={`group flex flex-col justify-between ${
                  idx === 0 ? 'pb-10' : 'pt-10'
                }`}
              >
                <Link href={`/insights/${article.slug}`} className="block">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#E6E2DA]/55">
                    <span className="text-[#A6824A]">
                      {article.category.toUpperCase()}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-normal leading-snug text-[#E6E2DA] transition-colors group-hover:text-[#A6824A]">
                    {article.title}
                  </h3>

                  <p className="lubb-dark-copy mt-3 text-sm leading-relaxed text-[#E6E2DA]/70">
                    {article.excerpt}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A6824A]">
                    <span>READ MORE</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
