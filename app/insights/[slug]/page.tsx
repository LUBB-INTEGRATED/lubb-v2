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

      <article className="bg-[#101111] pb-24 pt-32 md:pt-40">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights', href: '/insights' },
              { label: article.category },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#E6E2DA]/65">
            <span className="text-[#A6824A]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2.3rem,4.8vw,4rem)] font-medium leading-[1.08] text-[#E6E2DA]">
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#E6E2DA]/80">
            {article.excerpt}
          </p>

          <div className="mt-6 border border-[#A6824A]/25 bg-[#141615] px-5 py-3.5 text-xs text-[#E6E2DA]/70">
            {article.sampleNotice}
          </div>

          {article.coverImage && (
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-[#A6824A]/25">
              <ResilientImage
                src={article.coverImage}
                alt={article.coverAlt || article.title}
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                fallbackTitle={article.title}
                fallbackAccent={article.accent}
              />
            </div>
          )}

          <div className="mt-12 space-y-10 border-t border-[#A6824A]/20 pt-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-serif text-3xl font-medium text-[#E6E2DA]">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="lubb-dark-copy text-base leading-[1.85] text-[#E6E2DA]/78"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-[#A6824A]/20 pt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm text-[#E6E2DA]/78 hover:text-[#A6824A]"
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
