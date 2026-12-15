import { footnoteField } from '../fields/footnote'
import { imageField } from '../fields/image'
import { sectionHeading } from '../fields/sectionHeading'
import { landingGlobal } from './landingGlobal'

export const Included = landingGlobal({
  slug: 'included',
  label: '3. What is included',
  fields: [
    sectionHeading(),
    imageField({ name: 'photo', description: 'Shown when an item has no photo of its own.' }),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: { description: 'Each item shows its own photo while it is the active line.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
        imageField({ name: 'photo' }),
      ],
    },
    footnoteField('Small line under the list, for example what is not included.'),
  ],
})
