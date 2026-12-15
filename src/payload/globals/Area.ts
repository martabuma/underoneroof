import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const Area = landingGlobal({
  slug: 'area',
  label: '8. The area',
  fields: [
    sectionHeading(),
    {
      name: 'mapQuery',
      label: 'Map location',
      type: 'text',
      required: true,
      admin: { description: 'Address or place name exactly as you would type it in Google Maps.' },
    },
    {
      name: 'places',
      label: 'Nearby',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'distance', type: 'text', admin: { description: 'For example: 5 min walk' } },
          ],
        },
        { name: 'note', type: 'text' },
      ],
    },
  ],
})
