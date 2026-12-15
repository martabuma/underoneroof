import { parsePhoneNumberFromString } from 'libphonenumber-js/min'

import type { SiteSetting } from '@/payload-types'

export type ContactLinks = {
  whatsapp: string | null
  instagram: string | null
  instagramHandle: string | null
}

const INSTAGRAM_HANDLE = /^[A-Za-z0-9._]{1,30}$/
const INSTAGRAM_PROFILE_URL = /^(?:https?:\/\/)?(?:[a-z]+\.)?instagram\.com\/([^/?#]+)/i
const INSTAGRAM_RESERVED_PATHS = new Set(['p', 'reel', 'reels', 'stories', 'explore', 'tv'])

export function whatsappDigits(value: string | null | undefined): string | null {
  const phone = value?.trim() ? parsePhoneNumberFromString(value.trim()) : undefined
  return phone?.isValid() ? phone.number.slice(1) : null
}

export function whatsappHref(number: string | null | undefined, message?: string | null): string | null {
  const digits = whatsappDigits(number)
  if (!digits) return null
  const text = message?.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''
  return `https://wa.me/${digits}${text}`
}

export function instagramHandle(value: string | null | undefined): string | null {
  const cleaned = value?.trim()
  if (!cleaned) return null
  const fromUrl = cleaned.match(INSTAGRAM_PROFILE_URL)?.[1]
  const handle = (fromUrl ?? cleaned).replace(/^@/, '')
  if (!INSTAGRAM_HANDLE.test(handle) || INSTAGRAM_RESERVED_PATHS.has(handle.toLowerCase())) return null
  return handle
}

export function instagramHref(value: string | null | undefined): string | null {
  const handle = instagramHandle(value)
  return handle ? `https://instagram.com/${handle}` : null
}

export function contactLinks(settings: SiteSetting): ContactLinks {
  return {
    whatsapp: whatsappHref(settings.whatsappNumber, settings.whatsappMessage),
    instagram: instagramHref(settings.instagramHandle),
    instagramHandle: instagramHandle(settings.instagramHandle),
  }
}

export function roomWhatsappHref(settings: SiteSetting, roomName: string): string | null {
  return whatsappHref(settings.whatsappNumber, `Hi Marta! I would love to stay in ${roomName} at Under One Roof.`)
}
