import { EARLY_BIRD_LABEL, EARLY_BIRD_NOTE, EARLY_BIRD_ROOMS_TOKEN } from '@/lib/content/pricing'

import { imageField } from '../fields/image'
import { wholeNumber } from '../fields/wholeNumber'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const Villa = landingGlobal({
  slug: 'villa',
  label: '4. The villa',
  description: 'The house and how to join. Rooms and prices are edited in Rooms.',
  fields: [
    sectionHeading(),
    {
      name: 'spaces',
      type: 'array',
      admin: { description: 'Shared spaces: pool, kitchen, rooftop...' },
      fields: [
        { name: 'title', type: 'text', required: true },
        imageField({ name: 'photo', required: true }),
      ],
    },
    { name: 'roomsTitle', type: 'text', defaultValue: 'Pick your room' },
    {
      name: 'priceNote',
      type: 'text',
      admin: {
        description:
          'Extra line under every price, which already says "per person / month". For example "Bills included".',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'earlyBirdRooms',
          type: 'number',
          min: 0,
          validate: wholeNumber,
          defaultValue: 3,
          admin: {
            description:
              'Early bird ends when this many rooms are Booked or have 1 bed left. Set 0 to turn it off.',
          },
        },
        {
          name: 'earlyBirdLabel',
          type: 'text',
          defaultValue: EARLY_BIRD_LABEL,
          admin: { description: 'Shown next to the early bird price.' },
        },
      ],
    },
    {
      name: 'earlyBirdNote',
      type: 'text',
      defaultValue: EARLY_BIRD_NOTE,
      admin: {
        description: `Shown above the rooms while the early bird is on. ${EARLY_BIRD_ROOMS_TOKEN} becomes the number of early bird rooms.`,
      },
    },
    { name: 'joinTitle', type: 'text', defaultValue: 'How to join' },
    {
      name: 'joinSteps',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
      ],
    },
  ],
})
