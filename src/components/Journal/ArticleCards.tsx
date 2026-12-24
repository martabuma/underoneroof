import Link from 'next/link'

import { MediaImage } from '@/components/ui/MediaImage'
import { articlePath } from '@/lib/content/journal'
import { asMedia } from '@/lib/content/media'
import type { Article } from '@/payload-types'

type Card = Pick<Article, 'slug' | 'title' | 'cover' | 'summary' | 'publishedAt'>

const formatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'Asia/Ho_Chi_Minh',
})

export function ArticleDate({ date }: { date: Article['publishedAt'] }) {
  return date ? <time dateTime={date}>{formatter.format(new Date(date))}</time> : null
}

export function ArticleCards({
  articles,
  heading: Heading = 'h2',
}: {
  articles: Card[]
  heading?: 'h2' | 'h3'
}) {
  return (
    <ul className="mt-content grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => {
        const cover = asMedia(article.cover)
        return (
          <li key={article.slug} className="min-w-0">
            <Link href={articlePath(article.slug)} className="group block [overflow-wrap:anywhere]">
              {cover && (
                <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-card">
                  <MediaImage
                    media={cover}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="text-sm font-semibold text-terracotta">
                <ArticleDate date={article.publishedAt} />
              </div>
              <Heading className="mt-3 font-display text-display-sm font-bold group-hover:text-terracotta">
                {article.title}
              </Heading>
              <p className="mt-3 line-clamp-3 text-body text-ink-muted">{article.summary}</p>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
