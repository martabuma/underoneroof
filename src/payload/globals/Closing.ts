import { imageField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const Closing = landingGlobal({
  slug: 'closing',
  label: '9. FAQ & closing',
  description: 'Questions are edited in FAQ.',
  fields: [
    { name: 'faqTitle', type: 'text', defaultValue: 'Good to know' },
    sectionHeading(),
    imageField({ name: 'photo' }),
  ],
})
