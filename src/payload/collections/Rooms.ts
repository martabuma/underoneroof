import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { wholeNumber } from '../fields/wholeNumber'
import {
  revalidateLandingAfterChange,
  revalidateLandingAfterDelete,
} from '../hooks/revalidateLanding'

export const Rooms: CollectionConfig = {
  slug: 'rooms',
  orderable: true,
  admin: {
    useAsTitle: 'name',
    group: 'Landing page',
    defaultColumns: ['name', 'price', 'status'],
    description: 'Drag to change the order rooms appear in on the site.',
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
    { name: 'name', type: 'text', required: true, admin: { description: 'For example: Room 101' } },
    {
      name: 'tagline',
      type: 'text',
      admin: { description: 'One short line that sells the room.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'bed', type: 'text', admin: { description: 'For example: Queen bed' } },
        {
          name: 'bathroom',
          type: 'text',
          admin: { description: 'For example: Private bathroom with bathtub' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'guests',
          type: 'number',
          min: 1,
          admin: {
            description: 'People who stay in this room. The site shows one person icon each.',
          },
        },
        { name: 'sizeSqm', label: 'Size (m²)', type: 'number', min: 1 },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'number',
          min: 0,
          validate: wholeNumber,
          admin: {
            description:
              'Price per person for the whole month. Leave empty to show "Ask for price".',
          },
        },
        {
          name: 'earlyBirdPrice',
          type: 'number',
          min: 1,
          validate: wholeNumber,
          admin: {
            description:
              'Lower price per person for the first bookings (set how many in "4. The villa"). The regular price shows crossed out next to it. Leave empty for no early bird.',
          },
        },
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'available',
          options: [
            { label: 'Available', value: 'available' },
            { label: 'Reserved', value: 'reserved' },
          ],
        },
      ],
    },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      minRows: 1,
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { description: 'The first photo is the cover. Drag to reorder.' },
    },
  ],
}
