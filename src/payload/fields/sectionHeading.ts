import type { Field } from 'payload'

type Options = { intro?: boolean }

export function sectionHeading({ intro = true }: Options = {}): Field {
  return {
    name: 'heading',
    type: 'group',
    label: 'Section heading',
    fields: [
      { name: 'eyebrow', type: 'text', admin: { description: 'Small line above the title.' } },
      {
        name: 'title',
        type: 'text',
        required: true,
        admin: { description: 'Wrap words in *asterisks* to show them in italic and color.' },
      },
      {
        name: 'lead',
        type: 'text',
        admin: { description: 'Bold line right under the title. Good place for the main search words.' },
      },
      ...(intro ? [{ name: 'intro', type: 'textarea' } as Field] : []),
    ],
  }
}
