import { describe, expect, it } from 'vitest'
import { cleanSermonTitle, sermonListTitle } from './list-title'

describe('cleanSermonTitle', () => {
  it('keeps text after the first slash', () => {
    expect(cleanSermonTitle('영천중앙교회 260617 수요예배 / [공공성] 공공성은 언어')).toBe('[공공성] 공공성은 언어')
  })
  it('returns full title when no slash', () => {
    expect(cleanSermonTitle('영천중앙교회 260614 1여전되회 특송')).toBe('영천중앙교회 260614 1여전되회 특송')
  })
})

describe('cleanSermonTitle — 구분선 형식', () => {
  it('구분선으로 나뉜 제목은 맨 앞 주제만 남긴다', () => {
    expect(cleanSermonTitle('나눔에 참여하라 ㅣ 빌립보서 4:14~23 ㅣ 영천중앙교회')).toBe('나눔에 참여하라')
    expect(cleanSermonTitle('끝이라고 생각할 때 | 출애굽기 14:9-16 | 영천중앙교회 주일예배')).toBe('끝이라고 생각할 때')
    expect(cleanSermonTitle('2026 성탄축하 발표회 | 영천중앙교회')).toBe('2026 성탄축하 발표회')
  })
  it('구분선 형식이면 주제 안의 슬래시는 그대로 둔다', () => {
    expect(cleanSermonTitle('믿음/소망/사랑 | 고린도전서 13:13 | 영천중앙교회 주일예배')).toBe('믿음/소망/사랑')
  })
  it('교회 이름이 맨 뒤에 없으면 구분선으로 자르지 않는다', () => {
    expect(cleanSermonTitle('영천중앙교회 | 시온찬양대 (생명의 주 예수)')).toBe(
      '영천중앙교회 | 시온찬양대 (생명의 주 예수)',
    )
    expect(cleanSermonTitle('영천중앙교회 260621 주일예배 / 믿음 | 소망')).toBe('믿음 | 소망')
  })
})

describe('sermonListTitle', () => {
  it('prefers displayTitle override', () => {
    expect(sermonListTitle({ title: '영천중앙교회 / 원본', displayTitle: '표시제목' })).toBe('표시제목')
  })
  it('falls back to cleaned title when no override', () => {
    expect(sermonListTitle({ title: '영천중앙교회 260621 주일예배 / 채우심', displayTitle: null })).toBe('채우심')
  })
})
