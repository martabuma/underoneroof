import type { Field } from 'payload'

export function footnoteField(description: string): Field {
  return { name: 'footnote', type: 'text', admin: { description } }
}
