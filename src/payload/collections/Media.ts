import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import {
  revalidateLandingAfterChange,
  revalidateLandingAfterDelete,
  syncHeroBeforeMediaDelete,
} from '../hooks/revalidateLanding'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo or video', plural: 'Photos & videos' },
  admin: {
    group: 'Library',
    description: 'Every photo and video used on the site. Click a photo to choose its focal point, the part that always stays visible when it is cropped.',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    afterChange: [revalidateLandingAfterChange],
    beforeDelete: [syncHeroBeforeMediaDelete],
    afterDelete: [revalidateLandingAfterDelete],
  },
  fields: [
    {
      name: 'alt',
      label: 'Description',
      type: 'text',
      required: true,
      admin: { description: 'What the photo shows, in a few words. Read aloud to blind visitors and used by Google.' },
    },
  ],
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm'],
    focalPoint: true,
    resizeOptions: { width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
