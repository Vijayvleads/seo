'use client';

import { useMemo, useState } from 'react';

type Item = { q: string; a: string; group?: string };

export default function FaqList({ items, searchable = false }: { items: Item[]; searchable?: boolean }) {
  const groups = useMemo(() => Array.from(new Set(items.map((i) => i.group).filter(Boolean))) as string[], [items]);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string>('All');

  const shown = items.filter((i) => {
    const inGroup = group === 'All' || i.group === group;
    const q = query.trim().toLowerCase();
    return inGroup && (!q || i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q));
  });

  return (
    <div className="faq-wrap">
      {searchable && (
        <div className="faq-tools">
          <label className="faq-search">
            <span className="visually-hidden">Search questions</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m13 13 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            <input type="search" placeholder="Search questions, for example “budget”" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          {groups.length > 1 && (
            <div className="chip-row" role="group" aria-label="Filter by topic">
              {['All', ...groups].map((g) => (
                <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>
              ))}
            </div>
          )}
          <p className="faq-count" aria-live="polite">Showing {shown.length} of {items.length} questions</p>
        </div>
      )}
      <div className="faq-list">
        {shown.map((f, i) => (
          <details key={f.q} open={i === 0 && !query}>
            <summary>{f.q}</summary>
            <div className="faq-answer"><p className="answer">{f.a}</p></div>
          </details>
        ))}
        {shown.length === 0 && (
          <p className="faq-empty">No questions match “{query}”. Try a shorter word, or <a href="/contact">ask me directly</a>.</p>
        )}
      </div>
    </div>
  );
}
