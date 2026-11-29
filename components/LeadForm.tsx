'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { services, goals } from '@/lib/services';
import { getAttribution, trackLead } from '@/lib/track';
import { site } from '@/lib/site';

type Mode = 'contact' | 'audit';
type Errors = Partial<Record<'name' | 'email' | 'message' | 'company' | 'channels' | 'form', string>>;

const INDUSTRIES = ['IT services', 'Software or SaaS', 'Engineering services', 'Manufacturing', 'Professional services', 'Healthcare', 'Education', 'Other'];
const DEALS = ['Under ₹1 lakh / $1,500', '₹1 to 10 lakh / $1,500 to $12,000', '₹10 to 50 lakh / $12,000 to $60,000', 'Over ₹50 lakh / $60,000', 'Not sure yet'];
const BUDGETS = ['Under ₹50,000 / $600 a month', '₹50,000 to 2 lakh / $600 to $2,500', '₹2 to 5 lakh / $2,500 to $6,000', 'Over ₹5 lakh / $6,000', 'Not decided'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function LeadForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const startedAt = useRef(Date.now());
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [v, setV] = useState({
    name: '', email: '', phone: '', company: '', industry: '', dealSize: '', budget: '', message: '', need: 'Full marketing strategy', fax: '',
    channels: [] as string[], goals: [] as string[],
  });
  const set = (k: keyof typeof v, val: string | string[]) => setV((p) => ({ ...p, [k]: val }));
  const toggle = (k: 'channels' | 'goals', item: string) =>
    setV((p) => ({ ...p, [k]: p[k].includes(item) ? p[k].filter((x) => x !== item) : [...p[k], item] }));

  // Prefill from links like /free-audit?service=seo or the calculator's ?plan=...
  useEffect(() => {
    const svc = services.find((s) => s.slug === params.get('service'));
    const plan = params.get('plan');
    setV((p) => ({
      ...p,
      channels: svc && !p.channels.includes(svc.short) ? [...p.channels, svc.short] : p.channels,
      need: svc ? svc.short : p.need,
      message: plan && !p.message ? `${plan}\n\n` : p.message,
    }));
  }, [params]);

  const steps = mode === 'audit' ? ['Goals', 'Company', 'You'] : ['Message'];
  const last = step === steps.length - 1;

  function validate(s: number): Errors {
    const e: Errors = {};
    if (mode === 'audit' && s === 0 && v.channels.length === 0 && v.goals.length === 0) e.channels = 'Pick at least one goal or channel, or choose “Not sure yet”.';
    if (mode === 'audit' && s === 1 && v.company.trim().length < 3) e.company = 'Add your website so I can review it, like yourcompany.com.';
    if ((mode === 'contact' || s === 2)) {
      if (v.name.trim().length < 2) e.name = 'Enter your name.';
      if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address, like name@company.com.';
      if (v.message.trim().length < 10) e.message = 'Add a sentence about what you sell and who buys it.';
    }
    return e;
  }

  const focusFirstError = (e: Errors) => {
    const key = Object.keys(e)[0];
    if (key) setTimeout(() => document.getElementById(`lf-${key}`)?.focus(), 30);
  };

  async function next() {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) return focusFirstError(e);
    if (!last) {
      setStep(step + 1);
      setTimeout(() => document.getElementById('lf-step-title')?.focus(), 30);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: mode,
          ...v,
          need: mode === 'audit' ? v.channels.join(', ') || 'Not sure yet' : v.need,
          goals: v.goals,
          startedAt: startedAt.current,
          page: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        const fe = (data.fields || {}) as Errors;
        setErrors({ ...fe, form: data.error || 'Your message couldn’t be sent. Please try again or use WhatsApp.' });
        if (mode === 'audit' && (fe.name || fe.email || fe.message)) setStep(2);
        focusFirstError(fe);
        return;
      }
      trackLead({ form: mode });
      router.push(`/thank-you?type=${mode}&name=${encodeURIComponent(v.name.trim().split(' ')[0])}`);
    } catch {
      setErrors({ form: 'You seem to be offline. Check your connection and try again, or use WhatsApp.' });
    } finally {
      setBusy(false);
    }
  }

  const err = (k: keyof Errors) => errors[k] && <p className="field-error" id={`lf-${k}-err`}>{errors[k]}</p>;
  const desc = (k: keyof Errors) => (errors[k] ? `lf-${k}-err` : undefined);

  return (
    <form className={`lead-form mode-${mode}`} noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
      {mode === 'audit' && (
        <div className="lf-progress">
          <ol>
            {steps.map((s, i) => (
              <li key={s} className={i < step ? 'done' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}>
                <span>{i + 1}</span> {s}
              </li>
            ))}
          </ol>
          <div className="lf-bar"><i style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
        </div>
      )}

      {/* Hidden from people; bots fill it in and get silently ignored */}
      <div className="hp" aria-hidden="true">
        <label>Fax <input tabIndex={-1} autoComplete="off" value={v.fax} onChange={(e) => set('fax', e.target.value)} /></label>
      </div>

      <div className="lf-step" key={step}>
        {mode === 'audit' && step === 0 && (
          <>
            <h2 className="lf-title" id="lf-step-title" tabIndex={-1}>What should marketing deliver for you?</h2>
            <fieldset className="chips-field" aria-describedby={desc('channels')}>
              <legend>Your main goals</legend>
              <div className="chip-row">
                {goals.map((g) => (
                  <button key={g.id} type="button" className="chip" aria-pressed={v.goals.includes(g.label)} onClick={() => toggle('goals', g.label)}>{g.label}</button>
                ))}
              </div>
            </fieldset>
            <fieldset className="chips-field" id="lf-channels" tabIndex={-1}>
              <legend>Channels you’re curious about <span className="opt">(optional)</span></legend>
              <div className="chip-row">
                {[...services.map((s) => s.short), 'Not sure yet'].map((c) => (
                  <button key={c} type="button" className="chip" aria-pressed={v.channels.includes(c)} onClick={() => toggle('channels', c)}>{c}</button>
                ))}
              </div>
            </fieldset>
            {err('channels')}
          </>
        )}

        {mode === 'audit' && step === 1 && (
          <>
            <h2 className="lf-title" id="lf-step-title" tabIndex={-1}>Tell me about the business</h2>
            <div className="field">
              <label htmlFor="lf-company">Company website</label>
              <input id="lf-company" type="text" inputMode="url" autoComplete="url" placeholder="yourcompany.com" value={v.company} onChange={(e) => set('company', e.target.value)} aria-invalid={!!errors.company} aria-describedby={desc('company')} />
              {err('company')}
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="lf-industry">Industry</label>
                <select id="lf-industry" value={v.industry} onChange={(e) => set('industry', e.target.value)}>
                  <option value="">Choose one</option>
                  {INDUSTRIES.map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="lf-deal">Average deal size</label>
                <select id="lf-deal" value={v.dealSize} onChange={(e) => set('dealSize', e.target.value)}>
                  <option value="">Choose one</option>
                  {DEALS.map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="lf-budget">Monthly marketing budget, including ad spend</label>
              <select id="lf-budget" value={v.budget} onChange={(e) => set('budget', e.target.value)}>
                <option value="">Choose one</option>
                {BUDGETS.map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
          </>
        )}

        {(mode === 'contact' || step === 2) && (
          <>
            {mode === 'audit' && <h2 className="lf-title" id="lf-step-title" tabIndex={-1}>Where should I send the audit?</h2>}
            <div className="field-row">
              <div className="field">
                <label htmlFor="lf-name">Your name</label>
                <input id="lf-name" type="text" autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={desc('name')} />
                {err('name')}
              </div>
              <div className="field">
                <label htmlFor="lf-email">Work email</label>
                <input id="lf-email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={desc('email')} />
                {err('email')}
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="lf-phone">Phone or WhatsApp <span className="opt">(optional)</span></label>
                <input id="lf-phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} />
              </div>
              {mode === 'contact' ? (
                <div className="field">
                  <label htmlFor="lf-need">What you need</label>
                  <select id="lf-need" value={v.need} onChange={(e) => set('need', e.target.value)}>
                    <option>Full marketing strategy</option>
                    {services.map((s) => <option key={s.slug}>{s.short}</option>)}
                    <option>Not sure yet</option>
                  </select>
                </div>
              ) : <div className="field" />}
            </div>
            {mode === 'contact' && (
              <div className="field">
                <label htmlFor="lf-company">Company website <span className="opt">(optional)</span></label>
                <input id="lf-company" type="text" inputMode="url" autoComplete="url" placeholder="yourcompany.com" value={v.company} onChange={(e) => set('company', e.target.value)} />
              </div>
            )}
            <div className="field">
              <label htmlFor="lf-message">What you sell and who buys it</label>
              <textarea id="lf-message" rows={5} placeholder="For example: we build custom ERP software for mid-size manufacturers in the US." value={v.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!errors.message} aria-describedby={desc('message')} />
              {err('message')}
            </div>
          </>
        )}
      </div>

      {errors.form && <p className="form-error" role="alert">{errors.form} <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Open WhatsApp</a></p>}

      <div className="lf-actions">
        {mode === 'audit' && step > 0 && (
          <button type="button" className="btn btn-line" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</button>
        )}
        <button type="submit" className="btn btn-solid" disabled={busy}>
          {busy ? 'Sending…' : last ? (mode === 'audit' ? 'Request my free audit' : 'Send message') : 'Continue'}
        </button>
      </div>
      {last && <p className="lf-note">Your details go only to {site.person}. You’ll get a confirmation email straight away. <a href="/privacy">Privacy</a></p>}
    </form>
  );
}
