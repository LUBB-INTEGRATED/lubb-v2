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
  if (!service) return { title: 'Service Not Found' };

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
  const heroGradient =
    service.theme === 'burgundy'
      ? 'lubb-gradient-burgundy-depth'
      : 'lubb-gradient-dark-emerald';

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

      <section
        className={`relative overflow-hidden border-b border-[#A6824A]/20 pb-20 pt-32 md:pb-28 md:pt-40 ${heroGradient}`}
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.2em] text-[#A6824A] tabular-nums">
                Service {service.number} · Integrated Practice
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.04] text-[#E6E2DA]">
                {service.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E6E2DA]/84">
                {service.tagline}
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2.5 border border-[#A6824A] bg-[#154230] px-7 py-4 text-sm font-medium text-[#E6E2DA] transition-colors hover:bg-[#1e5a42] whitespace-nowrap"
              >
                <span>Start a {service.shortTitle} Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Overview & Capabilities */}
      <section className="border-b border-[#A6824A]/15 bg-[#101111] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
                Approach
              </p>
              <p className="mt-5 font-serif text-2xl leading-relaxed text-[#E6E2DA] md:text-3xl">
                {service.editorialDetail}
              </p>

              <div className="mt-10 border-t border-[#A6824A]/20 pt-8">
                <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
                  What This Delivers
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#E6E2DA]/78">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="border-b border-[#A6824A]/12 pb-3"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-12 lg:col-span-7">
              <div>
                <h2 className="font-serif text-3xl font-medium text-[#E6E2DA]">
                  Core Focus Areas
                </h2>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {service.featuredCapabilities.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className="border border-[#A6824A]/20 bg-[#141615] p-6"
                    >
                      <span className="text-xs tabular-nums text-[#A6824A]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-serif text-xl font-medium text-[#E6E2DA]">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#E6E2DA]/72">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#A6824A]/20 pt-10">
                <h2 className="font-serif text-3xl font-medium text-[#E6E2DA]">
                  Complete Service Scope
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="border border-[#A6824A]/18 bg-[#141615] px-5 py-4 text-sm text-[#E6E2DA]/88"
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
      <section className="border-b border-[#A6824A]/15 bg-[#121413] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
            Complementary Capabilities
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group flex flex-col justify-between border border-[#A6824A]/20 bg-[#101111] p-7 transition-colors hover:border-[#A6824A]/60"
              >
                <div>
                  <span className="text-xs tabular-nums text-[#A6824A]">
                    {rel.number}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#E6E2DA] group-hover:text-[#A6824A]">
                    {rel.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#E6E2DA]/70">{rel.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#A6824A]">
                  <span>Explore capability</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
