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
  const [submittedPayload, setSubmittedPayload] = useState<FormValues | null>(null);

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
      nextErrors.service = 'Please select the primary capability you need.';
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

  const handleChange = (field: keyof FormValues, value: string) => {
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
        className="rounded-2xl border border-[#111112]/15 bg-[#F9F6F0] p-7 text-[#111112] md:p-9"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#1FB29A]"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#713B46]">
              Brief Validated &amp; Ready
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#111112] md:text-3xl">
              Thank you, {submittedPayload.name}.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5C554E]">
              Your {mode === 'quote' ? 'quote request' : 'project inquiry'} for{' '}
              <span className="font-medium text-[#111112]">
                {submittedPayload.service}
              </span>{' '}
              has been validated and structured for dispatch.
            </p>

            <dl className="mt-6 grid gap-4 border-y border-[#111112]/12 py-5 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#713B46]">
                  Business Email
                </dt>
                <dd className="mt-1 text-[#111112]">{submittedPayload.email}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#713B46]">
                  Company
                </dt>
                <dd className="mt-1 text-[#111112]">
                  {submittedPayload.company || 'Not specified'}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#713B46]">
                  Capability
                </dt>
                <dd className="mt-1 text-[#111112]">{submittedPayload.service}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#713B46]">
                  Estimated Budget
                </dt>
                <dd className="mt-1 text-[#111112]">{submittedPayload.budget}</dd>
              </div>
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-[#5C554E]">
              Integration Notice: This form validates inquiry payloads client-side. Connect your preferred CRM webhook or transactional email service on deployment to route live submissions.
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
              className="mt-6 lubb-btn-secondary-light"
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
      className="rounded-2xl border border-[#111112]/12 bg-[#F9F6F0] p-6 text-[#111112] md:p-9"
    >
      <div className="border-b border-[#111112]/12 pb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#713B46]">
          {mode === 'quote' ? 'Project Scoping Brief' : 'Project Inquiry'}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#111112]">
          {mode === 'quote'
            ? 'Request a Tailored Proposal'
            : 'Tell us about your project'}
        </h3>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-[#111112]/85"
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
            className="mt-2 w-full rounded-lg border border-[#111112]/16 bg-[#F2EEE5]/65 px-4 py-3 text-sm text-[#111112] placeholder:text-[#5C554E]/60 transition-colors focus:border-[#1FB29A] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-[#713B46]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-[#111112]/85"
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
            className="mt-2 w-full rounded-lg border border-[#111112]/16 bg-[#F2EEE5]/65 px-4 py-3 text-sm text-[#111112] placeholder:text-[#5C554E]/60 transition-colors focus:border-[#1FB29A] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-[#713B46]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-medium text-[#111112]/85"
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
            className="mt-2 w-full rounded-lg border border-[#111112]/16 bg-[#F2EEE5]/65 px-4 py-3 text-sm text-[#111112] placeholder:text-[#5C554E]/60 transition-colors focus:border-[#1FB29A] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-medium text-[#111112]/85"
          >
            Primary Capability *
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className="mt-2 w-full rounded-lg border border-[#111112]/16 bg-[#F2EEE5]/65 px-4 py-3 text-sm text-[#111112] transition-colors focus:border-[#1FB29A] focus:bg-[#FFFFFF] focus:outline-none"
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Integrated Strategy, Creative, Technology & Growth">
              Integrated Partnership (All Pillars)
            </option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-budget"
          className="block text-xs font-medium text-[#111112]/85"
        >
          Estimated Budget Range
        </label>
        <select
          id="contact-budget"
          name="budget"
          value={values.budget}
          onChange={(e) => handleChange('budget', e.target.value)}
          className="mt-2 w-full rounded-lg border border-[#111112]/16 bg-[#F2EEE5]/65 px-4 py-3 text-sm text-[#111112] transition-colors focus:border-[#1FB29A] focus:bg-[#FFFFFF] focus:outline-none"
        >
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-description"
          className="block text-xs font-medium text-[#111112]/85"
        >
          Project Overview *
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={4}
          required
          value={values.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Outline your objectives, target markets, timeline, and desired deliverables..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? 'contact-description-error' : undefined
          }
          className="mt-2 w-full rounded-lg border border-[#111112]/16 bg-[#F2EEE5]/65 px-4 py-3 text-sm text-[#111112] placeholder:text-[#5C554E]/60 transition-colors focus:border-[#1FB29A] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {errors.description && (
          <p
            id="contact-description-error"
            className="mt-2 flex items-center gap-1.5 text-xs text-[#713B46]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="group lubb-btn-primary">
          <span>
            {mode === 'quote' ? 'Submit Quote Request' : 'Send Project Inquiry'}
          </span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>

        <p className="text-xs text-[#5C554E]">
          Validated client-side · Ready for CRM webhook
        </p>
      </div>
    </form>
  );
}
