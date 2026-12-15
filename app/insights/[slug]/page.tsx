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

      <article className="bg-[#F2EEE5] pb-24 pt-32 text-[#111112] md:pt-40">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <Breadcrumbs
            surface="cream"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights', href: '/insights' },
              { label: article.category },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C554E]">
            <span className="text-[#713B46]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111112]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#5C554E]">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-y border-[#111112]/12 py-4 text-xs text-[#5C554E]">
            <span className="font-medium text-[#111112]">{article.author.name}</span>
            <span className="font-mono text-[11px]">{article.author.role}</span>
          </div>

          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#111112]/12 bg-[#19181A]">
            <ResilientImage
              src={article.coverImage}
              alt={article.coverAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              fallbackTitle={article.title}
            />
          </div>

          <div className="mt-12 space-y-10 border-t border-[#111112]/12 pt-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-medium text-[#111112] md:text-3xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[1.85] text-[#5C554E]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-[#111112]/12 pt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm text-[#5C554E] transition-colors hover:text-[#713B46]"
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
