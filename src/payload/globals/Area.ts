import { DEFAULT_AREA_RADIUS } from '@/lib/content/map'

import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const Area = landingGlobal({
  slug: 'area',
  label: '8. The area',
  fields: [
    sectionHeading(),
    {
      type: 'row',
      fields: [
        {
          name: 'mapLatitude',
          label: 'Circle center, latitude',
          type: 'number',
          required: true,
          admin: {
            description: 'Pick a point a few streets away from the villa, never the exact address.',
          },
        },
        { name: 'mapLongitude', label: 'Circle center, longitude', type: 'number', required: true },
        {
          name: 'mapRadius',
          label: 'Circle radius (meters)',
          type: 'number',
          min: 200,
          max: 3000,
          defaultValue: DEFAULT_AREA_RADIUS,
        },
      ],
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
