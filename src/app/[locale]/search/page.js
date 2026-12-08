import { setRequestLocale } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import SearchBox from '@/components/search/SearchBox';
import { pageHeaders, pick } from '@/data/pages';
import { section25, constitutionalRights } from '@/data/laws';
import { videos } from '@/data/videos';
import { safetyCategories } from '@/data/safety';
import { emergencyContacts } from '@/data/emergency';

function homeHeader() {
  return {
    title: { en: 'Home', bn: 'হোম' },
    description: {
      en: 'SwoccharOdhikar — women\'s digital rights, cyber safety, and legal awareness in Bangladesh.',
      bn: 'স্বরচর অধিকার — বাংলাদেশে নারীর ডিজিটাল অধিকার, সাইবার নিরাপত্তা ও আইনি সচেতনতা।',
    },
  };
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: `${pick({ en: 'Search', bn: 'খুঁজুন' }, locale)} | SwoccharOdhikar`,
  };
}

export default async function SearchPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const headerByHref = {
    '/': homeHeader(),
    '/about': pageHeaders.about,
    '/laws': pageHeaders.laws,
    '/safety': pageHeaders.safety,
    '/learn': pageHeaders.learn,
    '/help': pageHeaders.help,
    '/privacy': pageHeaders.privacy,
    '/accessibility': pageHeaders.accessibility,
  };

  const items = [
    ...Object.entries(headerByHref).map(([href, h]) => ({
      href,
      title: h.title,
      description: h.description,
      keywords: href,
    })),
    {
      href: '/laws#section-25',
      title: { en: 'Section 25 — Sexual Harassment & Blackmail', bn: 'ধারা ২৫ — যৌন হয়রানি ও ব্ল্যাকমেইল' },
      description: { en: 'Punishments and examples under Section 25 of the Cyber Security Act, 2026.', bn: 'সাইবার সুরক্ষা আইন, ২০২৬-এর ধারা ২৫-এর দণ্ড ও উদাহরণ।' },
      keywords: 'section 25 blackmail harassment obscene',
    },
    ...section25.examples.map((ex) => ({
      href: '/laws',
      title: ex.title,
      description: ex.description,
      keywords: 'section 25 law cybercrime',
    })),
    ...constitutionalRights.map((r) => ({
      href: '/laws',
      title: r.title,
      description: r.text,
      keywords: `article ${r.article} constitution rights equality`,
    })),
    ...videos.map((v) => ({
      href: '/learn',
      title: v.title,
      description: v.description,
      keywords: `${v.channel} ${v.language} video`,
    })),
    ...safetyCategories.map((c) => ({
      href: '/safety',
      title: c.title,
      description: { en: c.items.en.join(' '), bn: c.items.bn.join(' ') },
      keywords: c.id,
    })),
    ...emergencyContacts.map((c) => ({
      href: '/help',
      title: { en: c.name, bn: c.name },
      description: c.description,
      keywords: `${c.phoneDisplay} helpline ${c.name} emergency`,
    })),
  ];

  return (
    <>
      <PageHeader
        title={pick({ en: 'Search', bn: 'খুঁজুন' }, locale)}
        description={pick(
          {
            en: 'Search pages, laws, videos, safety tips, and helplines.',
            bn: 'পেজ, আইন, ভিডিও, নিরাপত্তা টিপস ও হেল্পলাইন খুঁজুন।',
          },
          locale,
        )}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <SearchBox
          items={items}
          locale={locale}
          labels={{
            label: pick(
              { en: 'Search the site', bn: 'সাইটে খুঁজুন' },
              locale,
            ),
            placeholder: pick(
              { en: 'Search laws, videos, safety tips, helplines…', bn: 'আইন, ভিডিও, নিরাপত্তা টিপস, হেল্পলাইন খুঁজুন…' },
              locale,
            ),
            resultCount: pick(
              { en: 'results', bn: 'টি ফলাফল' },
              locale,
            ),
            noResults: pick(
              { en: 'No results found. Try different keywords.', bn: 'কোনো ফলাফল পাওয়া যায়নি। অন্য কিওয়ার্ড দিয়ে চেষ্টা করুন।' },
              locale,
            ),
          }}
        />
      </div>
    </>
  );
}
