export const MAX_GUEST_ICONS = 4

export function guestsLabel(guests: number): string {
  return guests === 1 ? '1 guest' : `${guests} guests`
}

export function guestIconCount(guests: number): number {
  return Math.min(Math.max(Math.round(guests), 1), MAX_GUEST_ICONS)
}
