'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

type State = { time: string; open: boolean; month: string; next: string };

function compute(): State {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: site.timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
  const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const h = Number(get('hour')) + Number(get('minute')) / 60;
  const open = site.hours.days.includes(dayIdx) && h >= site.hours.open && h < site.hours.close;
  const time = new Intl.DateTimeFormat('en-IN', { timeZone: site.timeZone, hour: 'numeric', minute: '2-digit', hour12: true }).format(now);
  const month = new Intl.DateTimeFormat('en-IN', { timeZone: site.timeZone, month: 'long', year: 'numeric' }).format(now);
  const next = h < site.hours.open && site.hours.days.includes(dayIdx) ? 'today at 9:30 am IST' : 'next working day from 9:30 am IST';
  return { time, open, month, next };
}

export default function LiveStatus({ compact = false }: { compact?: boolean }) {
  const [s, setS] = useState<State | null>(null);
  useEffect(() => {
    setS(compute());
    const id = setInterval(() => setS(compute()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`live${compact ? ' live-compact' : ''}`} aria-live="polite">
      <p className="live-line">
        <span className={`live-dot${s?.open ? ' on' : ''}`} aria-hidden="true" />
        {s ? (s.open ? 'Online now in Bengaluru' : `Offline, back ${s.next}`) : 'Based in Bengaluru'}
        {s && <span className="live-time">{s.time} IST</span>}
      </p>
      {!compact && <p className="live-sub">{s ? `Booking strategy calls for ${s.month}` : 'Booking strategy calls this month'}</p>}
    </div>
  );
}
