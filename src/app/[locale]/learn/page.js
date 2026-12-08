import { setRequestLocale } from 'next-intl/server';
import { Play, Languages } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { pageHeaders, pick } from '@/data/pages';
import { videos } from '@/data/videos';
import { quiz } from '@/data/quiz';
import Quiz from '@/components/learn/Quiz';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const h = pageHeaders.learn;
  return {
    title: `${pick(h.title, locale)} | SwoccharOdhikar`,
    description: pick(h.description, locale),
  };
}

export default async function LearnPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const header = pageHeaders.learn;
  const newTab = pick({ en: '(opens in new tab)', bn: '(নতুন ট্যাবে খোলে)' }, locale);
  const transcriptLabel = pick({ en: 'Transcript', bn: 'লিপ্যন্তর' }, locale);
  const noTranscript = pick(
    {
      en: 'A full text transcript is not yet available for this video. If the uploader provided captions, you can turn them on in the YouTube player.',
      bn: 'এই ভিডিওর জন্য এখনো পূর্ণাঙ্গ লিপ্যন্তর পাওয়া যায়নি। আপলোডার ক্যাপশন দিয়ে থাকলে YouTube প্লেয়ারে সেগুলো চালু করা যায়।',
    },
    locale,
  );

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {videos.map((video) => (
          <article
            key={video.id}
            className="overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg"
          >
            <div className="relative aspect-video w-full bg-black">
              {video.embedDisabled ? (
                <a
                  href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block h-full w-full"
                  aria-label={pick(video.title, locale)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={pick(video.title, locale)}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 h-7 w-7" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
                    {pick(
                      { en: 'Watch on YouTube — embedding disabled', bn: 'YouTube-এ দেখুন — এম্বেড বন্ধ আছে' },
                      locale,
                    )}
                    <span className="sr-only"> {newTab}</span>
                  </span>
                </a>
              ) : (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={pick(video.title, locale)}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full"
                />
              )}
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary">
                  <Languages className="h-3 w-3" aria-hidden="true" />
                  {video.language}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-muted-foreground">
                  <Play className="h-3 w-3" aria-hidden="true" />
                  {video.channel}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-balance">{pick(video.title, locale)}</h2>
              <p className="mt-2 text-sm text-pretty text-muted-foreground">
                {pick(video.description, locale)}
              </p>
              {video.note && (
                <p className="mt-3 rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-warning">
                  {pick(video.note, locale)}
                </p>
              )}
              <details className="mt-4 rounded-lg border border-border bg-muted/40 p-4 text-sm">
                <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {transcriptLabel}: {pick(video.title, locale)}
                </summary>
                <div className="mt-3 text-muted-foreground">
                  {video.transcript ? (
                    <p className="whitespace-pre-line">{pick(video.transcript, locale)}</p>
                  ) : (
                    <p>{noTranscript}</p>
                  )}
                </div>
              </details>
            </div>
          </article>
        ))}

        <Quiz data={quiz} locale={locale} />
      </div>
    </>
  );
}
