// 유튜브 제목에는 키보드의 |와 한글 모음 ㅣ(U+3163)가 섞여 올라온다.
const SEPARATOR = /\s*[|｜ㅣ]\s*/
const CHURCH_DATE_PREFIX = /^영천중앙교회\s+(?:20)?\d{6}\s+/

/**
 * 제목을 설교 주제와 나머지(교회 이름·날짜·예배명·본문)로 나눈다. 주제를 가려낼 수 없으면 null.
 * - '나눔에 참여하라 ㅣ 빌립보서 4:14~23 ㅣ 영천중앙교회' → 맨 앞이 주제 (교회 이름이 맨 뒤에 있을 때만)
 * - '영천중앙교회 260621 주일예배 / 채우심' → "/" 뒤가 주제
 */
export function splitSermonTitle(title: string): { topic: string; rest: string } | null {
  const [first, ...others] = title.trim().split(SEPARATOR)
  if (first && others.at(-1)?.startsWith('영천중앙교회')) return { topic: first, rest: others.join(' | ') }

  const slash = title.indexOf('/')
  const topic = slash === -1 ? '' : title.slice(slash + 1).trim()
  return topic ? { topic, rest: title.slice(0, slash).trim() } : null
}

/**
 * 제목에서 실제 설교 주제만 남긴다. 주제가 따로 없으면 '영천중앙교회 261225 성탄축하 발표회'에서
 * 교회 이름과 날짜만 떼고("/" 뒤가 비었을 때도 같다), 뗄 것도 없으면 원본 그대로 둔다.
 */
export function cleanSermonTitle(title: string): string {
  const split = splitSermonTitle(title)
  if (split) return split.topic
  return (
    title
      .replace(/\/\s*$/, '')
      .trim()
      .replace(CHURCH_DATE_PREFIX, '') || title.trim()
  )
}

/** 목록에 표시할 제목. 관리자가 지정한 displayTitle이 우선, 없으면 자동 정리. */
export function sermonListTitle(sermon: { title: string; displayTitle?: string | null }): string {
  const override = sermon.displayTitle?.trim()
  return override || cleanSermonTitle(sermon.title)
}

/** 검색어(소문자)가 제목에 있는지. 화면에서 뗀 성경 본문·날짜·예배명으로도 찾도록 원제목도 함께 본다. */
export function sermonTitleIncludes(sermon: { title: string; displayTitle?: string | null }, query: string): boolean {
  return [sermonListTitle(sermon), sermon.title].some((title) => title.toLowerCase().includes(query))
}
