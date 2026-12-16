import { imagesField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const About = landingGlobal({
  slug: 'about',
  label: '2. What is Under One Roof',
  fields: [
    sectionHeading(),
    {
      name: 'chapters',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      admin: {
        description: 'The numbered points next to the photos, in order. The title is optional.',
      },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    imagesField({
      name: 'photos',
      required: true,
      description: 'Three or more photos for the collage.',
    }),
    { name: 'benefitsTitle', type: 'text', admin: { description: 'Title above the small cards.' } },
    {
      name: 'benefits',
      type: 'array',
      admin: { description: 'The small cards.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
      ],
    },
  ],
})
