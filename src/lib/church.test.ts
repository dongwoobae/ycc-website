import { describe, expect, it } from 'vitest'
import { churchInfo } from './church'

describe('churchInfo', () => {
  // 2026-12 교회 전화번호 변경: 054-334-6644~5 두 회선 → 054-337-5692 한 회선.
  it('has the single office phone number', () => {
    expect(churchInfo.phone).toBe('054-337-5692')
    expect(churchInfo).not.toHaveProperty('phone2')
  })

  // 주보 표지에는 지역번호 없이 337-5693으로만 적혀 있다.
  it('has the office fax number', () => {
    expect(churchInfo.fax).toBe('054-337-5693')
  })

  // 2027 교회 표어 (현수막 원본: [현수막]2027교회표어). 홈 첫 화면에 쓴다.
  it('has the 2027 church motto with its verse', () => {
    expect(churchInfo.motto).toEqual({
      year: 2027,
      phrases: ['생명 있는 예배,', '돌봄 있는 구역'],
      verseLines: ['살리는 것은 영이니 육은 무익하니라', '내가 너희에게 이른 말은 영이요 생명이라'],
      reference: '요한복음 6:63',
    })
  })
})
