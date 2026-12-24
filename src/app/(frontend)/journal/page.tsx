import { notFound } from 'next/navigation'

import { ArticleCards } from '@/components/Journal/ArticleCards'
import { journalIntro, journalJsonLd, journalMetadata, journalTitle } from '@/lib/content/journal'
import { getArticles } from '@/lib/data/articles'

export const metadata = journalMetadata()

export default async function JournalPage() {
  const articles = await getArticles()
  if (!articles.length) notFound()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: journalJsonLd(articles) }}
      />
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-title font-bold text-balance">{journalTitle}</h1>
        <p className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-ink-muted">
          {journalIntro}
        </p>
      </header>
      <ArticleCards articles={articles} />
    </>
  )
}
