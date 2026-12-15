import { NextResponse } from 'next/server';

// Session requests from the homepage booking form.
// Where leads go is an open decision (PRODUCT.md). Set LEAD_WEBHOOK_URL to any endpoint that accepts a JSON POST
// (a CRM, Make/Zapier hook, n8n, Slack workflow). Without it, production answers 503 so the form never shows a
// confirmation for a request nobody receives; development logs the lead and accepts it so the flow can be tested.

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

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (!hook) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[lead] LEAD_WEBHOOK_URL not set; development only, lead not forwarded:', lead);
      return NextResponse.json({ ok: true, forwarded: false });
    }
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  try {
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
    return NextResponse.json({ ok: true, forwarded: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
  }
}
