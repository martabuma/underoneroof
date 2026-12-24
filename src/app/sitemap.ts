import type { MetadataRoute } from 'next'

import { journalSitemap } from '@/lib/content/journal'
import { getArticles } from '@/lib/data/articles'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return journalSitemap(await getArticles())
}
