import { NextResponse } from 'next/server';

// Session requests from the booking form.
// Leads are stored in Supabase (table public.leads, supabase/migrations) when SUPABASE_URL and SUPABASE_SECRET_KEY
// are set. The secret key lives only in the host's environment settings, never in the repo; the table has row level
// security on and no public policy, so only this route can write and nobody outside can read.
// LEAD_WEBHOOK_URL is optional: any endpoint that takes a JSON POST (email relay, CRM, Make/Zapier, n8n, Slack).
// With Supabase it is a notification and its failure does not lose the lead; without Supabase it is the store.
// RESEND_API_KEY + LEAD_ALERT_TO (optional LEAD_ALERT_FROM) send an email alert per lead through Resend. When the
// database does not answer, that email carries the lead instead and says it was not saved; only if it fails too does the
// visitor see an error.
// With neither store, production answers 503 so the form never confirms a request nobody receives; development logs
// the lead and accepts it so the flow can be tested.

const SERVICES = new Set(['web', 'erp', 'automation', 'cloud', 'brand', 'marketing', 'video', 'photo', 'unsure']);
const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_json' }, { status: 400 });
  }

  const lead = {
    name: clip(body.name, 120),
    company: clip(body.company, 160),
    email: clip(body.email, 200),
    whatsapp: clip(body.whatsapp, 40),
    stage: clip(body.stage, 60),
    service: clip(body.service, 20),
    description: clip(body.description, 3000),
    lang: body.lang === 'en' ? 'en' : 'ar',
    source: clip(body.source, 40),
    receivedAt: new Date().toISOString(),
  };

  const digits = lead.whatsapp.replace(/[^\d٠-٩]/g, '');
  const valid =
    lead.name.length >= 3 &&
    lead.company.length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email) &&
    digits.length >= 9 &&
    digits.length <= 15 &&
    lead.stage.length > 0 &&
    SERVICES.has(lead.service);
  if (!valid) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 });

  const dbUrl = process.env.SUPABASE_URL;
  const dbKey = process.env.SUPABASE_SECRET_KEY;
  const hook = process.env.LEAD_WEBHOOK_URL;

  if (!(dbUrl && dbKey) && !hook) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[lead] no lead store configured; development only, lead not stored:', lead);
      return NextResponse.json({ ok: true, stored: false });
    }
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  if (dbUrl && dbKey) {
    if (!(await store(dbUrl, dbKey, lead))) {
      if (await alert(lead, false)) return NextResponse.json({ ok: true, stored: false, forwarded: true });
      return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
    }
    if (hook && !(await notify(hook, lead))) console.error('[lead] stored, but the webhook notification failed');
    await alert(lead);
    return NextResponse.json({ ok: true, stored: true });
  }

  if (!(await notify(hook!, lead))) return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
  await alert(lead);
  return NextResponse.json({ ok: true, stored: false, forwarded: true });
}

type Lead = Record<string, string>;

async function store(url: string, key: string, lead: Lead): Promise<boolean> {
  const { receivedAt, ...row } = lead;
  const headers: Record<string, string> = { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
  // Legacy service_role keys are JWTs and also go in Authorization; new sb_secret_ keys go in apikey only.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/leads`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ ...row, received_at: receivedAt }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('[lead] supabase insert failed', res.status, await res.text().catch(() => ''));
    return res.ok;
  } catch (err) {
    console.error('[lead] supabase insert failed', err);
    return false;
  }
}

async function notify(hook: string, lead: Lead): Promise<boolean> {
  try {
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

const SERVICE_NAMES: Record<string, string> = {
  web: 'Website', erp: 'ERP / systems', automation: 'Automation', cloud: 'Cloud', brand: 'Brand',
  marketing: 'Marketing', video: 'Video', photo: 'Photography', unsure: 'Not sure yet',
};
const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// One email per lead to the team inbox, through Resend. Reply-To is the lead, so answering the alert answers them.
// Answers whether the email was accepted. stored false: the database did not take the lead, so this email is its only copy.
async function alert(lead: Lead, stored = true): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_ALERT_TO;
  if (!key || !to) return false;
  const from = process.env.LEAD_ALERT_FROM || 'Lubb Integrated <website@lubbintegrated.com>';
  const service = SERVICE_NAMES[lead.service] ?? lead.service;
  const rows: [string, string][] = [
    ['Name', lead.name], ['Company', lead.company], ['Email', lead.email], ['WhatsApp', lead.whatsapp],
    ['Stage', lead.stage], ['Service', service], ['Language', lead.lang === 'en' ? 'English' : 'Arabic'],
    ['Source', lead.source || '—'], ['Received', lead.receivedAt],
  ];
  const warning = stored ? '' : 'NOT SAVED: the database did not answer, so this email is the only copy of this request.';
  const text = `${warning && `${warning}\n\n`}${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${lead.description || '(no description)'}`;
  const html = `${warning && `<p style="font:14px/1.5 sans-serif"><b>${warning}</b></p>`}<table cellpadding="6" style="font:14px/1.5 sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td dir="auto"><b>${esc(v)}</b></td></tr>`)
    .join('')}</table><p dir="auto" style="font:14px/1.6 sans-serif;white-space:pre-wrap">${esc(
    lead.description || '(no description)'
  )}</p>`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((a) => a.trim()).filter(Boolean),
        reply_to: lead.email,
        subject: `${stored ? '' : 'NOT SAVED – '}New lead: ${lead.name} (${lead.company}) – ${service}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('[lead] alert email failed', res.status, await res.text().catch(() => ''));
    return res.ok;
  } catch (err) {
    console.error('[lead] alert email failed', err);
    return false;
  }
}
