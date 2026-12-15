import { instagramHandle, whatsappDigits } from '@/lib/content/contact'

import { imageField } from '../fields/image'
import { landingGlobal } from './landingGlobal'

export const SiteSettings = landingGlobal({
  slug: 'site-settings',
  label: 'Contact & dates',
  group: 'Settings',
  description: 'Contact links, dates and places of the pop-up. Used across the whole site.',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'whatsappNumber',
          type: 'text',
          admin: { description: 'International format with country code, for example +84 912 345 678.' },
          validate: (value: string | null | undefined) =>
            !value ||
            whatsappDigits(value) !== null ||
            'Not a valid number. Use + and the country code, for example +84 912 345 678.',
        },
        {
          name: 'instagramHandle',
          type: 'text',
          admin: { description: 'The account name or the profile link, for example under1roof.coliving.' },
          validate: (value: string | null | undefined) =>
            !value ||
            instagramHandle(value) !== null ||
            'Not an Instagram account. Paste the account name or the profile link.',
        },
      ],
    },
    {
      name: 'whatsappMessage',
      type: 'text',
      defaultValue: 'Hi Marta! I would love to join Under One Roof.',
      admin: { description: 'Message already written when someone taps a WhatsApp button.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'startDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
        { name: 'endDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'places', type: 'number', min: 1, defaultValue: 7, admin: { description: 'Total places in the house.' } },
        {
          name: 'currency',
          type: 'select',
          required: true,
          defaultValue: 'USD',
          options: ['USD', 'EUR', 'VND'],
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Google & link previews',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        imageField({ name: 'image', description: 'Shown when the link is shared on WhatsApp or Instagram.' }),
      ],
    },
  ],
})
