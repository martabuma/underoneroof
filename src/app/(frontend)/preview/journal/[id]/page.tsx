import { notFound } from 'next/navigation'

import { JournalFrame } from '@/components/Journal/JournalFrame'
import { ArticleView } from '@/components/Journal/ArticleView'
import { getArticlePreview, getArticles } from '@/lib/data/articles'

export const metadata = { title: 'Private preview', robots: { index: false, follow: false } }

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) notFound()
  const article = await getArticlePreview(Number(id))
  if (!article) notFound()
  const published = await getArticles(1)
  return (
    <JournalFrame hasJournal={published.length > 0}>
      <ArticleView article={article} preview />
    </JournalFrame>
  )
}
