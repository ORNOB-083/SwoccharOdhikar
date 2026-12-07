'use client';

import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

export default function SafetyChecklist({ title, hint, items, labels }) {
  const [checked, setChecked] = useState(() => items.map(() => false));
  const done = checked.filter(Boolean).length;

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={items.length} aria-label={title}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${(done / items.length) * 100}%` }}
        />
      </div>
      <p className="mt-2 text-xs font-medium text-muted-foreground">
        {done}/{items.length} {labels.completed}
      </p>
      <ul className="mt-5 space-y-3">
        {items.map((item, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
              aria-pressed={checked[i]}
              className="flex w-full items-start gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {checked[i] ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              )}
              <span className={checked[i] ? 'text-muted-foreground line-through' : ''}>{item}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
