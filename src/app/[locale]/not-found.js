import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { FileQuestion } from 'lucide-react';

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <FileQuestion className="mb-6 h-16 w-16 text-primary" aria-hidden="true" />
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {t('title')}
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">{t('description')}</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {t('cta')}
      </Link>
    </section>
  );
}
