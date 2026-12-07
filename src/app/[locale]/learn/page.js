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

  return (
    <>
      <PageHeader title={pick(header.title, locale)} description={pick(header.description, locale)} />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {videos.map((video) => (
          <article
            key={video.id}
            className="overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg"
          >
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                title={pick(video.title, locale)}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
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
            </div>
          </article>
        ))}

        <Quiz data={quiz} locale={locale} />
      </div>
    </>
  );
}
