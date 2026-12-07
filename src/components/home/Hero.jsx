import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default async function Hero() {
  const t = await getTranslations('home');

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_-10%,theme(colors.primary/15),transparent),radial-gradient(40rem_24rem_at_90%_20%,theme(colors.accent/10),transparent)]"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary uppercase">
          {t('badge')}
        </span>
        <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {t('heroHeading')}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
          {t('heroDescription')}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/laws" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
            {t('primaryCta')}
          </Link>
          <Link href="/help" className={cn(buttonVariants({ variant: 'secondary', size: 'lg' }))}>
            {t('secondaryCta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
