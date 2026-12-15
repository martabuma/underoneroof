import { imageField } from '../fields/image'
import { landingGlobal } from './landingGlobal'

export const Hero = landingGlobal({
  slug: 'hero',
  label: '1. Cover',
  description: 'The first screen with the video.',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          label: 'Title, first line',
          type: 'text',
          required: true,
          admin: { description: 'Shown in terracotta.' },
        },
        {
          name: 'titleSecondLine',
          label: 'Title, second line',
          type: 'text',
          admin: { description: 'Shown in navy.' },
        },
      ],
    },
    { name: 'subtitle', type: 'textarea' },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: { description: 'Short loop without sound, 15 to 30 seconds, MP4.' },
    },
    imageField({ name: 'poster', required: true, description: 'Shown while the video loads and when it cannot play.' }),
    {
      type: 'row',
      fields: [
        { name: 'primaryCta', label: 'Main button', type: 'text', defaultValue: 'Save your spot' },
        { name: 'secondaryCta', label: 'Second link', type: 'text', defaultValue: 'See the villa' },
      ],
    },
  ],
})
