import { getWorshipScheduleItem } from '@/lib/worship'

// 주보마다 바뀌지 않는 고정 일정이라 worship.ts 에서 그대로 가져온다.
// 관리자가 매주 다시 입력할 이유가 없다.
// 없는 이름은 조용히 빠지지 않고 빌드에서 오류가 나도록 getWorshipScheduleItem 을 쓴다.
const shown = ['주일 1부 예배', '주일 2부 예배', '찬양예배', '수요예배'] as const

export default function BulletinWorshipTimes() {
  const items = shown.map(getWorshipScheduleItem)

  return (
    <section className="rounded-2xl bg-beige p-6">
      <h2 className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold-deep">예배 시간</h2>
      <dl className="mt-3 divide-y divide-ink/10">
        {items.map((item) => (
          <div key={item.name} className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <dt className="font-bold text-ink">{item.name}</dt>
            <dd className="text-ink-muted">
              {item.time} · {item.place}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
