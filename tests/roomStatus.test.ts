import assert from 'node:assert/strict'
import test from 'node:test'

import { earlyBirdOpen, roomPrice } from '../src/lib/content/pricing'
import { ROOM_STATUS } from '../src/lib/content/roomStatus'

const rates = { price: 750, earlyBirdPrice: 690 }
const available = { ...rates, status: 'available' } as const
const room201 = { ...rates, status: 'one_bed_left' } as const
const room203 = { ...rates, status: 'reserved' } as const

test('201 and 203 each count once, but the last bed can still be booked', () => {
  const rooms = [available, room201, room203]
  assert.equal(earlyBirdOpen(rooms, 2), false)
  assert.equal(earlyBirdOpen(rooms, 3), true)
  assert.equal(rooms.filter(({ status }) => ROOM_STATUS[status].canBook).length, 2)
  assert.deepEqual(roomPrice(room201, true), { amount: 690, regular: 750 })
  assert.deepEqual(roomPrice(room203, true), { amount: 750, regular: null })
})

test('the third distinct booking closes the discount, filling 201 alone does not', () => {
  const full201 = { ...room201, status: 'reserved' } as const
  const booked202 = { ...available, status: 'reserved' } as const
  assert.equal(earlyBirdOpen([full201, available, room203], 3), true)
  const open = earlyBirdOpen([room201, booked202, room203], 3)
  assert.equal(open, false)
  assert.deepEqual(roomPrice(room201, open), { amount: 750, regular: null })
  assert.equal(earlyBirdOpen([available], 0), false)
})
