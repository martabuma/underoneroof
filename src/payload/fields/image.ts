import type { Field } from 'payload'

type Options = { name: string; label?: string; required?: boolean; description?: string }

export function imageField({ name, label, required = false, description }: Options): Field {
  return {
    name,
    label,
    type: 'upload',
    relationTo: 'media',
    required,
    filterOptions: { mimeType: { contains: 'image' } },
    admin: description ? { description } : undefined,
  }
}

export function imagesField({ name, label, required = false, description }: Options): Field {
  return {
    name,
    label,
    type: 'upload',
    relationTo: 'media',
    hasMany: true,
    required,
    filterOptions: { mimeType: { contains: 'image' } },
    admin: description ? { description } : undefined,
  }
}
