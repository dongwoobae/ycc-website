import { Fragment, type ReactNode } from 'react'
import Container from '@/components/layout/Container'
import Reveal from '@/components/ui/Reveal'
import { churchInfo } from '@/lib/church'

// 홈 #1 — PDF 수정요청: Welcome to + 교회명만 남김(태그라인·버튼 제거).
// 2026-12 교회 요청: 금색 선 아래에 그해 교회 표어와 본문 말씀을 둔다.
// notice 는 고정 헤더 바로 아래에 붙는 안내 띠다. 낮은 화면에서 글자를 덮지 않도록 본문을 내린다.
export default function ImmersiveHero({ notice }: { notice?: ReactNode }) {
  const { motto } = churchInfo

  return (
    <section
      className={`relative isolate flex min-h-[620px] h-[100svh] items-center overflow-hidden bg-beige text-ink ${notice ? 'pt-24' : ''}`}
    >
      {notice ? <div className="absolute inset-x-0 top-20 z-10">{notice}</div> : null}
      <Container size="wide" className="text-center">
        <Reveal delay={60}>
          <p className="text-[clamp(13px,1.6vw,16px)] font-extrabold uppercase tracking-[0.3em] text-gold-deep">
            Welcome to
          </p>
        </Reveal>
        <Reveal delay={140}>
          <h1 className="mt-5 text-[clamp(46px,9vw,104px)] font-extrabold leading-[1.08] tracking-[-0.01em] text-accent-deep">
            {churchInfo.name}
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <div className="mx-auto mt-9 h-1 w-16 bg-gold" aria-hidden />
        </Reveal>
        <Reveal delay={300}>
          <figure className="mt-10">
            <p className="text-[13px] font-bold tracking-[0.2em] text-gold-deep">{motto.year} 교회 표어</p>
            {/* 구절 단위로 inline-block 이라 좁은 화면에서는 쉼표 뒤에서만 줄이 바뀐다. */}
            <p className="mt-3 break-keep text-[clamp(22px,3vw,34px)] font-extrabold leading-snug text-accent-deep">
              {motto.phrases.map((phrase, i) => (
                <Fragment key={phrase}>
                  {i > 0 ? ' ' : null}
                  <span className="inline-block">{phrase}</span>
                </Fragment>
              ))}
            </p>
            <blockquote className="mx-auto mt-5 max-w-xl break-keep text-[clamp(14px,1.5vw,16px)] leading-7 text-ink-muted">
              {motto.verseLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </blockquote>
            <figcaption className="mt-2 text-[13.5px] font-bold text-gold-deep">{motto.reference}</figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}
