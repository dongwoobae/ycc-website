import { describe, expect, it } from 'vitest'
import { classifyByTitle } from './classify-title'

describe('classifyByTitle', () => {
  it('주일찬양예배를 주일예배보다 우선한다', () => {
    expect(classifyByTitle('영천중앙교회 260614 주일찬양예배 / 직분은 사명입니다')).toBe('주일찬양예배')
  })

  it('각 유형을 키워드로 분류한다', () => {
    expect(classifyByTitle('영천중앙교회 260621 주일예배 / [재정] 채우심의 원리')).toBe('주일예배')
    expect(classifyByTitle('영천중앙교회 260617 수요예배 / 공공성')).toBe('수요예배')
    expect(classifyByTitle('영천중앙교회 금요기도회')).toBe('금요기도회')
    expect(classifyByTitle('영천중앙교회 260614 1여전도회 특송')).toBe('특송')
    expect(classifyByTitle('시온찬양대 특별찬양')).toBe('시온찬양대')
    expect(classifyByTitle('창립기념 특별행사')).toBe('특별행사')
  })

  it('성탄예배·송구영신예배는 요일과 상관없이 주일예배로 분류한다', () => {
    expect(classifyByTitle('영천중앙교회 261225 성탄축하예배 / 예수가 왜 필요한가?')).toBe('주일예배')
    expect(classifyByTitle('영천중앙교회 251225 성탄절 축하예배 / 가장 큰 선물 예수 그리스도')).toBe('주일예배')
    expect(classifyByTitle('영천중앙교회 251231 송구영신예배 / 옛적길, 선한길')).toBe('주일예배')
    expect(classifyByTitle('영천중앙교회 성탄 특별예배')).toBe('주일예배')
  })

  it('발표회는 특별행사로 분류한다', () => {
    expect(classifyByTitle('영천중앙교회 261225 성탄축하 발표회')).toBe('특별행사')
    expect(classifyByTitle('영천중앙교회 251221 교회학교 성탄발표회')).toBe('특별행사')
    expect(classifyByTitle('영천중앙교회 성탄축하 발표회 / 예배당에 울린 노래')).toBe('특별행사')
  })

  it('성탄예배 때 올린 찬양대·특송 영상은 찬양 유형을 유지한다', () => {
    expect(classifyByTitle('영천중앙교회 261225 성탄축하예배 시온찬양대 / 고요한 밤 거룩한 밤')).toBe('시온찬양대')
    expect(classifyByTitle('영천중앙교회 성탄축하예배 1여전도회 특송')).toBe('특송')
  })

  it('키워드 없으면 미분류', () => {
    expect(classifyByTitle('영천중앙교회 광고 영상')).toBe('미분류')
    expect(classifyByTitle('')).toBe('미분류')
  })
})
