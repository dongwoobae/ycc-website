import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))

import { revalidatePath } from 'next/cache'
import { eventSectionScope, praiseSectionScope, sermonSectionScope } from '@/lib/worship'
import { revalidateSermonPaths } from './revalidate'

const revalidated = () => vi.mocked(revalidatePath).mock.calls.map(([path]) => path)

beforeEach(() => {
  vi.clearAllMocks()
})

describe('revalidateSermonPaths', () => {
  // 예배 종류를 바꾸면 설교가 섹션 사이를 옮겨 간다 — 떠난 페이지와 옮겨 간 페이지가 함께 갱신돼야 한다.
  it('홈과 설교 목록을 쓰는 모든 섹션을 갱신한다', () => {
    revalidateSermonPaths()
    expect(revalidated()).toEqual(
      expect.arrayContaining([
        '/',
        sermonSectionScope.basePath,
        praiseSectionScope.basePath,
        eventSectionScope.basePath,
        '/admin/sermons',
      ]),
    )
  })

  it('id가 있을 때만 상세와 편집 페이지를 갱신한다', () => {
    revalidateSermonPaths()
    expect(revalidated().some((path) => /^\/(admin\/)?sermons\/./.test(path))).toBe(false)

    revalidateSermonPaths('s1')
    expect(revalidated()).toEqual(expect.arrayContaining(['/sermons/s1', '/admin/sermons/s1/edit']))
  })
})
