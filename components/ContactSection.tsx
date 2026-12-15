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
      className="relative border-b border-[#303533] bg-[#101112] py-24 text-[#F2F0E9] md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Concise Invitation & Regional Coordinates */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1FB29A]">
              Contact
            </p>
            <h2
              id="homepage-contact-heading"
              className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F2F0E9]"
            >
              Start a conversation with LUBB.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#A3A5A0]">
              Share your goals, timeline, or product challenge. Our partners respond with clarity on scope, architecture, and next steps.
            </p>

            {/* Direct Channels */}
            <div className="mt-9 space-y-4 border-t border-[#303533] pt-7">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303533] bg-[#1D2020] text-[#1FB29A]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A5A0]">
                    Direct Desk
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="mt-1 inline-block text-sm font-medium text-[#F2F0E9] transition-colors hover:text-[#1FB29A]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303533] bg-[#1D2020] text-[#1FB29A]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A5A0]">
                    Regional Presence
                  </p>
                  <p className="mt-1 text-sm text-[#F2F0E9]">
                    Riyadh · Amsterdam · International
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#A3A5A0]">
                    KSA {SITE_CONFIG.contact.phoneRiyadh} · NL {SITE_CONFIG.contact.phoneAmsterdam}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/request-a-quote"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#F2F0E9] transition-colors hover:text-[#1FB29A]"
              >
                <span>Need a structured project quote?</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#1FB29A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
