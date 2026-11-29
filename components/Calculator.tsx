'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

type Cur = 'INR' | 'USD' | 'EUR';
const PRESETS: Record<Cur, { goal: number; deal: number; locale: string; step: number }> = {
  INR: { goal: 5000000, deal: 800000, locale: 'en-IN', step: 50000 },
  USD: { goal: 150000, deal: 25000, locale: 'en-US', step: 1000 },
  EUR: { goal: 120000, deal: 20000, locale: 'en-IE', step: 1000 },
};

function useTween(value: number, ms = 600) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(value); from.current = value; return; }
    const start = performance.now();
    const a = from.current;
    let id = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(a + (value - a) * e);
      if (k < 1) id = requestAnimationFrame(tick);
      else from.current = value;
    };
    id = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(id); from.current = value; };
  }, [value, ms]);
  return Math.round(shown);
}

function Num({ v }: { v: number }) {
  const n = useTween(v);
  return <>{n.toLocaleString('en-IN')}</>;
}

export default function Calculator({ heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  const [cur, setCur] = useState<Cur>('INR');
  const [goal, setGoal] = useState(PRESETS.INR.goal);
  const [deal, setDeal] = useState(PRESETS.INR.deal);
  const [close, setClose] = useState(25);
  const [m2o, setM2o] = useState(40);
  const [l2m, setL2m] = useState(15);

  const fmt = useMemo(() => new Intl.NumberFormat(PRESETS[cur].locale, { style: 'currency', currency: cur, maximumFractionDigits: 0 }), [cur]);

  const r = useMemo(() => {
    const deals = Math.max(1, Math.ceil(goal / Math.max(deal, 1)));
    const opps = Math.ceil(deals / (close / 100));
    const meetings = Math.ceil(opps / (m2o / 100));
    const leads = Math.ceil(meetings / (l2m / 100));
    return { deals, opps, meetings, leads, perMonth: Math.ceil(meetings / 3), perWeek: Math.ceil(meetings / 13), leadsMonth: Math.ceil(leads / 3) };
  }, [goal, deal, close, m2o, l2m]);

  const switchCur = (c: Cur) => { setCur(c); setGoal(PRESETS[c].goal); setDeal(PRESETS[c].deal); };
  const H = heading;
  const stages = [
    { k: 'Leads', v: r.leads },
    { k: 'Meetings', v: r.meetings },
    { k: 'Opportunities', v: r.opps },
    { k: 'Deals won', v: r.deals },
  ];
  const auditHref = `/free-audit?plan=${encodeURIComponent(`Revenue goal ${fmt.format(goal)} per quarter: about ${r.meetings} meetings and ${r.leads} leads per quarter.`)}`;

  return (
    <div className="calc">
      <form className="calc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Pipeline calculator inputs">
        <div className="seg" role="group" aria-label="Currency">
          {(Object.keys(PRESETS) as Cur[]).map((c) => (
            <button key={c} type="button" aria-pressed={cur === c} onClick={() => switchCur(c)}>{c}</button>
          ))}
        </div>
        <label className="calc-field">
          <span>New revenue goal per quarter</span>
          <input type="number" inputMode="numeric" min={0} step={PRESETS[cur].step} value={goal} onChange={(e) => setGoal(Math.max(0, Number(e.target.value)))} />
          <small>{fmt.format(goal)}</small>
        </label>
        <label className="calc-field">
          <span>Average deal size</span>
          <input type="number" inputMode="numeric" min={1} step={PRESETS[cur].step} value={deal} onChange={(e) => setDeal(Math.max(1, Number(e.target.value)))} />
          <small>{fmt.format(deal)}</small>
        </label>
        {[
          { label: 'Lead to meeting', v: l2m, set: setL2m, min: 2, max: 60, hint: 'Share of leads who agree to a sales call' },
          { label: 'Meeting to opportunity', v: m2o, set: setM2o, min: 5, max: 90, hint: 'Share of calls that become a real proposal' },
          { label: 'Opportunity to won deal', v: close, set: setClose, min: 5, max: 90, hint: 'Your close rate on proposals' },
        ].map((f) => (
          <label key={f.label} className="calc-field range">
            <span>{f.label} <b>{f.v}%</b></span>
            <input type="range" min={f.min} max={f.max} value={f.v} onChange={(e) => f.set(Number(e.target.value))} style={{ ['--fill' as string]: `${((f.v - f.min) / (f.max - f.min)) * 100}%` }} />
            <small>{f.hint}</small>
          </label>
        ))}
      </form>

      <div className="calc-out" aria-live="polite">
        <H className="calc-headline">
          You need about <span className="calc-big"><Num v={r.meetings} /></span> sales meetings a quarter
        </H>
        <p className="calc-sub">
          That’s roughly <b><Num v={r.perMonth} /></b> a month, or <b><Num v={r.perWeek} /></b> a week, from <b><Num v={r.leadsMonth} /></b> new leads a month.
        </p>
        <ol className="funnel">
          {stages.map((s) => (
            <li key={s.k} style={{ ['--w' as string]: `${Math.max(14, (s.v / r.leads) * 100)}%` }}>
              <span className="f-bar" />
              <span className="f-label">{s.k}</span>
              <span className="f-val"><Num v={s.v} /></span>
            </li>
          ))}
        </ol>
        <div className="calc-cta">
          <Link className="btn btn-solid" href={auditHref}>Get a plan to hit this number</Link>
          <p>I’ll show you which channels can produce {r.perMonth} meetings a month for your market, and what it should cost.</p>
        </div>
      </div>
    </div>
  );
}
