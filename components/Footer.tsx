import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

const COMPANY_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Our Work', href: '/work' },
  { label: 'Our Process', href: '/process' },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'Design & Branding', href: '/services/design-and-branding' },
  { label: 'Website Development', href: '/services/website-design-and-development' },
  { label: 'Custom Software', href: '/services/custom-software-and-web-applications' },
  { label: 'AI & Automation', href: '/services/ai-and-automation' },
  { label: 'Digital Marketing & SEO', href: '/services/digital-marketing-and-seo' },
  { label: 'Creative & Content', href: '/services/creative-and-content' },
  { label: 'Digital Infrastructure', href: '/services/digital-infrastructure' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0e0e] text-[#E6E2DA]">
      <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-20 md:px-12 md:pt-24">
        {/* Top Architectural Colophon Grid */}
        <div className="grid gap-12 border-b border-[#A6824A]/20 pb-16 lg:grid-cols-12">
          {/* Studio Thesis */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-display text-2xl font-semibold tracking-[0.28em] text-[#E6E2DA]"
            >
              LUBB
            </Link>
            <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[#A6824A]">
              LUBB INTEGRATED · DIGITAL INNOVATION AGENCY
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#E6E2DA]/68">
              {SITE_CONFIG.supportingStatement}
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-[#E6E2DA]/50">
              RIYADH 24.71°N · AMSTERDAM 52.37°N
            </p>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#A6824A]">
              COMPANY
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E6E2DA]/76">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="lubb-roll-link">
                    <span className="lubb-roll-link-primary">{item.label}</span>
                    <span aria-hidden="true" className="lubb-roll-link-secondary">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#A6824A]">
              SERVICES
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E6E2DA]/76">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="lubb-roll-link">
                    <span className="lubb-roll-link-primary">{item.label}</span>
                    <span aria-hidden="true" className="lubb-roll-link-secondary">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets & Configurable Contact */}
          <div className="space-y-8 lg:col-span-3">
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#A6824A]">
                MARKETS
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#E6E2DA]/76">
                <li>Saudi Arabia</li>
                <li>Netherlands</li>
                <li>International</li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#A6824A]">
                CONTACT (CONFIGURABLE)
              </h3>
              <div className="mt-4 space-y-2 text-sm text-[#E6E2DA]/78">
                <p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="transition-colors hover:text-[#A6824A]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
                <p className="font-mono text-[11px] text-[#E6E2DA]/50">
                  KSA · {SITE_CONFIG.contact.phoneRiyadh}
                </p>
                <p className="font-mono text-[11px] text-[#E6E2DA]/50">
                  NL · {SITE_CONFIG.contact.phoneAmsterdam}
                </p>
              </div>
              <div className="mt-5">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A6824A] transition-colors hover:text-[#E6E2DA]"
                >
                  <span>REQUEST A QUOTE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Colophon */}
        <div className="flex flex-col gap-4 pt-8 font-mono text-[11px] text-[#E6E2DA]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} LUBB INTEGRATED. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#A6824A]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#A6824A]">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#A6824A]">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
