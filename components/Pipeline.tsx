'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { services } from '@/lib/services';

const Y = [45, 120, 195, 270, 345, 420, 495];
const wire = (y: number) => (y === 270 ? 'M158 270H318' : `M158 ${y}C238 ${y} 238 270 318 270`);

export default function Pipeline() {
  const [active, setActive] = useState(-1);
  const items = useRef<(HTMLElement | null)[]>([]);
  const total = services.length;

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const trigger = window.innerHeight * 0.55;
      let a = -1;
      items.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < trigger) a = i;
      });
      setActive(a);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const full = active === total - 1;
  const cls = (i: number) => `${i <= active ? 'lit' : ''}${i === active ? ' current' : ''}`;

  return (
    <div className={`channels${full ? ' pipe-full' : ''}`}>
      <aside className="pipe-stage" aria-label="Channel pipeline diagram">
        <svg viewBox="0 0 480 540" role="img" aria-labelledby="pipe-title" focusable="false">
          <title id="pipe-title">Seven marketing channels merging into one qualified sales pipeline</title>
          <g aria-hidden="true">
            {Y.map((y) => <path key={`b${y}`} className="wire-base" d={wire(y)} />)}
            {Y.map((y, i) => <path key={`w${y}`} className={`wire ${cls(i)}`} pathLength={1} d={wire(y)} />)}
            <path className="trunk" d="M318 270H352" strokeWidth={3 + (active + 1) * 2.4} />
            <g className="outcome">
              <rect x="350" y="218" width="124" height="104" rx="22" />
              <text x="412" y="258" textAnchor="middle">Qualified</text>
              <text x="412" y="278" textAnchor="middle">pipeline</text>
              <text className="count" x="412" y="302" textAnchor="middle">{active + 1} of {total} live</text>
            </g>
          </g>
          {services.map((s, i) => (
            <a key={s.slug} className={`node ${cls(i)}`} href={`#ch-${s.slug}`}>
              <rect x="8" y={Y[i] - 22} width="150" height="44" rx="22" />
              <text x="83" y={Y[i] + 5} textAnchor="middle">{s.short}</text>
            </a>
          ))}
        </svg>
        <p className="pipe-caption">
          Now reading: <b>{services[Math.max(active, 0)].short}</b>
        </p>
        <div className="mini" aria-hidden="true">
          <ol>
            {services.map((s, i) => <li key={s.slug} className={cls(i)}>{s.short}</li>)}
          </ol>
          <div className="mini-track"><i style={{ width: `${((active + 1) / total) * 100}%` }} /></div>
        </div>
      </aside>

      <div className="channel-list">
        {services.map((s, i) => (
          <article key={s.slug} id={`ch-${s.slug}`} className="channel" ref={(el) => { items.current[i] = el; }} aria-labelledby={`ch-${s.slug}-t`}>
            <span className="fit">{s.fit}</span>
            <h3 id={`ch-${s.slug}-t`}>{s.name}</h3>
            <p className="answer">{s.answer}</p>
            <ul className="does">
              {s.included.slice(0, 3).map((x) => <li key={x}>{x}</li>)}
            </ul>
            <Link className="text-link" href={`/services/${s.slug}`}>How I run {s.short}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
