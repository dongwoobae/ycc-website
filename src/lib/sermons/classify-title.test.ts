import { describe, expect, it } from 'vitest'
import { classifyByTitle, classifyVideo } from './classify-title'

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

  it('예배명이 함께 적혀 있어도 찬양대·특송 영상은 찬양 유형으로 분류한다', () => {
    expect(classifyByTitle('천사 찬송하기를 | 시온찬양대 | 영천중앙교회 주일예배')).toBe('시온찬양대')
    expect(classifyByTitle('살아낸 만큼 사랑한 만큼 ㅣ 시온찬양대 ㅣ 영천중앙교회 송구영신예배')).toBe('시온찬양대')
    expect(classifyByTitle('은혜 | 1여전도회 특송 | 영천중앙교회 수요예배')).toBe('특송')
  })

  it('설교 주제에 나온 낱말이 아니라 예배명이 적힌 자리를 따른다', () => {
    expect(classifyByTitle('영천중앙교회 261223 수요예배 / 찬양대의 사명')).toBe('수요예배')
    expect(classifyByTitle('영천중앙교회 260621 주일예배 / 특송보다 중요한 것')).toBe('주일예배')
    expect(classifyByTitle('주일예배의 회복 | 시편 100:4 | 영천중앙교회 수요예배')).toBe('수요예배')
    expect(classifyByTitle('찬양대의 사명 | 역대상 25:1 | 영천중앙교회 주일예배')).toBe('주일예배')
  })

  it('앞자리에 유형이 없으면 주제에서 찾는다', () => {
    expect(classifyByTitle('영천중앙교회 261025 / 시온찬양대 특별찬양')).toBe('시온찬양대')
    expect(classifyByTitle('2026 성탄축하 발표회 | 영천중앙교회')).toBe('특별행사')
  })

  it('키워드 없으면 미분류', () => {
    expect(classifyByTitle('영천중앙교회 광고 영상')).toBe('미분류')
    expect(classifyByTitle('')).toBe('미분류')
  })
})

describe('classifyVideo', () => {
  const wednesday =
    '나눔에 참여하는 삶이 복입니다.\n📖 빌립보서 4:14-23 | 김선찬 목사\n⛪ 영천중앙교회 수요예배 오후 7시 30분 | 경북 영천시 완산중앙8길 21'
  const sunday =
    '결단보다 드림입니다\n📖 로마서 12:1 | 김선찬 목사\n⛪ 영천중앙교회 주일예배 오전 9시 · 11시 | 경북 영천시 완산중앙8길 21'

  it('제목에 예배명이 없는 설교는 설명란의 예배명으로 분류한다', () => {
    expect(
      classifyVideo({ title: '나눔에 참여하라 ㅣ 빌립보서 4:14~23 ㅣ 영천중앙교회', description: wednesday }),
    ).toBe('수요예배')
    expect(classifyVideo({ title: '결단보다 드림입니다 ㅣ 로마서12:1 ㅣ 영천중앙교회', description: sunday })).toBe(
      '주일예배',
    )
  })

  it('제목으로 분류되면 설명란을 보지 않는다', () => {
    expect(classifyVideo({ title: '은혜 | 요한복음 1:1 | 영천중앙교회 주일예배', description: wednesday })).toBe(
      '주일예배',
    )
    expect(classifyVideo({ title: '천사 찬송하기를 | 시온찬양대 | 영천중앙교회', description: sunday })).toBe(
      '시온찬양대',
    )
  })

  it('성경 구절이 없는 제목은 설명란의 예배 안내 문구에 끌려가지 않는다', () => {
    expect(classifyVideo({ title: '2026 상반기 사역 영상 | 영천중앙교회', description: sunday })).toBe('미분류')
  })

  it('시각 표기를 성경 구절로 착각하지 않는다', () => {
    expect(classifyVideo({ title: '교회학교 여름캠프 오후 2:30 | 영천중앙교회', description: sunday })).toBe('미분류')
    expect(classifyVideo({ title: '새가족 환영회 11:00 | 영천중앙교회', description: sunday })).toBe('미분류')
  })

  it('장·편으로 적은 성경 구절도 설교로 본다', () => {
    for (const title of ['목자 | 시편 23편 | 영천중앙교회', '헤세드 | 룻기 2장 | 영천중앙교회']) {
      expect(classifyVideo({ title, description: wednesday })).toBe('수요예배')
    }
  })

  it('주제에 예배명이나 찬양대가 나와도 설명란의 예배명을 먼저 따른다', () => {
    expect(classifyVideo({ title: '찬양대의 사명 | 역대상 25:1 | 영천중앙교회', description: wednesday })).toBe(
      '수요예배',
    )
  })

  it('설명란의 성탄예배·송구영신예배도 주일예배로 본다', () => {
    const title = '가장 큰 선물 | 누가복음 2:11 | 영천중앙교회'
    expect(classifyVideo({ title, description: '⛪ 성탄축하예배 오전 11시' })).toBe('주일예배')
    expect(classifyVideo({ title, description: '⛪ 영천중앙교회 성탄절 축하예배' })).toBe('주일예배')
    expect(classifyVideo({ title, description: '⛪ 영천중앙교회 송구영신예배' })).toBe('주일예배')
    expect(classifyVideo({ title, description: '성탄축하예배 오전 11시 / 수요예배 오후 7시' })).toBe('미분류')
    expect(classifyVideo({ title, description: '성탄의 기쁨을 나눕니다. 수요예배 오후 7시 30분' })).toBe('수요예배')
  })

  it('설명란에 서로 다른 예배가 함께 적혀 있으면 미분류로 둔다', () => {
    const both = '⛪ 주일예배 오전 9시 · 11시 | 수요예배 오후 7시 30분'
    expect(classifyVideo({ title: '은혜 ㅣ 로마서 1:1 ㅣ 영천중앙교회', description: both })).toBe('미분류')
  })

  it('설명란이 없거나 비어 있으면 제목만으로 판단한다', () => {
    expect(classifyVideo({ title: '은혜 ㅣ 로마서 1:1 ㅣ 영천중앙교회' })).toBe('미분류')
    expect(classifyVideo({ title: '은혜 ㅣ 로마서 1:1 ㅣ 영천중앙교회', description: '' })).toBe('미분류')
    expect(classifyVideo({ title: '영천중앙교회 260617 수요예배 / 공공성' })).toBe('수요예배')
  })
})
