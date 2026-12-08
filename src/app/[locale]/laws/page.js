import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHeader from '@/components/PageHeader';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  currentLaw,
  section25,
  constitutionalRights,
  additionalLaws,
  legalDisclaimer,
} from '@/data/laws';
import { pageHeaders, pick } from '@/data/pages';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.laws;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

export default async function LawsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.laws;
  const newTab = pick({ en: '(opens in new tab)', bn: '(নতুন ট্যাবে খোলে)' }, locale);

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* Current law overview */}
        <section aria-labelledby="current-law">
          <h2 id="current-law" className="text-2xl font-bold">
            {pick({ en: 'The Current Law', bn: 'বর্তমান আইন' }, locale)}
          </h2>
          <div className="mt-4 rounded-2xl border border-border bg-card p-6">
            <p className="text-lg font-semibold">{currentLaw.banglaName}</p>
            <p className="text-muted-foreground">{currentLaw.englishName} · {currentLaw.actNumber}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {pick({ en: `Published: ${currentLaw.publishedDate} · Last reviewed: ${currentLaw.lastReviewed}`, bn: `প্রকাশিত: ${currentLaw.publishedDate} · সর্বশেষ পর্যালোচনা: ${currentLaw.lastReviewed}` }, locale)}
            </p>
            <p className="mt-3 text-sm">{pick(currentLaw.amendmentNote, locale)}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a href={currentLaw.officialSource} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                {pick({ en: 'Official Act Text', bn: 'অফিসিয়াল আইনের টেক্সট' }, locale)}
                <span className="sr-only"> {newTab}</span>
              </a>
              <a href={currentLaw.gazetteSource} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                {pick({ en: 'Gazette / Extraordinary', bn: 'গেজেট / এক্সট্রাঅর্ডিনারি' }, locale)}
                <span className="sr-only"> {newTab}</span>
              </a>
              <a href={currentLaw.amendmentSource} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                {pick({ en: 'Amendment Info', bn: 'সংশোধনের তথ্য' }, locale)}
                <span className="sr-only"> {newTab}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 25 */}
        <section aria-labelledby="section-25">
          <h2 id="section-25" className="text-2xl font-bold">
            {pick({ en: 'Section 25 — In Focus', bn: 'ধারা ২৫ — বিস্তারিত' }, locale)}
          </h2>
          <h3 className="mt-3 text-lg font-semibold text-primary">{pick(section25.heading, locale)}</h3>
          <div className="mt-4 space-y-3 text-muted-foreground">
            {pick(section25.explanation, locale).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <h4 className="mt-8 text-lg font-semibold">
            {pick({ en: 'Punishments', bn: 'দণ্ড' }, locale)}
          </h4>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {section25.punishments.map((p) => (
              <div key={p.subsection} className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-primary">{p.subsection}</p>
                <p className="mt-1 font-medium">{pick(p.label, locale)}</p>
                <p className="mt-2 text-sm text-muted-foreground">{pick(p.text, locale)}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-lg bg-warning/10 p-3 text-sm font-medium text-warning">
            {pick(section25.maxPenaltyNote, locale).replace(/\*\*(.+?)\*\*/g, '$1')}
          </p>

          <h4 className="mt-8 text-lg font-semibold">
            {pick({ en: 'Examples of Covered Conduct', bn: 'আশ্রিত আচরণের উদাহরণ' }, locale)}
          </h4>
          <p className="mt-2 text-sm text-muted-foreground">{pick(section25.examplesIntro, locale)}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {section25.examples.map((ex) => (
              <li key={ex.id} className="rounded-xl border border-border bg-card p-4">
                <p className="font-semibold">{pick(ex.title, locale)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{pick(ex.description, locale)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg border border-border bg-muted/50 p-3 text-sm">
            {pick(section25.legalAccuracyNote, locale)}
          </p>
        </section>

        {/* Constitutional rights */}
        <section aria-labelledby="rights">
          <h2 id="rights" className="text-2xl font-bold">
            {pick({ en: 'Your Constitutional Rights', bn: 'আপনার সংবিধানগত অধিকার' }, locale)}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {constitutionalRights.map((r) => (
              <div key={r.id} className="rounded-xl border border-border bg-card p-5">
                <p className="text-xs font-semibold tracking-wide text-primary uppercase">{r.article}</p>
                <p className="mt-1 font-semibold">{pick(r.title, locale)}</p>
                <p className="mt-2 text-sm text-muted-foreground">{pick(r.text, locale)}</p>
                <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-primary underline-offset-4 hover:underline">
                  {pick({ en: 'Source', bn: 'উৎস' }, locale)}
                  <span className="sr-only"> {newTab}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Other relevant laws */}
        <section aria-labelledby="other-laws">
          <h2 id="other-laws" className="text-2xl font-bold">
            {pick({ en: 'Other Relevant Laws', bn: 'অন্যান্য প্রাসঙ্গিক আইন' }, locale)}
          </h2>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-muted-foreground">
            {additionalLaws.map((law) => (
              <li key={law}>{law}</li>
            ))}
          </ul>
        </section>

        {/* Disclaimer */}
        <section aria-labelledby="disclaimer">
          <h2 id="disclaimer" className="text-2xl font-bold">
            {pick({ en: 'Important Disclaimer', bn: 'গুরুত্বপূর্ণ সতর্কতা' }, locale)}
          </h2>
          <p className="mt-4 rounded-xl border border-warning/30 bg-warning/10 p-5 text-sm">
            {pick(legalDisclaimer, locale)}
          </p>
          <div className="mt-6">
            <Link href="/help" className={cn(buttonVariants({ variant: 'primary' }))}>
              {pick({ en: 'Get Help', bn: 'সাহায্য নিন' }, locale)}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
