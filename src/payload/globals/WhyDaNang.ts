import { imageField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const WhyDaNang = landingGlobal({
  slug: 'why-da-nang',
  label: '7. Why Da Nang',
  fields: [
    sectionHeading(),
    {
      name: 'reasons',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        imageField({ name: 'photo' }),
      ],
    },
  ],
})
