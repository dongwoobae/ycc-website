import { describe, expect, it } from 'vitest'
import { churchInfo } from './church'

describe('churchInfo', () => {
  // 2026-12 교회 전화번호 변경: 054-334-6644~5 두 회선 → 053-337-5692 한 회선.
  it('has the single office phone number', () => {
    expect(churchInfo.phone).toBe('053-337-5692')
    expect(churchInfo).not.toHaveProperty('phone2')
  })
})
