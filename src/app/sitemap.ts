import type { MetadataRoute } from 'next'

import { siteUrl } from '@/lib/content/metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }]
}
