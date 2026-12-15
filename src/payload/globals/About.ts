import { imagesField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const About = landingGlobal({
  slug: 'about',
  label: '2. What is Under One Roof',
  fields: [
    sectionHeading({ intro: false }),
    {
      name: 'chapters',
      type: 'array',
      minRows: 1,
      maxRows: 3,
      admin: { description: 'The short story told in order: what coliving is, then this pop-up. The title is optional.' },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    imagesField({ name: 'photos', required: true, description: 'Three or more photos for the collage.' }),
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
