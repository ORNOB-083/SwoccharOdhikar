import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Megaphone, ShieldCheck, HeartHandshake } from 'lucide-react';

export default async function AwarenessBanner() {
  const t = await getTranslations('home');

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#7c5ce0] to-accent px-6 py-14 text-center text-white shadow-xl sm:px-12">
        {/* Decorative background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -right-20 -bottom-28 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
          <ShieldCheck className="absolute -top-8 right-8 h-40 w-40 rotate-12 text-white/5" />
          <HeartHandshake className="absolute -bottom-10 left-6 h-36 w-36 -rotate-12 text-white/5" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        <div className="relative">
          <Megaphone className="mx-auto mb-5 h-9 w-9 drop-shadow" aria-hidden="true" />
          <blockquote className="mx-auto max-w-3xl text-xl font-semibold text-balance sm:text-2xl lg:text-3xl">
            “{t('awarenessQuote')}”
          </blockquote>
          <Link
            href="/safety"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-primary shadow-lg transition-all duration-300 hover:scale-[1.05] hover:shadow-xl hover:bg-white/90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            {t('awarenessCta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
