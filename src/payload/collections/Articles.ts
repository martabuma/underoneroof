import {
  HeadingFeature,
  lexicalEditor,
  LinkFeature,
  FixedToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { slugField, type CollectionConfig } from 'payload'

import { authenticated } from '../access'
import { imageField } from '../fields/image'
import {
  revalidateLandingAfterChange,
  revalidateLandingAfterDelete,
} from '../hooks/revalidateLanding'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Nomad Journal' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'publishedAt', 'updatedAt'],
    preview: ({ id }) => (id ? `/preview/journal/${id}` : null),
    description: 'Save a draft to preview it. Only published articles appear on the website.',
  },
  access: {
    create: authenticated,
    read: authenticated,
    readVersions: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  versions: { drafts: true },
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        if (data._status === 'published') {
          data.publishedAt = originalDoc?.publishedAt || new Date().toISOString()
        }
        return data
      },
    ],
    afterChange: [revalidateLandingAfterChange],
    afterDelete: [revalidateLandingAfterDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: { description: 'Shown on cards and in search results.' },
    },
    imageField({ name: 'cover', label: 'Cover photo', required: true }),
    {
      name: 'body',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures.filter(
            ({ key }) => !['heading', 'link', 'relationship'].includes(key),
          ),
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
          LinkFeature({ disabledCollections: ['users', 'articles', 'media', 'faqs', 'rooms'] }),
          FixedToolbarFeature(),
        ],
      }),
    },
    {
      name: 'author',
      type: 'text',
      defaultValue: 'Marta',
      required: true,
      admin: { position: 'sidebar' },
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', readOnly: true } },
  ],
}
