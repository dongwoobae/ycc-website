import { describe, expect, it } from 'vitest'
import { isNoticeActive } from './notice'

describe('isNoticeActive', () => {
  it.each([
    ['2027-01-01T23:59:59+09:00', true],
    ['2027-01-02T00:00:00+09:00', false],
  ])('%s → %s', (now, expected) => {
    expect(isNoticeActive(new Date(now))).toBe(expected)
  })
})
