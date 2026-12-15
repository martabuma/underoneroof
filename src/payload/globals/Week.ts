import { WEEK_DAYS, WEEK_TONES } from '@/lib/content/week'

import { imageField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const Week = landingGlobal({
  slug: 'week',
  label: '5. A week at Under One Roof',
  fields: [
    sectionHeading(),
    {
      name: 'events',
      type: 'array',
      minRows: 1,
      admin: { description: 'Each plan becomes a colour block on the Monday to Sunday calendar.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              name: 'when',
              type: 'text',
              admin: { description: 'Optional label on phones, for example: Once a week. Empty uses the days.' },
            },
          ],
        },
        { name: 'text', type: 'text' },
        {
          type: 'row',
          fields: [
            {
              name: 'startDay',
              label: 'First day',
              type: 'select',
              required: true,
              defaultValue: 'mon',
              options: WEEK_DAYS.map((day) => ({ label: day.label, value: day.value })),
            },
            {
              name: 'span',
              label: 'Number of days',
              type: 'number',
              min: 1,
              max: 7,
              defaultValue: 1,
            },
            {
              name: 'tone',
              label: 'Colour',
              type: 'select',
              required: true,
              defaultValue: 'terracotta',
              options: [...WEEK_TONES],
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'afterTitle', label: 'Line under the calendar', type: 'text' },
        { name: 'afterText', label: 'Sentence under that line', type: 'text' },
      ],
    },
    {
      name: 'photos',
      type: 'array',
      maxRows: 3,
      fields: [
        imageField({ name: 'photo', required: true }),
        {
          type: 'row',
          fields: [
            { name: 'time', type: 'text', admin: { description: 'For example: Thursday, 19:30' } },
            { name: 'caption', type: 'text' },
          ],
        },
      ],
    },
  ],
})
