import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FinalCTASection from '@/components/FinalCTASection';
import ResilientImage from '@/components/ResilientImage';
import { INSIGHTS_ARTICLES, SITE_CONFIG } from '@/lib/site-data';

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-[#101112] pb-24 pt-32 text-[#F2F0E9] md:pt-40">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights', href: '/insights' },
              { label: article.category },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A5A0]">
            <span className="text-[#1FB29A]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#F2F0E9]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#A3A5A0]">
            {article.excerpt}
          </p>

          <div className="mt-6 rounded-xl border border-[#303533] bg-[#17191A] px-5 py-3.5 text-xs text-[#A3A5A0]">
            {article.sampleNotice}
          </div>

          {article.coverImage && (
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#303533] bg-[#1D2020]">
              <ResilientImage
                src={article.coverImage}
                alt={article.coverAlt || article.title}
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                fallbackTitle={article.title}
              />
            </div>
          )}

          <div className="mt-12 space-y-10 border-t border-[#303533] pt-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-medium text-[#F2F0E9] md:text-3xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[1.85] text-[#A3A5A0]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-[#303533] pt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm text-[#A3A5A0] transition-colors hover:text-[#1FB29A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all insights</span>
            </Link>
          </div>
        </div>
      </article>

      <FinalCTASection />
    </>
  );
}
