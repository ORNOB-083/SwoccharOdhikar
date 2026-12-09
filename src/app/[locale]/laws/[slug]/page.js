import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import LawCard from '@/components/laws/LawCard';
import { pick } from '@/data/pages';
import { allLaws, getLawBySlug, getRelatedLaws, getCategoryById } from '@/lib/laws';
import { section25, constitutionalRights } from '@/data/laws';

export function generateStaticParams() {
  return allLaws.map((law) => ({ slug: law.slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const law = getLawBySlug(slug);
  if (!law) return {};
  return {
    title: `${pick(law.title, locale)} | SwoccharOdhikar`,
    description: pick(law.description, locale),
  };
}

function MetaItem({ label, children }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <div className="mt-1 text-sm font-medium">{children}</div>
    </div>
  );
}

export default async function LawDetailPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const law = getLawBySlug(slug);
  if (!law) notFound();

  const category = getCategoryById(law.category);
  const related = getRelatedLaws(law);
  const newTab = pick({ en: '(opens in new tab)', bn: '(নতুন ট্যাবে খোলে)' }, locale);
  const isCyber = law.slug === 'cyber-security-act-2026';
  const isConstitution = law.slug === 'constitution-of-bangladesh';

  const t = (en, bn) => pick({ en, bn }, locale);

  return (
    <>
      <PageHeader title={pick(law.title, locale)} description={pick(law.description, locale)} />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/laws"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {t('Back to all laws', 'সব আইনে ফিরে যান')}
        </Link>

        {/* Meta */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {category && (
            <MetaItem label={t('Category', 'বিষয়')}>
              <Link href={`/laws/category/${category.id}`} className="text-primary hover:underline">
                {pick(category.label, locale)}
              </Link>
            </MetaItem>
          )}
          {law.actNumber && <MetaItem label={t('Act number', 'আইন নম্বর')}>{law.actNumber}</MetaItem>}
          {law.year && <MetaItem label={t('Year', 'সাল')}>{law.year}</MetaItem>}
          <MetaItem label={t('Last verified', 'সর্বশেষ যাচাই')}>
            {law.lastVerified || t('Not yet verified', 'এখনো যাচাই হয়নি')}
          </MetaItem>
        </div>

        {/* Purpose & who is protected */}
        <section aria-labelledby="purpose" className="mt-10">
          <h2 id="purpose" className="text-xl font-bold">
            {t('Purpose', 'উদ্দেশ্য')}
          </h2>
          <p className="mt-3 text-muted-foreground">{pick(law.purpose, locale)}</p>
        </section>

        <section aria-labelledby="who" className="mt-8">
          <h2 id="who" className="text-xl font-bold">
            {t('Who is protected', 'কে সুরক্ষা দেয়')}
          </h2>
          <p className="mt-3 text-muted-foreground">{pick(law.whoProtected, locale)}</p>
        </section>

        {/* Sections */}
        {law.sections.length > 0 && (
          <section aria-labelledby="sections" className="mt-10">
            <h2 id="sections" className="text-xl font-bold">
              {t('Key provisions', 'আইনের ধারা')}
            </h2>
            <ol className="mt-4 space-y-4">
              {law.sections.map((s, i) => (
                <li key={i} className="rounded-xl border border-border bg-card p-5">
                  {s.number && (
                    <p className="text-xs font-semibold text-primary">{s.number}</p>
                  )}
                  <h3 className="mt-1 font-semibold">{pick(s.title, locale)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{pick(s.description, locale)}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Protections */}
        {law.protections.length > 0 && (
          <section aria-labelledby="protections" className="mt-10">
            <h2 id="protections" className="text-xl font-bold">
              {t('What it protects', 'কী সুরক্ষা')}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {law.protections.map((p, i) => (
                <li
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm"
                >
                  <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  {pick(p, locale)}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Examples */}
        {law.examples.length > 0 && (
          <section aria-labelledby="examples" className="mt-10">
            <h2 id="examples" className="text-xl font-bold">
              {t('Examples', 'উদাহরণ')}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {law.examples.map((ex, i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-semibold">{pick(ex.title, locale)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{pick(ex.text, locale)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* What to do */}
        <section aria-labelledby="what-to-do" className="mt-10">
          <h2 id="what-to-do" className="text-xl font-bold">
            {t('What to do', 'কী করবেন')}
          </h2>
          <p className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-5 text-muted-foreground">
            {pick(law.whatToDo, locale)}
          </p>
        </section>

        {/* Authorities */}
        {law.authorities.length > 0 && (
          <section aria-labelledby="authorities" className="mt-10">
            <h2 id="authorities" className="text-xl font-bold">
              {t('Responsible authorities', 'দায়িত্বপ্রাপ্ত সংস্থা')}
            </h2>
            <ul className="mt-4 space-y-3">
              {law.authorities.map((a, i) => (
                <li key={i} className="rounded-xl border border-border bg-card p-5">
                  <p className="font-semibold">{a.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{pick(a.note, locale)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQs */}
        {law.faqs.length > 0 && (
          <section aria-labelledby="faqs" className="mt-10">
            <h2 id="faqs" className="text-xl font-bold">
              {t('Common questions', 'সাধারণ প্রশ্ন')}
            </h2>
            <div className="mt-4 space-y-3">
              {law.faqs.map((f, i) => (
                <details key={i} className="rounded-xl border border-border bg-card p-5">
                  <summary className="cursor-pointer font-semibold marker:text-primary">
                    {pick(f.q, locale)}
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{pick(f.a, locale)}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Cyber law deep-dive: Section 25 */}
        {isCyber && (
          <section aria-labelledby="section-25" className="mt-12">
            <h2 id="section-25" className="text-2xl font-bold">
              {t('Section 25 — In Focus', 'ধারা ২৫ — বিস্তারিত')}
            </h2>
            <h3 className="mt-3 text-lg font-semibold text-primary">
              {pick(section25.heading, locale)}
            </h3>
            <div className="mt-4 space-y-3 text-muted-foreground">
              {pick(section25.explanation, locale).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <h4 className="mt-8 text-lg font-semibold">{t('Punishments', 'দণ্ড')}</h4>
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
              {t('Examples of covered conduct', 'আশ্রিত আচরণের উদাহরণ')}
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
        )}

        {/* Constitution: key articles */}
        {isConstitution && (
          <section aria-labelledby="articles" className="mt-12">
            <h2 id="articles" className="text-2xl font-bold">
              {t('Key articles', 'মূল অনুচ্ছেদ')}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {constitutionalRights.map((r) => (
                <div key={r.id} className="rounded-xl border border-border bg-card p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{r.article}</p>
                  <p className="mt-1 font-semibold">{pick(r.title, locale)}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{pick(r.text, locale)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Official source */}
        <section aria-labelledby="source" className="mt-12">
          <h2 id="source" className="text-xl font-bold">
            {t('Official source', 'অফিসিয়াল উৎস')}
          </h2>
          <a
            href={law.officialSource}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-muted"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            {pick(law.officialLabel, locale)}
            <span className="sr-only"> {newTab}</span>
          </a>
          {law.sourceType === 'international-treaty' && (
            <p className="mt-3 text-sm text-muted-foreground">
              {t(
                'This is an international treaty, not a domestic law. It applies through Bangladesh\'s ratification.',
                'এটি একটি আন্তর্জাতিক চুক্তি, দেশীয় আইন নয়। বাংলাদেশের অনুমোদনের মাধ্যমে এটি প্রযোজ্য।',
              )}
            </p>
          )}
        </section>

        {/* Related laws */}
        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-12">
            <h2 id="related" className="text-2xl font-bold">
              {t('Related laws', 'সংশ্লিষ্ট আইন')}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <LawCard key={r.slug} law={r} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
