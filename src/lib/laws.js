import { allLaws, lawCategories } from '@/data/laws/index';

export { allLaws, lawCategories };

export function getLawBySlug(slug) {
  return allLaws.find((law) => law.slug === slug) || null;
}

export function getLawsByCategory(categoryId) {
  return allLaws.filter((law) => law.category === categoryId);
}

export function getCategoryById(categoryId) {
  return lawCategories.find((c) => c.id === categoryId) || null;
}

export function getRelatedLaws(law, limit = 4) {
  const related = law.relatedSlugs
    .map((slug) => getLawBySlug(slug))
    .filter(Boolean);
  const sameCategory = allLaws.filter(
    (l) => l.category === law.category && l.slug !== law.slug && !related.includes(l),
  );
  return [...related, ...sameCategory].slice(0, limit);
}

export function sortLaws(laws, sort = 'az', locale = 'en') {
  const pick = (v) => (typeof v === 'string' ? v : v?.[locale] || v?.en || '');
  const sorted = [...laws];
  if (sort === 'year-desc') {
    sorted.sort((a, b) => (b.year || 0) - (a.year || 0));
  } else if (sort === 'year-asc') {
    sorted.sort((a, b) => (a.year || 0) - (b.year || 0));
  } else {
    sorted.sort((a, b) => pick(a.title).localeCompare(pick(b.title), locale === 'bn' ? 'bn' : 'en'));
  }
  return sorted;
}
