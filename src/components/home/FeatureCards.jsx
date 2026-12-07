import { getTranslations } from 'next-intl/server';
import { Scale, ShieldCheck, Shield, HeartHandshake, PlayCircle, PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { FEATURES } from '@/data/features';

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

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-label="Features">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ key, href, icon }) => {
          const Icon = ICONS[icon];
          return (
            <Link
              key={key}
              href={href}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold">{t(`${key}.title`)}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(`${key}.description`)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
