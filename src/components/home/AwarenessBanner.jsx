import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/button';
import { Megaphone } from 'lucide-react';

export default async function AwarenessBanner() {
  const t = await getTranslations('home');

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-[#8b6df0] to-accent px-6 py-12 text-center text-white shadow-lg sm:px-12">
        <Megaphone className="mx-auto mb-4 h-8 w-8 opacity-90" aria-hidden="true" />
        <blockquote className="mx-auto max-w-3xl text-xl font-semibold text-balance sm:text-2xl">
          “{t('awarenessQuote')}”
        </blockquote>
        <Link
          href="/safety"
          className="mt-6 inline-flex rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:scale-[1.04] hover:bg-white/25 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
        >
          {t('awarenessCta')}
        </Link>
      </div>
    </section>
  );
}
