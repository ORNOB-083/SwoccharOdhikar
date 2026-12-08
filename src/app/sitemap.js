import { locales } from '@/i18n/routing';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://swoccharodhikar.example.com';

const routes = ['', '/about', '/laws', '/safety', '/learn', '/help', '/privacy', '/accessibility', '/search'];

export default function sitemap() {
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      changeFrequency: 'monthly',
      priority: route === '' ? 1 : 0.8,
    })),
  );
}
