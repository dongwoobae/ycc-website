// 유튜브 제목에는 키보드의 |와 한글 모음 ㅣ(U+3163)가 섞여 올라온다.
const SEPARATOR = /\s*[|｜ㅣ]\s*/

/**
 * 제목에서 실제 설교 주제만 남긴다.
 * - '나눔에 참여하라 ㅣ 빌립보서 4:14~23 ㅣ 영천중앙교회' → 맨 앞 (교회 이름이 맨 뒤에 있을 때만)
 * - '영천중앙교회 260621 주일예배 / 채우심' → "/" 뒤
 * 둘 다 아니면 원본 그대로.
 */
export function cleanSermonTitle(title: string): string {
  const parts = title.trim().split(SEPARATOR)
  if (parts.length > 1 && parts[0] && parts[parts.length - 1].startsWith('영천중앙교회')) return parts[0]

  const i = title.indexOf('/')
  if (i === -1) return title.trim()
  return title.slice(i + 1).trim() || title.trim()
}

/** 목록에 표시할 제목. 관리자가 지정한 displayTitle이 우선, 없으면 자동 정리. */
export function sermonListTitle(sermon: { title: string; displayTitle?: string | null }): string {
  const override = sermon.displayTitle?.trim()
  return override || cleanSermonTitle(sermon.title)
}
