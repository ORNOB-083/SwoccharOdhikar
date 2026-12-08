import { setRequestLocale } from 'next-intl/server';
import { Phone, Mail, Globe, AlertTriangle, ExternalLink } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { pageHeaders, pick } from '@/data/pages';
import { emergencyContacts } from '@/data/emergency';
import { guideSteps } from '@/data/guide';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.help;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

const labels = {
  call: { en: 'Call', bn: 'কল করুন' },
  email: { en: 'Email', bn: 'ইমেইল' },
  facebook: { en: 'Facebook', bn: 'ফেসবুক' },
  website: { en: 'Official Website', bn: 'অফিসিয়াল ওয়েবসাইট' },
  newTab: { en: '(opens in new tab)', bn: '(নতুন ট্যাবে খোলে)' },
  guideTitle: { en: 'What Should I Do?', bn: 'আমার এখন কী করা উচিত?' },
  guideSub: {
    en: 'If you or someone you know is facing online harassment, follow these steps:',
    bn: 'আপনি বা আপনার পরিচিত কেউ যদি অনলাইন হয়রানির শিকার হন, এই ধাপগুলো অনুসরণ করুন:',
  },
  contactsTitle: { en: 'Verified Support Contacts', bn: 'যাচাইকৃত সহায়তা যোগাযোগ' },
  emergencyNote: {
    en: 'In immediate danger, call 999 first. These services are free and confidential where offered.',
    bn: 'তাৎক্ষণিক বিপদে প্রথমে ৯৯৯-এ কল করুন। এই সেবাগুলো বিনামূল্যে এবং যেখানে প্রযোজ্য গোপনীয়।',
  },
};

export default async function HelpPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.help;

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* What should I do */}
        <section aria-labelledby="guide">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger/10 text-danger">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="guide" className="text-2xl font-bold">{pick(labels.guideTitle, locale)}</h2>
              <p className="text-sm text-muted-foreground">{pick(labels.guideSub, locale)}</p>
            </div>
          </div>
          <ol role="list" className="mt-6 list-none space-y-4">
            {guideSteps.map((step, i) => (
              <li key={i} className="flex gap-4 rounded-xl border border-border bg-card p-5">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
                >
                  {i + 1}
                </span>
                <p className="pt-1 text-muted-foreground">{pick(step, locale)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Emergency note */}
        <p className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm font-medium text-danger">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {pick(labels.emergencyNote, locale)}
        </p>

        {/* Contacts */}
        <section aria-labelledby="contacts">
          <h2 id="contacts" className="text-2xl font-bold">{pick(labels.contactsTitle, locale)}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {emergencyContacts.map((c) => (
              <article key={c.id} className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-bold">{c.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{pick(c.description, locale)}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.phone && (
                    <a
                      href={`tel:${c.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-105"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {pick(labels.call, locale)}: {pick(c.phoneDisplay, locale)}
                    </a>
                  )}
                  {c.email && (
                    <a
                      href={`mailto:${c.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 hover:border-primary hover:text-primary"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {pick(labels.email, locale)}
                    </a>
                  )}
                  {c.facebook && (
                    <a
                      href={c.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 hover:border-primary hover:text-primary"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      {pick(labels.facebook, locale)}
                      <span className="sr-only"> {pick(labels.newTab, locale)}</span>
                    </a>
                  )}
                  {c.officialUrl && (
                    <a
                      href={c.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 hover:border-primary hover:text-primary"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      {pick(labels.website, locale)}
                      <span className="sr-only"> {pick(labels.newTab, locale)}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
