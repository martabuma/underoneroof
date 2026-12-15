import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateLandingAfterChange, revalidateLandingAfterDelete } from '../hooks/revalidateLanding'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  orderable: true,
  labels: { singular: 'FAQ', plural: 'FAQ' },
  admin: {
    useAsTitle: 'question',
    group: 'Landing page',
    description: 'Drag to change the order questions appear in on the site.',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    afterChange: [revalidateLandingAfterChange],
    afterDelete: [revalidateLandingAfterDelete],
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
}
