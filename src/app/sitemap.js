import { locales } from '@/i18n/routing';
import { allLaws, lawCategories } from '@/lib/laws';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://swoccharodhikar.example.com';

const routes = ['', '/about', '/laws', '/safety', '/learn', '/help', '/privacy', '/accessibility'];

export default function sitemap() {
  const lawRoutes = [
    ...allLaws.map((law) => `/laws/${law.slug}`),
    ...lawCategories.map((c) => `/laws/category/${c.id}`),
  ];
  return locales.flatMap((locale) =>
    [...routes, ...lawRoutes].map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      changeFrequency: 'monthly',
      priority: route === '' ? 1 : route.startsWith('/laws') ? 0.7 : 0.8,
    })),
  );
}
