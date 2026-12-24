import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

const published = { _status: { equals: 'published' } }

export const getArticles = cache(async (limit?: number) => {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'articles',
    draft: false,
    where: published,
    sort: ['-publishedAt', '-id'],
    pagination: Boolean(limit),
    limit,
    depth: 1,
    select: {
      title: true,
      slug: true,
      summary: true,
      cover: true,
      publishedAt: true,
      updatedAt: true,
    },
  })
  return result.docs
})

export const getArticle = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'articles',
    draft: false,
    where: { ...published, slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0]
})
