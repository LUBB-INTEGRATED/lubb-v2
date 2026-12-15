import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FinalCTASection from '@/components/FinalCTASection';
import { SERVICES, SITE_CONFIG } from '@/lib/site-data';

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return { title: 'Capability Not Found' };

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.editorialDetail,
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.url,
    },
    areaServed: ['Saudi Arabia', 'Netherlands', 'International'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-[#2A2729] bg-[#0E0E10] pb-20 pt-32 text-[#F4EFE8] md:pb-28 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-dark-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Capabilities', href: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45B67] tabular-nums">
                Capability {service.number}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F4EFE8]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl font-serif text-2xl italic leading-relaxed text-[#A9A29B]">
                {service.tagline}
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="group lubb-btn-primary"
              >
                <span>Start a {service.shortTitle} Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Overview & Warm Cream Capability Cards */}
      <section className="relative overflow-hidden border-b border-[#141211]/12 bg-[#EFEAE1] py-20 text-[#141211] md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lubb-cream-ambient"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E222B]">
                Approach
              </p>
              <p className="mt-5 font-display text-xl leading-relaxed text-[#141211] md:text-2xl">
                {service.editorialDetail}
              </p>

              <div className="mt-10 border-t border-[#141211]/12 pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C554E]">
                  Expected Outcomes
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5C554E]">
                  {service.outcomes.map((outcome, idx) => (
                    <li
                      key={outcome}
                      className="flex gap-3 border-b border-[#141211]/10 pb-3"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#6E222B]">
                        0{idx + 1}
                      </span>
                      <span className="text-[#141211]/90">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-12 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#141211]">
                  Core Focus Areas
                </h2>
                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {service.featuredCapabilities.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className="rounded-2xl border border-[#141211]/12 bg-[#F7F3EC] p-6"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#6E222B]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-medium text-[#141211]">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C554E]">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#141211]/12 pt-10">
                <h2 className="font-display text-2xl font-medium text-[#141211]">
                  Service Scope
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[#141211]/12 bg-[#F7F3EC] px-4 py-3.5 text-sm text-[#141211]/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Disciplines */}
      <section className="border-b border-[#2A2729] bg-[#141315] py-20 text-[#F4EFE8]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B45B67]">
            Complementary Capabilities
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#2A2729] bg-[#171618] p-6 transition-colors hover:border-[#B45B67]/50"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#B45B67]">
                    {rel.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-medium text-[#F4EFE8] transition-colors group-hover:text-[#B45B67]">
                    {rel.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#A9A29B]">{rel.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4EFE8] transition-colors group-hover:text-[#B45B67]">
                  <span>Explore Capability</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#B45B67]" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
