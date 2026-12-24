import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { MediaImage } from '@/components/ui/MediaImage'
import { journalPath } from '@/lib/content/journal'
import { asMedia } from '@/lib/content/media'
import type { Article } from '@/payload-types'

import { ArticleDate } from './ArticleCards'

export function ArticleView({ article, preview = false }: { article: Article; preview?: boolean }) {
  const cover = asMedia(article.cover)
  return (
    <article>
      {!preview && (
        <div className="mx-auto mb-4 max-w-5xl md:relative md:mb-0">
          <Button
            asChild
            variant="outline"
            size="icon"
            className="border-terracotta/30 text-terracotta hover:bg-terracotta/10 md:absolute md:-top-3 md:left-0"
          >
            <Link href={journalPath} aria-label="Back to Nomad Journal">
              <ArrowLeft aria-hidden="true" className="size-5" />
            </Link>
          </Button>
        </div>
      )}
      <header className="mx-auto max-w-4xl text-center">
        {preview && <p className="mb-6 bg-sun p-3 font-semibold">Private preview</p>}
        <p className="text-sm font-semibold tracking-wide text-terracotta md:px-14">
          {article.author}
          {article.publishedAt && (
            <>
              {' '}
              · <ArticleDate date={article.publishedAt} />
            </>
          )}
        </p>
        <h1 className="mt-5 font-display text-title font-bold text-balance">
          {article.title || 'Untitled'}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-ink-muted">
          {article.summary}
        </p>
      </header>
      {cover && (
        <div className="relative mx-auto mt-10 aspect-[4/3] max-w-5xl overflow-hidden rounded-card md:aspect-[2/1]">
          <MediaImage media={cover} sizes="(min-width: 1024px) 1024px, 100vw" priority />
        </div>
      )}
      {article.body && (
        <RichText
          data={article.body}
          className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-relaxed [&_a]:text-terracotta [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-gold [&_blockquote]:pl-6 [&_blockquote]:italic [&_img]:rounded-card [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6 [&_:is(h2,h3,h4,h5,h6)]:mt-10 [&_:is(h2,h3,h4,h5,h6)]:font-display [&_:is(h2,h3,h4,h5,h6)]:text-display-sm [&_:is(h2,h3,h4,h5,h6)]:font-bold"
        />
      )}
    </article>
  )
}
