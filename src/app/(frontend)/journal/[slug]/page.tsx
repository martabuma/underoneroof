import { notFound } from 'next/navigation'

import { ArticleView } from '@/components/Journal/ArticleView'
import { articleJsonLd, journalMetadata } from '@/lib/content/journal'
import { getArticle } from '@/lib/data/articles'

type Props = { params: Promise<{ slug: string }> }

async function publishedArticle({ params }: Props) {
  const article = await getArticle((await params).slug)
  if (!article) notFound()
  return article
}

export async function generateMetadata(props: Props) {
  return journalMetadata(await publishedArticle(props))
}

export default async function ArticlePage(props: Props) {
  const article = await publishedArticle(props)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleJsonLd(article) }}
      />
      <ArticleView article={article} />
    </>
  )
}
