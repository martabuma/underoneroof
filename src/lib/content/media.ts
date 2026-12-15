import type { Media } from '@/payload-types'

export function asMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' && value.url ? value : null
}

export function asMediaList(values: (number | Media)[] | null | undefined): Media[] {
  return (values ?? []).map(asMedia).filter((media): media is Media => media !== null)
}

export function focalPosition(media: Media): string {
  const x = media.focalX ?? 50
  const y = media.focalY ?? 50
  return `${x}% ${y}%`
}
