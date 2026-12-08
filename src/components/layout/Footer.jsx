import { Suspense } from 'react';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { DEVELOPER, NAV_ITEMS, SITE_NAME } from '@/lib/constants';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const SUPPORT_LINKS = [
  { key: 'pcswSite', href: 'https://www.police.gov.bd/en/police_cyber_support_for_women', external: true },
  { key: 'policeSite', href: 'https://www.police.gov.bd/en/hot_line_number', external: true },
  { key: 'unWomen', href: 'https://www.unwomen.org/', external: true },
];

async function CopyrightYear() {
  await io();
  return <span>{new Date().getFullYear()}</span>;
}

export default async function Footer() {
  const t = await getTranslations('footer');
  const tNav = await getTranslations('nav');

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex flex-col items-start gap-3">
            <div>
              <Image
              src="/logo.jpg"
              alt={SITE_NAME}
              width={220}
              height={220}
              className="rounded-xl"
            />
            </div>
            <div>
              <p className="font-bold">{SITE_NAME}</p>
              <p className="text-xs text-muted-foreground">
                For{' '}
                <a
                  href="https://dcf.org.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-foreground underline-offset-2 transition-colors hover:text-primary hover:underline"
                >
                  Disabled Child Foundation
                  <span className="sr-only"> {t('opensInNewTab')}</span>
                </a>
              </p>
            </div>
          </div>
          <p className="mt-12 max-w-xs text-sm text-muted-foreground">{t('description')}</p>
        </div>

        <nav aria-label="Footer platform">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t('platformTitle')}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/privacy"
                className="text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t('privacyPolicy')}
              </Link>
            </li>
            <li>
              <Link
                href="/accessibility"
                className="text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t('accessibility')}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer support">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t('supportTitle')}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {SUPPORT_LINKS.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {t(link.key)}
                  <span className="sr-only"> {t('opensInNewTab')}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>
            © <Suspense fallback="…"><CopyrightYear /></Suspense>{' '}
            {SITE_NAME}. {t('allRightsReserved')}
          </p>
          <p>
            {t('developedBy')}{' '}
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'px-2')}
            >
              {DEVELOPER.name}
              <span className="sr-only"> {t('opensInNewTab')}</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
