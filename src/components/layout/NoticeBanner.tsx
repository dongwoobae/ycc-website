'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import Container from './Container'
import { isNoticeActive, notice } from '@/lib/notice'

const subscribe = () => () => {}

/**
 * 페이지가 isNoticeActive() 일 때만 렌더하지만, 미리 만들어 둔 HTML 은 종료 시각을 넘겨서도
 * 나갈 수 있어 브라우저에서 한 번 더 확인한다. 하이드레이션은 HTML 과 같아야 하므로 true 로 시작한다.
 */
export default function NoticeBanner() {
  const active = useSyncExternalStore(
    subscribe,
    () => isNoticeActive(),
    () => true,
  )
  if (!active) return null

  return (
    <Link
      href={notice.href}
      className="group block bg-accent-deep text-white transition hover:bg-navy-deep focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
    >
      <Container size="wide" className="flex items-center justify-between gap-4 py-3">
        <span className="flex flex-col gap-x-3 break-keep text-[15px] font-bold leading-6 sm:flex-row sm:items-center sm:text-[16px]">
          {notice.phrases.map((phrase, i) => (
            <span key={phrase} className="flex items-center gap-x-3">
              {i > 0 ? <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" aria-hidden /> : null}
              {phrase}
            </span>
          ))}
        </span>
        <span className="flex-none text-[14px] font-extrabold text-gold-soft group-hover:underline">
          주보 보기 <span aria-hidden>→</span>
        </span>
      </Container>
    </Link>
  )
}
