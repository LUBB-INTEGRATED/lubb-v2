import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

const STUDIO_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Capabilities', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Approach', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
];

const CAPABILITY_LINKS = [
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
    <footer className="bg-[#111112] text-[#F4EFE8]">
      <div className="mx-auto max-w-[1400px] px-6 pb-12 pt-20 md:px-10">
        <div className="grid gap-12 border-b border-[#2A282B] pb-14 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-[0.26em] text-[#F4EFE8]"
            >
              LUBB
            </Link>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B06C7A]">
              Strategy · Creative · Technology · Growth
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A9A29B]">
              An integrated business, creative, and technology partner helping organizations clarify strategy, design distinctive experiences, engineer software, and scale growth.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A9A29B]/80">
              Riyadh · Amsterdam · International
            </p>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4EFE8]">
              Studio
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A9A29B]">
              {STUDIO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#F4EFE8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4EFE8]">
              Capabilities
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A9A29B]">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#F4EFE8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6 lg:col-span-3">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4EFE8]">
                Contact
              </h3>
              <div className="mt-5 space-y-2 text-sm text-[#A9A29B]">
                <p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-[#F4EFE8] transition-colors hover:text-[#B06C7A]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
                <p className="font-mono text-[11px]">
                  KSA · {SITE_CONFIG.contact.phoneRiyadh}
                </p>
                <p className="font-mono text-[11px]">
                  NL · {SITE_CONFIG.contact.phoneAmsterdam}
                </p>
              </div>
            </div>

            <div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F4EFE8] transition-colors hover:text-[#B06C7A]"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#B06C7A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="flex flex-col gap-4 pt-8 font-mono text-[11px] text-[#A9A29B] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} LUBB Integrated. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#F4EFE8]">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#F4EFE8]"
            >
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="transition-colors hover:text-[#F4EFE8]">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
