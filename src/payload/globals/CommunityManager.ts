import { imageField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const CommunityManager = landingGlobal({
  slug: 'community-manager',
  label: '6. Your community manager',
  fields: [
    sectionHeading({ intro: false }),
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text', defaultValue: 'Community manager' },
      ],
    },
    imageField({ name: 'photo', required: true }),
    { name: 'bio', type: 'textarea', required: true, admin: { description: 'Leave an empty line between paragraphs.' } },
    { name: 'signOff', label: 'Closing line', type: 'text' },
    { name: 'cta', label: 'Button', type: 'text', defaultValue: 'Say hi on WhatsApp' },
  ],
})
