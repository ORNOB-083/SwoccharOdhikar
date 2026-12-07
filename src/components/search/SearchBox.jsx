'use client';

import { useMemo, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pick } from '@/data/pages';

export default function SearchBox({ items, locale, labels }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return items.filter((item) => {
      const haystack = [pick(item.title, locale), pick(item.description, locale), item.keywords ?? '']
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [query, items, locale]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.placeholder}
          aria-label={labels.placeholder}
          className="h-13 w-full rounded-full border border-border bg-card pl-12 pr-4 text-base shadow-sm transition-all duration-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {query.trim().length >= 2 && (
        <div className="mt-6">
          {results.length === 0 ? (
            <p className="text-sm text-muted-foreground">{labels.noResults}</p>
          ) : (
            <ul className="space-y-3">
              {results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
                  >
                    <div>
                      <p className="font-semibold group-hover:text-primary">{pick(item.title, locale)}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{pick(item.description, locale)}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
