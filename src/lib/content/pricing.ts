import { ROOM_STATUS, type RoomStatus } from './roomStatus'

export const EARLY_BIRD_LABEL = 'Early bird'
export const PRICE_BASIS = 'per person / month'
export const EARLY_BIRD_ROOMS_TOKEN = '{rooms}'
export const EARLY_BIRD_NOTE = `Early bird prices for the first ${EARLY_BIRD_ROOMS_TOKEN} rooms booked, whichever they are.`

type PricedRoom = {
  price?: number | null
  earlyBirdPrice?: number | null
  status: RoomStatus
}

export type RoomPrice = { amount: number; regular: number | null }

export function earlyBirdOpen(
  rooms: PricedRoom[],
  earlyBirdRooms: number | null | undefined,
): boolean {
  if (!earlyBirdRooms || earlyBirdRooms <= 0) return false
  return rooms.filter((room) => ROOM_STATUS[room.status].countsForEarlyBird).length < earlyBirdRooms
}

export function roomPrice(room: PricedRoom, earlyBird: boolean): RoomPrice | null {
  if (typeof room.price !== 'number') return null
  const early = room.earlyBirdPrice
  const offered = earlyBird && ROOM_STATUS[room.status].canBook
  if (
    offered &&
    typeof early === 'number' &&
    early > 0 &&
    Math.round(early) < Math.round(room.price)
  ) {
    return { amount: early, regular: room.price }
  }
  return { amount: room.price, regular: null }
}

export function earlyBirdNote(
  template: string | null | undefined,
  earlyBirdRooms: number | null | undefined,
): string | null {
  const text = template?.trim()
  if (!text || !earlyBirdRooms) return null
  return text.split(EARLY_BIRD_ROOMS_TOKEN).join(String(earlyBirdRooms))
}
