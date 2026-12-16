'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICE_IDS, type HomeCopy, type ServiceId } from '@/components/home/copy';
import { track } from './Analytics';

type Values = { name: string; company: string; email: string; whatsapp: string; stage: string; service: string; description: string };
type Field = keyof Omit<Values, 'description'>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { name: '', company: '', email: '', whatsapp: '', stage: '', service: '', description: '' };

function validate(v: Values, c: HomeCopy): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 3) e.name = c.booking.errors.name;
  if (v.company.trim().length < 2) e.company = c.booking.errors.company;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = c.booking.errors.email;
  const digits = v.whatsapp.replace(/[^\d٠-٩]/g, '');
  if (digits.length < 9 || digits.length > 15) e.whatsapp = c.booking.errors.whatsapp;
  if (!v.stage) e.stage = c.booking.errors.stage;
  if (!v.service) e.service = c.booking.errors.service;
  return e;
}

export function BookingForm({ c }: { c: HomeCopy }) {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const Arrow = c.dir === 'rtl' ? ArrowLeft : ArrowRight;

  // A service row or the assistant's button links here with data-service: preselect it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-service]');
      const id = a?.dataset.service as ServiceId | undefined;
      if (id && SERVICE_IDS.includes(id)) {
        setValues((v) => ({ ...v, service: id }));
        setErrors((er) => ({ ...er, service: undefined }));
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (state === 'sent') doneRef.current?.focus();
  }, [state]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k as Field]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values, c);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, lang: c.lang, source: location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track('generate_lead', { method: 'form', page_path: location.pathname });
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  const id = (k: string) => `${uid}-${k}`;
  const fld = (k: Field, label: string, input: React.ReactNode, cls = '') => (
    <div className={`fld${cls ? ' ' + cls : ''}`} data-bad={errors[k] ? '' : undefined}>
      <label htmlFor={id(k)}>{label}</label>
      {input}
      {errors[k] ? (
        <span className="err" id={id(k + '-err')}>
          {errors[k]}
        </span>
      ) : null}
    </div>
  );
  const aria = (k: Field) => ({ id: id(k), name: k, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? id(k + '-err') : undefined });

  if (state === 'sent') {
    return (
      <div className="form" role="status">
        <div className="form__done" ref={doneRef} tabIndex={-1}>
          <b>{c.booking.sent}</b>
          <span>{c.booking.sentNext}</span>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit} aria-label={c.booking.h2}>
      {fld('name', c.booking.fields.name, <input {...aria('name')} type="text" autoComplete="name" value={values.name} onChange={set('name')} />)}
      {fld('company', c.booking.fields.company, <input {...aria('company')} type="text" autoComplete="organization" value={values.company} onChange={set('company')} />)}
      {fld('email', c.booking.fields.email, <input {...aria('email')} type="email" dir="ltr" autoComplete="email" inputMode="email" value={values.email} onChange={set('email')} />)}
      {fld('whatsapp', c.booking.fields.whatsapp, <input {...aria('whatsapp')} type="tel" dir="ltr" autoComplete="tel" inputMode="tel" value={values.whatsapp} onChange={set('whatsapp')} />)}
      {fld(
        'stage',
        c.booking.fields.stage,
        <select {...aria('stage')} value={values.stage} onChange={set('stage')}>
          <option value="" disabled>
            {c.booking.choose}
          </option>
          {c.booking.stages.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>,
      )}
      {fld(
        'service',
        c.booking.fields.service,
        <select {...aria('service')} value={values.service} onChange={set('service')}>
          <option value="" disabled>
            {c.booking.choose}
          </option>
          {c.services.items.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
          <option value="unsure">{c.booking.serviceUnsure}</option>
        </select>,
      )}
      <div className="fld fld--full">
        <label htmlFor={id('description')}>
          {c.booking.fields.description} <small>({c.booking.fields.optional})</small>
        </label>
        <textarea id={id('description')} name="description" rows={3} value={values.description} onChange={set('description')} />
      </div>
      <div className="form__end">
        <span className="form__fail" role="alert">
          {state === 'failed' ? c.booking.failed : ''}
        </span>
        <button className="btn" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? (
            <>
              {c.booking.sending}
              <span className="spin" aria-hidden="true" />
            </>
          ) : (
            <>
              {c.booking.submit}
              <Arrow aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
