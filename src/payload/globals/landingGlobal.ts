import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateLandingAfterGlobalChange } from '../hooks/revalidateLanding'

type Options = Pick<GlobalConfig, 'slug' | 'label' | 'fields'> & { description?: string; group?: string }

export function landingGlobal({ slug, label, fields, description, group = 'Landing page' }: Options): GlobalConfig {
  return {
    slug,
    label,
    admin: { group, description },
    access: { read: anyone, update: authenticated },
    hooks: { afterChange: [revalidateLandingAfterGlobalChange] },
    fields,
  }
}
