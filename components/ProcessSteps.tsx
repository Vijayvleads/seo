'use client';

import { useEffect, useRef, useState } from 'react';

export const steps = [
  { t: 'Audit', when: 'Week 1', d: 'I review your analytics, CRM, ad accounts, email deliverability and search visibility. You get a written gap report.' },
  { t: 'Customer and offer', when: 'Weeks 1 to 2', d: 'We define who buys, why now, and which offer gets a reply, using your closed deals rather than guesses.' },
  { t: 'Channel plan', when: 'Week 2', d: 'I pick two or three channels to start, based on deal size and sales cycle, with a budget split and targets for each.' },
  { t: 'Build and launch', when: 'Weeks 3 to 6', d: 'Tracking, landing pages, campaigns, sequences and content go live together, so results are measurable from day one.' },
  { t: 'Measure and compound', when: 'Every week after', d: 'Weekly reports on cost per qualified meeting. Each month, budget moves to what’s working.' },
];

// The connecting line fills as the visitor scrolls through the steps.
export default function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      setProgress(p);
      const items = Array.from(el.children) as HTMLElement[];
      let last = -1;
      items.forEach((it, i) => { if (it.getBoundingClientRect().top < vh * 0.8) last = i; });
      setReached(last);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  return (
    <ol className="steps" ref={ref} style={{ ['--p' as string]: progress }}>
      {steps.map((s, i) => (
        <li key={s.t} className={`step${i <= reached ? ' reached' : ''}`}>
          <span className="step-num" aria-hidden="true">{i + 1}</span>
          <h3>{s.t}</h3>
          <p className="when">{s.when}</p>
          <p>{s.d}</p>
        </li>
      ))}
    </ol>
  );
}
