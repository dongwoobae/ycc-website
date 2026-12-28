/** 홈·예배 시간 페이지에 잠깐 띄우는 안내 띠. 원본: 2026-12-27 주보 알림 3번. */
export const notice = {
  // 좁은 화면에서 구절 중간이 끊기지 않게 나눈 단위다.
  phrases: ['12/31(목) 밤 11시 송구영신예배', '1/1(금) 새벽기도회는 없습니다'],
  // 최신 주보로 걸면 다음 주보가 올라오는 순간 이 알림이 없는 주보로 이어진다.
  href: '/bulletins/29278feb-7886-43d0-9119-6f1fc1e1b369',
  endsAt: '2027-01-02T00:00:00+09:00',
} as const

export function isNoticeActive(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(notice.endsAt)
}
