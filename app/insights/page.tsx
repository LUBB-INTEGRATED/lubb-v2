import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FinalCTASection from '@/components/FinalCTASection';
import ResilientImage from '@/components/ResilientImage';
import { INSIGHTS_ARTICLES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Insights – Editorial Perspectives & Digital Strategy',
  description:
    'Read LUBB Integrated’s perspectives on integrated digital architecture, practical AI automation, and international SEO across Saudi Arabia and the Netherlands.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  return (
    <>
      <section className="border-b border-[#A6824A]/20 bg-[#101111] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Insights' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A]">
              Editorial Journal
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
              Ideas, Perspectives &amp;{' '}
              <span className="italic font-normal text-[#A6824A]">What’s Next.</span>
            </h1>
            <p className="lubb-dark-copy mt-6 text-base leading-relaxed text-[#E6E2DA]/74">
              Clearly identified sample editorial articles demonstrating LUBB Integrated’s thought leadership template across digital strategy, AI automation, and international SEO.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {INSIGHTS_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between border border-[#A6824A]/22 bg-[#141615]"
              >
                <div>
                  {article.coverImage ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101111]">
                      <ResilientImage
                        src={article.coverImage}
                        alt={article.coverAlt || article.title}
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        fallbackTitle={article.title}
                        fallbackAccent={article.accent}
                        className="transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div
                      className={`flex aspect-[16/10] items-end p-6 ${
                        article.accent === 'burgundy'
                          ? 'lubb-gradient-burgundy-depth'
                          : 'lubb-gradient-dark-emerald'
                      }`}
                    >
                      <span className="font-serif text-xl italic text-[#A6824A]">
                        {article.category}
                      </span>
                    </div>
                  )}

                  <div className="p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#E6E2DA]/60">
                      <span className="text-[#A6824A]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#E6E2DA] transition-colors group-hover:text-[#A6824A]">
                      <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#E6E2DA]/72">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#A6824A]/15 px-7 py-5">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E6E2DA] hover:text-[#A6824A]"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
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
