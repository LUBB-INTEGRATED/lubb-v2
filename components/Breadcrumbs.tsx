import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-data';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({
  items,
  surface = 'dark',
}: {
  items: BreadcrumbItem[];
  surface?: 'cream' | 'dark';
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_CONFIG.url}${item.href}` } : {}),
    })),
  };

  const isCream = surface === 'cream';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className={`mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] ${
          isCream ? 'text-[#5C554E]' : 'text-[#A9A29B]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.label} className="inline-flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isCream ? 'hover:text-[#6E222B]' : 'hover:text-[#F4EFE8]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isCream ? 'text-[#6E222B]' : 'text-[#B45B67]'}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={isCream ? 'text-[#141211]/25' : 'text-[#2A2729]'}
                >
                  /
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
