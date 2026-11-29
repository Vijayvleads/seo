import { NextResponse } from 'next/server';
import { mailConfigured, sendLeadEmails, type Lead } from '@/lib/mail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Simple per-instance rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'The form data could not be read. Refresh the page and try again.' }, { status: 400 });
  }

  // Spam traps: a hidden field humans never fill, and a minimum time on the form.
  const startedAt = Number(body.startedAt || 0);
  if (str(body.fax, 200) || (startedAt && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many messages from this connection. Try again in a few minutes, or use WhatsApp.' }, { status: 429 });
  }

  const formType = body.formType === 'audit' ? 'audit' : 'contact';
  const lead: Lead = {
    formType,
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    phone: str(body.phone, 40),
    company: str(body.company, 200),
    industry: str(body.industry, 120),
    need: str(body.need, 120),
    goals: Array.isArray(body.goals) ? body.goals.slice(0, 8).map((g) => str(g, 80)).filter(Boolean) : [],
    dealSize: str(body.dealSize, 80),
    budget: str(body.budget, 80),
    message: str(body.message, 5000),
    page: str(body.page, 300),
    attribution:
      body.attribution && typeof body.attribution === 'object'
        ? Object.fromEntries(
            Object.entries(body.attribution as Record<string, unknown>)
              .slice(0, 12)
              .map(([k, v]) => [str(k, 40), str(v, 300)])
          )
        : {},
  };

  const errors: Record<string, string> = {};
  if (lead.name.length < 2) errors.name = 'Enter your name.';
  if (!EMAIL.test(lead.email)) errors.email = 'Enter a valid email address, like name@company.com.';
  if (lead.message.length < 10) errors.message = 'Add a sentence about what you sell and who buys it.';
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: 'Some fields need attention.', fields: errors }, { status: 422 });
  }

  if (!mailConfigured()) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[contact] Email not configured. Lead received:', lead);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error('[contact] SMTP_USER and SMTP_PASS are not set.');
    return NextResponse.json(
      { ok: false, error: 'The form isn’t connected to email yet. Please email bvijay2202@gmail.com or use WhatsApp.' },
      { status: 503 }
    );
  }

  try {
    await sendLeadEmails(lead);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] Send failed:', err);
    return NextResponse.json(
      { ok: false, error: 'Your message couldn’t be sent right now. Please email bvijay2202@gmail.com or use WhatsApp.' },
      { status: 502 }
    );
  }
}
