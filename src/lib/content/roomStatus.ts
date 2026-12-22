export const ROOM_STATUS = {
  available: { label: 'Available', canBook: true, countsForEarlyBird: false },
  reserved: { label: 'Booked', canBook: false, countsForEarlyBird: true },
  one_bed_left: { label: '1 bed left', canBook: true, countsForEarlyBird: true },
} as const

export type RoomStatus = keyof typeof ROOM_STATUS

export const ROOM_STATUS_OPTIONS = Object.entries(ROOM_STATUS).map(([value, { label }]) => ({
  value,
  label,
}))
