import type { SiteSetting } from '@/payload-types'

export type ContactLinks = {
  whatsapp: string | null
  instagram: string | null
  instagramHandle: string | null
}

export function whatsappHref(number: string | null | undefined, message?: string | null): string | null {
  const digits = number?.replace(/\D/g, '')
  if (!digits) return null
  const text = message?.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''
  return `https://wa.me/${digits}${text}`
}

export function instagramHref(handle: string | null | undefined): string | null {
  const clean = handle?.trim().replace(/^@/, '')
  return clean ? `https://instagram.com/${clean}` : null
}

export function contactLinks(settings: SiteSetting): ContactLinks {
  return {
    whatsapp: whatsappHref(settings.whatsappNumber, settings.whatsappMessage),
    instagram: instagramHref(settings.instagramHandle),
    instagramHandle: settings.instagramHandle?.trim().replace(/^@/, '') || null,
  }
}

export function roomWhatsappHref(settings: SiteSetting, roomName: string): string | null {
  return whatsappHref(settings.whatsappNumber, `Hi Marta! I would love to stay in ${roomName} at Under One Roof.`)
}
