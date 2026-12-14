'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES } from '@/lib/site-data';

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  description?: string;
}

const BUDGET_RANGES = [
  'Under $15,000 / €15,000',
  '$15,000 – $35,000',
  '$35,000 – $75,000',
  '$75,000+',
  'Ongoing Retainer / Partnership',
];

export default function ContactForm({
  defaultService = '',
  mode = 'inquiry',
}: {
  defaultService?: string;
  mode?: 'inquiry' | 'quote';
}) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    service: defaultService || SERVICES[0].title,
    budget: BUDGET_RANGES[1],
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<FormValues | null>(
    null
  );

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please provide a valid business email address.';
    }
    if (!data.service) {
      nextErrors.service = 'Please select the primary service you need.';
    }
    if (!data.description.trim() || data.description.trim().length < 20) {
      nextErrors.description =
        'Please share a brief overview of your goals (at least 20 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedPayload({ ...values });
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submittedPayload) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#A6824A]/50 lubb-gradient-dark-emerald p-8 md:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#A6824A]"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#A6824A]">
              Brief Validated &amp; Prepared
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#E6E2DA]">
              Thank you, {submittedPayload.name}.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E6E2DA]/80">
              Your {mode === 'quote' ? 'quote request' : 'project inquiry'} for{' '}
              <span className="font-medium text-[#E6E2DA]">
                {submittedPayload.service}
              </span>{' '}
              has been validated and structured cleanly for dispatch.
            </p>

            <dl className="mt-6 grid gap-3 border-y border-[#A6824A]/25 py-5 text-xs text-[#E6E2DA]/78 sm:grid-cols-2">
              <div>
                <dt className="text-[#A6824A]">Business Email</dt>
                <dd className="mt-1">{submittedPayload.email}</dd>
              </div>
              <div>
                <dt className="text-[#A6824A]">Company</dt>
                <dd className="mt-1">
                  {submittedPayload.company || 'Not specified'}
                </dd>
              </div>
              <div>
                <dt className="text-[#A6824A]">Required Service</dt>
                <dd className="mt-1">{submittedPayload.service}</dd>
              </div>
              <div>
                <dt className="text-[#A6824A]">Estimated Budget</dt>
                <dd className="mt-1">{submittedPayload.budget}</dd>
              </div>
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-[#E6E2DA]/60">
              Integration Notice: This interface is production-ready and validates all inquiry payloads client-side. Connect your preferred CRM webhook or transactional email provider (such as Resend, HubSpot, or a server-side Next.js Route Handler) to deliver live submissions.
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmittedPayload(null);
                setValues({
                  name: '',
                  email: '',
                  company: '',
                  service: defaultService || SERVICES[0].title,
                  budget: BUDGET_RANGES[1],
                  description: '',
                });
              }}
              className="mt-6 inline-flex items-center gap-2 border border-[#A6824A]/50 bg-[#101111]/70 px-5 py-2.5 text-xs font-medium text-[#E6E2DA] transition-colors hover:border-[#A6824A] hover:text-[#A6824A]"
            >
              Prepare another brief
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-t border-[#A6824A]/35 bg-[#121413]/70 p-6 md:p-10"
    >
      <div className="border-b border-[#A6824A]/20 pb-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6824A]">
          {mode === 'quote' ? 'PROJECT SCOPING BRIEF' : 'PROJECT INQUIRY'}
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#E6E2DA]">
          {mode === 'quote'
            ? 'Request a Tailored Proposal'
            : 'Tell Us About Your Vision'}
        </h2>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium tracking-wide text-[#E6E2DA]/80"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="mt-2 w-full border border-[#A6824A]/25 bg-[#101111] px-4 py-3 text-sm text-[#E6E2DA] placeholder:text-[#E6E2DA]/35 focus:border-[#A6824A] focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-[#E6E2DA]"
            >
              <AlertCircle className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium tracking-wide text-[#E6E2DA]/80"
          >
            Business Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="mt-2 w-full border border-[#A6824A]/25 bg-[#101111] px-4 py-3 text-sm text-[#E6E2DA] placeholder:text-[#E6E2DA]/35 focus:border-[#A6824A] focus:outline-none"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-[#E6E2DA]"
            >
              <AlertCircle className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-medium tracking-wide text-[#E6E2DA]/80"
          >
            Company / Organization
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Company name"
            className="mt-2 w-full border border-[#A6824A]/25 bg-[#101111] px-4 py-3 text-sm text-[#E6E2DA] placeholder:text-[#E6E2DA]/35 focus:border-[#A6824A] focus:outline-none"
          />
        </div>

        {/* Required Service */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-medium tracking-wide text-[#E6E2DA]/80"
          >
            Required Service *
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className="mt-2 w-full border border-[#A6824A]/25 bg-[#101111] px-4 py-3 text-sm text-[#E6E2DA] focus:border-[#A6824A] focus:outline-none"
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Integrated Multi-Service Partnership">
              Integrated Multi-Service Partnership
            </option>
          </select>
        </div>
      </div>

      {/* Project Budget */}
      <div className="mt-6">
        <label
          htmlFor="contact-budget"
          className="block text-xs font-medium tracking-wide text-[#E6E2DA]/80"
        >
          Project Budget Range
        </label>
        <select
          id="contact-budget"
          name="budget"
          value={values.budget}
          onChange={(e) => handleChange('budget', e.target.value)}
          className="mt-2 w-full border border-[#A6824A]/25 bg-[#101111] px-4 py-3 text-sm text-[#E6E2DA] focus:border-[#A6824A] focus:outline-none"
        >
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Project Description */}
      <div className="mt-6">
        <label
          htmlFor="contact-description"
          className="block text-xs font-medium tracking-wide text-[#E6E2DA]/80"
        >
          Project Description *
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          value={values.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Outline your objectives, target markets (Saudi Arabia, Netherlands, International), timeline, and desired capabilities..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? 'contact-description-error' : undefined
          }
          className="mt-2 w-full border border-[#A6824A]/25 bg-[#101111] px-4 py-3 text-sm text-[#E6E2DA] placeholder:text-[#E6E2DA]/35 focus:border-[#A6824A] focus:outline-none"
        />
        {errors.description && (
          <p
            id="contact-description-error"
            className="mt-2 flex items-center gap-1.5 text-xs text-[#E6E2DA]"
          >
            <AlertCircle className="h-3.5 w-3.5 text-[#A6824A]" aria-hidden="true" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 border border-[#A6824A] bg-[#154230] px-8 py-4 text-sm font-medium text-[#E6E2DA] transition-colors hover:bg-[#1e5a42] whitespace-nowrap"
        >
          <span>
            {mode === 'quote' ? 'Submit Quote Request' : 'Send Project Inquiry'}
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#A6824A]" aria-hidden="true" />
        </button>

        <p className="text-xs text-[#E6E2DA]/52">
          Integration-ready client validation · Connect to CRM or email API on deployment
        </p>
      </div>
    </form>
  );
}
