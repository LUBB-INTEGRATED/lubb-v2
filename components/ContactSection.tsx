'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';
import ContactForm from './ContactForm';

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="homepage-contact-heading"
      className="relative overflow-hidden border-b border-[#111112]/12 bg-[#F2EEE5] py-24 text-[#111112] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-cream-ambient"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Concise Invitation & Regional Coordinates */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#713B46]">
              Contact
            </p>
            <h2
              id="homepage-contact-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#111112]"
            >
              Start a conversation with{' '}
              <span className="font-serif font-normal italic text-[#713B46]">
                LUBB.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C554E]">
              Share your goals, timeline, or product challenge. Our partners respond with clarity on scope, architecture, and next steps.
            </p>

            {/* Direct Channels */}
            <div className="mt-9 space-y-4 border-t border-[#111112]/12 pt-7">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#111112]/12 bg-[#F9F6F0] text-[#713B46]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C554E]">
                    Direct Desk
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="mt-1 inline-block text-sm font-medium text-[#111112] transition-colors hover:text-[#713B46]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#111112]/12 bg-[#F9F6F0] text-[#713B46]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C554E]">
                    Regional Presence
                  </p>
                  <p className="mt-1 text-sm text-[#111112]">
                    Riyadh · Amsterdam · International
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#5C554E]">
                    KSA {SITE_CONFIG.contact.phoneRiyadh} · NL {SITE_CONFIG.contact.phoneAmsterdam}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/request-a-quote"
                className="group inline-flex items-center gap-2 border-b border-[#111112]/25 pb-1 text-sm font-medium text-[#111112] transition-colors hover:border-[#713B46] hover:text-[#713B46]"
              >
                <span>Need a structured project quote?</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#713B46] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Inline Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm mode="inquiry" />
          </div>
        </div>
      </div>
    </section>
  );
}
