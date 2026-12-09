'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import LawCard from './LawCard';
import { sortLaws } from '@/lib/laws';
import { pick } from '@/data/pages';

export default function LawsExplorer({ laws, categories, locale, labels }) {
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('az');
  const reduceMotion = useReducedMotion();

  const results = useMemo(() => {
    const list = category === 'all' ? laws : laws.filter((l) => l.category === category);
    return sortLaws(list, sort, locale);
  }, [laws, category, sort, locale]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-end">
        <div className="flex gap-3">
          <div>
            <label htmlFor="laws-category" className="mb-2 flex items-center gap-1.5 text-sm font-medium">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              {labels.categoryLabel}
            </label>
            <select
              id="laws-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-12 rounded-full border border-border bg-card px-4 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="all">{labels.allCategories}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {pick(c.label, locale)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="laws-sort" className="mb-2 block text-sm font-medium">
              {labels.sortLabel}
            </label>
            <select
              id="laws-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-12 rounded-full border border-border bg-card px-4 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="az">{labels.sortAZ}</option>
              <option value="year-desc">{labels.sortYearDesc}</option>
              <option value="year-asc">{labels.sortYearAsc}</option>
            </select>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {labels.resultCount.replace('{count}', String(results.length))}
      </p>

      <motion.ul
        layout={!reduceMotion}
        className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {results.map((law) => (
            <motion.li
              key={law.slug}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <LawCard law={law} locale={locale} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
