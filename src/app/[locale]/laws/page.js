import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHeader from '@/components/PageHeader';
import { buttonVariants } from '@/components/ui/button';
import LawsExplorer from '@/components/laws/LawsExplorer';
import { cn } from '@/lib/utils';
import { allLaws, lawCategories } from '@/lib/laws';
import { pageHeaders, pick } from '@/data/pages';
import { legalDisclaimer } from '@/data/laws';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.laws;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

export default async function LawsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.laws;
  const labels = {
    categoryLabel: pick({ en: 'Category', bn: 'বিষয়' }, locale),
    allCategories: pick({ en: 'All categories', bn: 'সব বিষয়' }, locale),
    sortLabel: pick({ en: 'Sort', bn: 'সাজান' }, locale),
    sortAZ: pick({ en: 'A – Z', bn: 'অক্ষরে (A–Z)' }, locale),
    sortYearDesc: pick({ en: 'Newest first', bn: 'নতুন আগে' }, locale),
    sortYearAsc: pick({ en: 'Oldest first', bn: 'পুরোনো আগে' }, locale),
    resultCount: pick({ en: '{count} laws', bn: '{count} টি আইন' }, locale),
  };

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category overview */}
        <section aria-labelledby="law-categories">
          <h2 id="law-categories" className="text-2xl font-bold tracking-tight">
            {pick({ en: 'Browse by category', bn: 'বিষয় অনুযায়ী দেখুন' }, locale)}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lawCategories.map((c) => {
              const count = allLaws.filter((l) => l.category === c.id).length;
              return (
                <li key={c.id}>
                  <Link
                    href={`/laws/category/${c.id}`}
                    className="card group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
                  >
                    <h3 className="text-base font-semibold group-hover:text-primary">
                      {pick(c.label, locale)}
                    </h3>
                    <p className="mt-1 flex-1 text-sm text-muted-foreground">
                      {pick(c.description, locale)}
                    </p>
                    <p className="mt-3 text-xs font-medium text-primary">
                      {count} {pick({ en: 'laws', bn: 'টি আইন' }, locale)}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Explorer */}
        <section aria-labelledby="law-explorer" className="mt-14">
          <h2 id="law-explorer" className="text-2xl font-bold tracking-tight">
            {pick({ en: 'All laws', bn: 'সব আইন' }, locale)}
          </h2>
          <div className="mt-6">
            <LawsExplorer
              laws={allLaws}
              categories={lawCategories}
              locale={locale}
              labels={labels}
            />
          </div>
        </section>

        {/* Disclaimer */}
        <section aria-labelledby="disclaimer" className="mt-14">
          <h2 id="disclaimer" className="text-2xl font-bold tracking-tight">
            {pick({ en: 'Important Disclaimer', bn: 'গুরুত্বপূর্ণ সতর্কতা' }, locale)}
          </h2>
          <p className="mt-4 rounded-xl border border-warning/30 bg-warning/10 p-5 text-sm">
            {pick(legalDisclaimer, locale)}
          </p>
          <div className="mt-6">
            <Link href="/help" className={cn(buttonVariants({ variant: 'primary' }))}>
              {pick({ en: 'Get Help', bn: 'সাহায্য নিন' }, locale)}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
