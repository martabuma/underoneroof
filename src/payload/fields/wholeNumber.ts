import type { NumberFieldSingleValidation } from 'payload'
import { number } from 'payload/shared'

export const wholeNumber: NumberFieldSingleValidation = (value, options) => {
  if (typeof value === 'number' && !Number.isInteger(value))
    return 'Use a whole number, no decimals.'
  return number(value, options)
}
