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
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 text-center sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary uppercase">
            {t('badge')}
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t('heroHeading')}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            {t('heroDescription')}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href="/laws" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
              {t('primaryCta')}
            </Link>
            <Link href="/help" className={cn(buttonVariants({ variant: 'secondary', size: 'lg' }))}>
              {t('secondaryCta')}
            </Link>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-primary/30 via-accent/20 to-transparent blur-xl"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.jpg"
            alt="A student working on a laptop"
            width={960}
            height={640}
            className="relative aspect-[3/2] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-border"
          />
        </figure>
      </div>
    </section>
  );
}
