import { setRequestLocale } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import { pageHeaders, pick } from '@/data/pages';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.privacy;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

const sections = [
  {
    title: { en: 'What We Collect', bn: 'আমরা কী তথ্য সংগ্রহ করি' },
    body: {
      en: 'SwoccharOdhikar does not require you to create an account or submit personal information. The website does not run analytics trackers or advertising scripts that collect personal data.',
      bn: 'স্বরচর অধিকার পরিষেবায় অ্যাকাউন্ট তৈরি বা ব্যক্তিগত তথ্য জমা দেওয়ার প্রয়োজন নেই। এই ওয়েবসাইটে ব্যক্তিগত তথ্য সংগ্রহ করে এমন কোনো ট্র্যাকার বা বিজ্ঞাপন স্ক্রিপ্ট নেই।',
    },
  },
  {
    title: { en: 'Embedded Videos', bn: 'এমবেডেড ভিডিও' },
    body: {
      en: 'Educational videos are embedded from YouTube using the privacy-enhanced youtube-nocookie.com domain. Loading a video may set cookies from YouTube under their own privacy policy.',
      bn: 'শিক্ষামূলক ভিডিওগুলো গোপনীয়তা-বর্ধক youtube-nocookie.com ডোমেইন ব্যবহার করে YouTube থেকে এমবেড করা হয়েছে। ভিডিও লোড হলে YouTube তাদের নিজস্ব গোপনীয়তা নীতি অনুযায়ী কুকি সেট করতে পারে।',
    },
  },
  {
    title: { en: 'External Links', bn: 'বহিরাগত লিংক' },
    body: {
      en: 'Our helpline and official-resource links lead to third-party websites (e.g., Bangladesh Police, UN Women) that have their own privacy policies. We are not responsible for their data practices.',
      bn: 'আমাদের হেল্পলাইন ও অফিসিয়াল রিসোর্স লিংক তৃতীয় পক্ষের ওয়েবসাইটে (যেমন বাংলাদেশ পুলিশ, UN Women) নিয়ে যায়, যাদের নিজস্ব গোপনীয়তা নীতি রয়েছে। তাদের তথ্য-প্রক্রিয়া নিয়ে আমরা দায়ী নই।',
    },
  },
  {
    title: { en: 'Your Choices', bn: 'আপনার পছন্দ' },
    body: {
      en: 'You can browse the entire site without providing any information. Video embeds only load when you choose to watch them.',
      bn: 'কোনো তথ্য না দিয়েও আপনি পুরো সাইট ব্রাউজ করতে পারেন। ভিডিও এম্বেড শুধুমাত্র আপনি দেখার সিদ্ধান্ত নিলে লোড হয়।',
    },
  },
  {
    title: { en: 'Contact', bn: 'যোগাযোগ' },
    body: {
      en: 'If you have questions about this privacy policy, please reach out through the official channels listed on the Help page.',
      bn: 'এই গোপনীয়তা নীতি নিয়ে কোনো প্রশ্ন থাকলে সাহায্য পেজে দেওয়া অফিসিয়াল চ্যানেলের মাধ্যমে যোগাযোগ করুন।',
    },
  },
];

export default async function PrivacyPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.privacy;

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        {sections.map((s, i) => (
          <section key={i} className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold">{pick(s.title, locale)}</h2>
            <p className="mt-3 text-sm text-pretty text-muted-foreground">{pick(s.body, locale)}</p>
          </section>
        ))}
      </div>
    </>
  );
}
