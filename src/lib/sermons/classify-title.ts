import { extractScripture } from '@/lib/thumbnails/scripture'
import type { WorshipType } from '@/lib/types'

/**
 * 제목 키워드로 예배 유형을 추정한다. 우선순위 순서가 중요하다.
 * (예: '주일찬양예배'는 '주일예배'보다 먼저 검사해야 한다.)
 */
const RULES: ReadonlyArray<readonly [RegExp, WorshipType]> = [
  // 찬양 영상 제목에는 '곡명 | 시온찬양대 | 영천중앙교회 주일예배'처럼 예배명이 함께 적히므로 예배명보다 먼저 검사한다.
  [/(시온\s*)?찬양대/, '시온찬양대'],
  [/특송/, '특송'],
  [/주일\s*찬양\s*예배/, '주일찬양예배'],
  [/주일\s*예배/, '주일예배'],
  [/수요\s*예배/, '수요예배'],
  [/금요(\s*기도회|\s*예배|\s*철야)?/, '금요기도회'],
  // 절기 예배는 요일과 상관없이 주일예배로 모은다. 특별행사보다 앞이어야 '성탄 특별예배'가 설교 목록에서 빠지지 않는다.
  // [^/]*는 '성탄 발표회 / 예배당…'이 '/'를 넘어 이어지는 것을 막는다.
  [/성탄[^/]*예배|송구\s*영신\s*예배/, '주일예배'],
  [/(특별\s*행사|특별\s*예배|행사|발표회)/, '특별행사'],
]

/** 제목으로 WorshipType을 결정한다. 매칭 실패 시 '미분류'. */
export function classifyByTitle(title: string): WorshipType {
  const t = title ?? ''
  for (const [pattern, type] of RULES) {
    if (pattern.test(t)) return type
  }
  return '미분류'
}

/** 설명란에서 찾는 예배명. 설명란은 자유 문장이라 찬양대·행사 같은 일반 낱말은 보지 않는다. */
const DESCRIPTION_SERVICES: ReadonlyArray<readonly [RegExp, WorshipType]> = [
  [/주일\s*찬양\s*예배/, '주일찬양예배'],
  [/주일\s*예배|송구\s*영신\s*예배/, '주일예배'],
  [/수요\s*예배/, '수요예배'],
  [/금요\s*(기도회|예배|철야)/, '금요기도회'],
]

/** 설명란에 적힌 예배가 한 종류일 때만 그 유형을 돌려준다. 여러 예배를 안내하는 문구로는 판단할 수 없다. */
function classifyByDescription(description: string): WorshipType {
  const types = new Set(DESCRIPTION_SERVICES.filter(([pattern]) => pattern.test(description)).map(([, type]) => type))
  const [only] = types
  return types.size === 1 && only ? only : '미분류'
}

/**
 * 제목으로 유형을 정하고, '제목 ㅣ 로마서 12:1 ㅣ 영천중앙교회'처럼 예배명이 없는 설교만 설명란을 본다.
 * 설명란 끝의 예배 시간 안내는 설교가 아닌 영상에도 붙으므로, 제목에 성경 구절이 없으면 미분류로 둔다.
 */
export function classifyVideo(video: { title: string; description?: string }): WorshipType {
  const byTitle = classifyByTitle(video.title)
  if (byTitle !== '미분류' || !video.description || !extractScripture(video.title)) return byTitle
  return classifyByDescription(video.description)
}
