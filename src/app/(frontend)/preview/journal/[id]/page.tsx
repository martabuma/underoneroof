import config from '@payload-config'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { JournalFrame } from '@/components/Journal/JournalFrame'
import { ArticleView } from '@/components/Journal/ArticleView'

export const metadata = { title: 'Private preview', robots: { index: false, follow: false } }

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) notFound()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) notFound()
  const article = await payload.findByID({
    collection: 'articles',
    id: Number(id),
    user,
    overrideAccess: false,
    draft: true,
    depth: 1,
    disableErrors: true,
  })
  if (!article) notFound()
  return (
    <JournalFrame>
      <ArticleView article={article} preview />
    </JournalFrame>
  )
}
