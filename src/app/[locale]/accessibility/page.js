import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHeader from '@/components/PageHeader';
import { pageHeaders, pick } from '@/data/pages';
import { NAV_ITEMS } from '@/lib/constants';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.accessibility;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

const content = {
  commitmentTitle: { en: 'Our Commitment', bn: 'আমাদের প্রতিশ্রুতি' },
  commitment: {
    en: 'SwoccharOdhikar is designed to be usable by everyone — including blind, low-vision, colour-blind, deaf, physically disabled, and cognitively disabled users. We aim to meet WCAG 2.2 Level AA and treat accessibility as an ongoing responsibility, not a one-time checklist.',
    bn: 'স্বরচর অধিকার এমনভাবে তৈরি যাতে প্রত্যেকেই — অন্ধ, স্বল্প-দৃষ্টি, বর্ণান্ধ, বধির, শারীরিক প্রতিবন্ধী বা জ্ঞানগত প্রতিবন্ধী ব্যক্তি সহ — এটি ব্যবহার করতে পারেন। আমরা WCAG 2.2 Level AA মেনে চলার লক্ষ্যে কাজ করি এবং অ্যাক্সেসিবিলিটিকে এককালীন চেকলিস্ট নয়, একটি চলমান দায়িত্ব মনে করি।',
  },
  featuresTitle: { en: 'Accessibility Features', bn: 'অ্যাক্সেসিবিলিটি ফিচার' },
  features: [
    {
      en: 'Skip-to-content link, landmarks, and a logical heading structure for screen readers.',
      bn: 'স্ক্রিন রিডারের জন্য স্কিপ-টু-কনটেন্ট লিংক, ল্যান্ডমার্ক ও সুশৃঙ্খল হেডিং কাঠামো।',
    },
    {
      en: 'Full keyboard support — every feature works without a mouse.',
      bn: 'সম্পূর্ণ কীবোর্ড সমর্থন — মাউস ছাড়াই সব ফিচার কাজ করে।',
    },
    {
      en: 'Bilingual site in Bangla and English with correct language tagging.',
      bn: 'সঠিক ভাষা ট্যাগিংসহ বাংলা ও ইংরেজিতে द्वিভাষিক সাইট।',
    },
    {
      en: 'An accessibility menu (person icon in the header) for font size, high contrast, highlighted links, hidden images, reduced motion, and keyboard shortcuts — your choices are remembered.',
      bn: 'হেডারের পার্সন আইকনে অ্যাক্সেসিবিলিটি মেনু — ফন্টের আকার, উচ্চ কনট্রাস্ট, হাইলাইট করা লিংক, লুকানো ছবি, কম অ্যানিমেশন ও কীবোর্ড শর্টকাটের জন্য; আপনার পছন্দ মনে রাখা হয়।',
    },
    {
      en: 'Respect for your device\'s "reduce motion" setting.',
      bn: 'আপনার ডিভাইসের "reduce motion" সেটিংসের প্রতি সম্মান।',
    },
  ],
  shortcutsTitle: { en: 'Keyboard Shortcuts', bn: 'কীবোর্ড শর্টকাট' },
  shortcutsNote: {
    en: 'These shortcuts use Ctrl+Alt. Some keyboards, browsers or screen readers may use the same keys. You can turn them off in the accessibility menu.',
    bn: 'এই শর্টকাটগুলো Ctrl+Alt ব্যবহার করে। কিছু কীবোর্ড, ব্রাউজার বা স্ক্রিন রিডার একই কী ব্যবহার করতে পারে। অ্যাক্সেসিবিলিটি মেনু থেকে এগুলো বন্ধ করা যায়।',
  },
  feedbackTitle: { en: 'Get Help', bn: 'সাহায্য নিন' },
  feedback: {
    en: 'If you or someone you know needs help with online harassment or a cybercrime, please use the official support channels — they are verified and free. This website provides information only; for help, always go through the official services listed on the Help page.',
    bn: 'আপনি বা আপনার পরিচিত কেউ যদি অনলাইন হয়রানি বা সাইবার অপরাধে সাহায্য চান, অনুগ্রহ করে অফিসিয়াল সহায়তা চ্যানেল ব্যবহার করুন — এগুলো যাচাইকৃত ও বিনামূল্যে। এই ওয়েবসাইট শুধু তথ্য দেয়; সাহায্যের জন্য সবসময় সাহায্য পেজে তালিকাভুক্ত অফিসিয়াল সেবাগুলো ব্যবহার করুন।',
  },
};

const shortcutRows = [
  { keys: ['Tab'], action: { en: 'Move to the next item', bn: 'পরের আইটেমে যান' } },
  { keys: ['Shift', 'Tab'], action: { en: 'Move to the previous item', bn: 'আগের আইটেমে যান' } },
  { keys: ['Enter'], action: { en: 'Activate a link or button', bn: 'লিংক বা বোতাম চালু করুন' } },
  { keys: ['Space'], action: { en: 'Toggle a checkbox or button', bn: 'চেকবক্স বা বোতাম টগল করুন' } },
  { keys: ['Escape'], action: { en: 'Close menus and dialogs', bn: 'মেনু ও ডায়ালগ বন্ধ করুন' } },
];

export default async function AccessibilityPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tNav = await getTranslations('nav');

  const header = pageHeaders.accessibility;

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-xl font-bold">{pick(content.commitmentTitle, locale)}</h2>
          <p className="mt-3 text-muted-foreground">{pick(content.commitment, locale)}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold">{pick(content.featuresTitle, locale)}</h2>
          <ul className="mt-4 space-y-3">
            {content.features.map((f, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{pick(f, locale)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold">{pick(content.shortcutsTitle, locale)}</h2>
          <p className="mt-3 text-sm text-muted-foreground">{pick(content.shortcutsNote, locale)}</p>
          <div className="mt-5 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{pick(content.shortcutsTitle, locale)}</caption>
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {pick({ en: 'Keys', bn: 'কী' }, locale)}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {pick({ en: 'Action', bn: 'কাজ' }, locale)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {shortcutRows.map((row, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <span className="flex flex-wrap gap-1">
                        {row.keys.map((k) => (
                          <kbd
                            key={k}
                            className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-semibold"
                          >
                            {k}
                          </kbd>
                        ))}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{pick(row.action, locale)}</td>
                  </tr>
                ))}
                {NAV_ITEMS.map((item, i) => (
                  <tr key={item.href} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <span className="flex flex-wrap gap-1">
                        <kbd className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-semibold">Ctrl</kbd>
                        <kbd className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-semibold">Alt</kbd>
                        <kbd className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-semibold">{i + 1}</kbd>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {locale === 'bn'
                        ? `${tNav(item.key)} পেজে যান`
                        : `Go to ${tNav(item.key)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-lg font-bold">{pick(content.feedbackTitle, locale)}</h2>
          <p className="mt-3 text-sm text-muted-foreground">{pick(content.feedback, locale)}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/help"
              className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {pick({ en: 'Official Helplines & Support', bn: 'অফিসিয়াল হেল্পলাইন ও সহায়তা' }, locale)}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
