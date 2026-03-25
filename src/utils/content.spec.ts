import { describe, expect, it } from 'vitest'
import { isExplicit } from './content.js'

describe('isExplicit', () => {
  it('should return true when explicit flag is 1', () => {
    expect(isExplicit(1)).toBe(true)
  })

  it('should return false when explicit flag is 0', () => {
    expect(isExplicit(0)).toBe(false)
  })

  it('should return false for other numbers', () => {
    expect(isExplicit(2)).toBe(false)
    expect(isExplicit(-1)).toBe(false)
  })
})
