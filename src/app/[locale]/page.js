import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/home/Hero';
import FeatureCards from '@/components/home/FeatureCards';
import AwarenessBanner from '@/components/home/AwarenessBanner';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('title'), description: t('description') };
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <FeatureCards />
      <AwarenessBanner />
    </>
  );
}
