// 유튜브 제목에는 키보드의 |와 한글 모음 ㅣ(U+3163)가 섞여 올라온다.
const SEPARATOR = /\s*[|｜ㅣ]\s*/
const CHURCH_DATE_PREFIX = /^영천중앙교회\s+(?:20)?\d{6}\s+/

/**
 * 제목에서 실제 설교 주제만 남긴다.
 * - '나눔에 참여하라 ㅣ 빌립보서 4:14~23 ㅣ 영천중앙교회' → 맨 앞 (교회 이름이 맨 뒤에 있을 때만)
 * - '영천중앙교회 260621 주일예배 / 채우심' → "/" 뒤
 * - '영천중앙교회 261225 성탄축하 발표회' → 교회 이름과 날짜를 뗀 나머지 ("/" 뒤가 비었을 때도 같다)
 * 모두 아니면 원본 그대로.
 */
export function cleanSermonTitle(title: string): string {
  const parts = title.trim().split(SEPARATOR)
  if (parts.length > 1 && parts[0] && parts[parts.length - 1].startsWith('영천중앙교회')) return parts[0]

  const slash = title.indexOf('/')
  const topic = slash === -1 ? '' : title.slice(slash + 1).trim()
  if (topic) return topic

  const beforeSlash = slash === -1 ? title : title.slice(0, slash)
  return beforeSlash.trim().replace(CHURCH_DATE_PREFIX, '') || title.trim()
}

/** 목록에 표시할 제목. 관리자가 지정한 displayTitle이 우선, 없으면 자동 정리. */
export function sermonListTitle(sermon: { title: string; displayTitle?: string | null }): string {
  const override = sermon.displayTitle?.trim()
  return override || cleanSermonTitle(sermon.title)
}
