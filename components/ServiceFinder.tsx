'use client';

import Link from 'next/link';
import { useState } from 'react';
import { goals, services, type Goal } from '@/lib/services';

export default function ServiceFinder() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const picked = goal ? goals.find((g) => g.id === goal) : null;
  const matches = goal ? services.filter((s) => s.goals.includes(goal)) : services;

  return (
    <div className="finder">
      <div className="finder-q">
        <p className="finder-label" id="finder-label">What do you need most right now?</p>
        <div className="finder-options" role="group" aria-labelledby="finder-label">
          {goals.map((g) => (
            <button key={g.id} type="button" className="chip" aria-pressed={goal === g.id} onClick={() => setGoal(goal === g.id ? null : g.id)}>
              {g.label}
            </button>
          ))}
        </div>
        <p className="finder-result" aria-live="polite">
          {picked
            ? `${picked.detail} I’d start with ${matches.map((m) => m.short).join(matches.length > 2 ? ', ' : ' and ')}.`
            : 'Pick a goal and the channels that fit it will light up.'}
        </p>
      </div>
      <ul className="service-grid">
        {services.map((s) => {
          const on = !goal || s.goals.includes(goal);
          return (
            <li key={s.slug} className={`service-card${on ? '' : ' dim'}${goal && on ? ' match' : ''}`}>
              <Link href={`/services/${s.slug}`}>
                <span className="sc-fit">{s.fit}</span>
                <strong className="sc-name">{s.short}</strong>
                <span className="sc-answer">{s.answer}</span>
                <span className="sc-more" aria-hidden="true">Explore {s.short}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
