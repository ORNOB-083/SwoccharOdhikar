import { Link } from '@/i18n/navigation';
import { ArrowRight, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { pick } from '@/data/pages';
import { getCategoryById } from '@/lib/laws';

export default function LawCard({ law, locale }) {
  const category = getCategoryById(law.category);
  return (
    <article className="card group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg motion-reduce:transition-none">
      <div className="flex items-center gap-2 text-xs font-semibold">
        {category && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
            {pick(category.label, locale)}
          </span>
        )}
        {law.year && (
          <span className="text-muted-foreground">{law.year}</span>
        )}
        {law.priority === 'highest' && (
          <span className="rounded-full bg-warning/15 px-3 py-1 text-warning">
            {pick({ en: 'Key law', bn: 'মূল আইন' }, locale)}
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold">
        <Link
          href={`/laws/${law.slug}`}
          className={cn(
            'card-link rounded-sm hover:text-primary',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
          )}
        >
          {pick(law.title, locale)}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {pick(law.description, locale)}
      </p>
      <span
        aria-hidden="true"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
      >
        <BookOpen className="h-4 w-4" />
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 motion-reduce:transition-none" />
      </span>
    </article>
  );
}
