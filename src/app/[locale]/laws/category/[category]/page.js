import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import LawCard from '@/components/laws/LawCard';
import { pick } from '@/data/pages';
import { allLaws, getCategoryById, getLawsByCategory } from '@/lib/laws';

export function generateStaticParams() {
  return allLaws
    .map((l) => l.category)
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { locale, category } = await params;
  const cat = getCategoryById(category);
  if (!cat) return {};
  return {
    title: `${pick(cat.label, locale)} | SwoccharOdhikar`,
    description: pick(cat.description, locale),
  };
}

export default async function CategoryPage({ params }) {
  const { locale, category } = await params;
  setRequestLocale(locale);

  const cat = getCategoryById(category);
  if (!cat) notFound();

  const laws = getLawsByCategory(category);

  return (
    <>
      <PageHeader title={pick(cat.label, locale)} description={pick(cat.description, locale)} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {laws.map((law) => (
            <li key={law.slug} className="h-full">
              <LawCard law={law} locale={locale} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
