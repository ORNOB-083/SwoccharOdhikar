import { setRequestLocale } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import { pageHeaders, pick } from '@/data/pages';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.about;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

const content = {
  intro: {
    en: 'SwoccharOdhikar is an independent awareness initiative. We provide plain-language, bilingual information about cyber laws, online safety, consent, and verified support channels — so every woman in Bangladesh can participate in digital life safely and with dignity.',
    bn: 'স্বরচর অধিকার বাংলাদেশের নারীর ডিজিটাল অধিকার, অনলাইন নিরাপত্তা ও আইনি সচেতনতা বৃদ্ধির একটি শিক্ষা প্ল্যাটফর্ম।',
  },
  missionTitle: { en: 'Our Mission', bn: 'আমাদের লক্ষ্য' },
  mission: {
    en: 'Many women in Bangladesh face online harassment, blackmail, and privacy violations without knowing their legal rights or where to find help. We want to change that by making reliable information accessible in both Bangla and English.',
    bn: 'বাংলাদেশের অনেক নারী জানেন না তাদের আইনি অধিকার বা সাহায্য কোথায় পাবেন — অনলাইন হয়রানি, ব্ল্যাকমেইল ও গোপনীয়তা লঙ্ঘনের শিকার হলেও। আমরা বাংলা ও ইংরেজিতে নির্ভরযোগ্য তথ্য পৌঁছে দিয়ে এটি বদলাতে চাই।',
  },
  whatTitle: { en: 'What You Will Find Here', bn: 'এখানে যা পাবেন' },
  points: [
    {
      en: 'Plain-language explanations of Bangladesh\'s cyber laws, especially Section 25 of the Cyber Security Act, 2026.',
      bn: 'সাইবার সুরক্ষা আইন, ২০২৬-এর ধারা ২৫সহ বাংলাদেশের সাইবার আইনের সহজ ব্যাখ্যা।',
    },
    {
      en: 'Practical online safety and consent guidance.',
      bn: 'অনলাইন নিরাপত্তা ও সম্মতি নিয়ে ব্যবহারিক নির্দেশিকা।',
    },
    {
      en: 'Curated educational videos in Bangla and English.',
      bn: 'বাংলা ও ইংরেজিতে শিক্ষামূলক ভিডিও।',
    },
    {
      en: 'Verified helplines and official support channels.',
      bn: 'যাচাইকৃত হেল্পলাইন ও অফিসিয়াল সহায়তা চ্যানেল।',
    },
  ],
  disclaimerTitle: { en: 'A Note on Accuracy', bn: 'নির্ভুলতা সম্পর্কে' },
  disclaimer: {
    en: 'Legal information on this site is for education only and is not legal advice. Laws change — always verify with official sources or a qualified lawyer before acting.',
    bn: 'এই সাইটের আইনি তথ্য শুধুমাত্র শিক্ষামূলক এবং আইনি পরামর্শ নয়। আইন পরিবর্তন হতে পারে — কাজ করার আগে অফিসিয়াল উৎস বা যোগ্য আইনজীবীর পরামর্শ নিন।',
  },
};

export default async function AboutPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.about;

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-lg text-muted-foreground">{pick(content.intro, locale)}</p>

        <section>
          <h2 className="text-xl font-bold">{pick(content.missionTitle, locale)}</h2>
          <p className="mt-3 text-muted-foreground">{pick(content.mission, locale)}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold">{pick(content.whatTitle, locale)}</h2>
          <ul className="mt-4 space-y-3">
            {content.points.map((p, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{pick(p, locale)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-warning/30 bg-warning/10 p-5">
          <h2 className="font-bold">{pick(content.disclaimerTitle, locale)}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{pick(content.disclaimer, locale)}</p>
        </section>
      </div>
    </>
  );
}
