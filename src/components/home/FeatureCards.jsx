import { getTranslations } from 'next-intl/server';
import { Scale, ShieldCheck, Shield, HeartHandshake, PlayCircle, PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { FEATURES } from '@/data/features';
import { cn } from '@/lib/utils';

const ICONS = {
  Scale,
  ShieldCheck,
  Shield,
  HeartHandshake,
  PlayCircle,
  PhoneCall,
};

export default async function FeatureCards() {
  const t = await getTranslations('home.features');
  const tHome = await getTranslations('home');

  return (
    <section
      aria-labelledby="explore-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <h2 id="explore-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
        {tHome('exploreTitle')}
      </h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ key, href, icon }) => {
          const Icon = ICONS[icon];
          return (
            <article
              key={key}
              className="card group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none"
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold">
                <Link
                  href={href}
                  className={cn(
                    'card-link rounded-sm hover:text-primary',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
                  )}
                >
                  {t(`${key}.title`)}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {t(`${key}.description`)}
              </p>
              <span
                aria-hidden="true"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 motion-reduce:transition-none" />
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
