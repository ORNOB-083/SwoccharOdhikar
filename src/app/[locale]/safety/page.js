import { setRequestLocale } from 'next-intl/server';
import { Shield, Lock, HeartHandshake, Camera } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { pageHeaders, pick } from '@/data/pages';
import { safetyCategories, safetyChecklist } from '@/data/safety';
import SafetyChecklist from '@/components/safety/SafetyChecklist';

const icons = { Shield, Lock, HeartHandshake, Camera };

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.safety;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

export default async function SafetyPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.safety;

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {safetyCategories.map((cat) => {
            const Icon = icons[cat.icon] ?? Shield;
            return (
              <section
                key={cat.id}
                aria-labelledby={`safety-${cat.id}`}
                className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 id={`safety-${cat.id}`} className="text-lg font-bold">
                    {pick(cat.title, locale)}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {pick(cat.items, locale).map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <SafetyChecklist
          title={pick(safetyChecklist.title, locale)}
          hint={pick(safetyChecklist.hint, locale)}
          items={safetyChecklist.items.map((item) => pick(item, locale))}
          labels={{
            completed: pick(
              { en: 'completed', bn: 'সম্পন্ন' },
              locale,
            ),
          }}
        />
      </div>
    </>
  );
}
