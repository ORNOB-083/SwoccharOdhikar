'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export default function LanguageSwitcher({ className }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');

  return (
    <div
      role="group"
      aria-label={t('languageLabel')}
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-card p-1',
        className
      )}
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => router.replace(pathname, { locale: loc })}
          aria-pressed={locale === loc}
          className={cn(
            'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
            'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring',
            locale === loc
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {loc === 'bn' ? (
            <span lang="bn">বাংলা</span>
          ) : (
            <span lang="en">EN</span>
          )}
        </button>
      ))}
    </div>
  );
}
