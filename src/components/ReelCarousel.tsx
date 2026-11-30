import { useEffect, useRef, useState } from 'react'

type Reel = { src: string; alt: string }

const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ReelCarousel({ reels }: { reels: Reel[] }) {
  const items = [...reels, ...reels]
  const N = items.length
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const anim = useRef({ pos: 0, target: 0, hover: false, dragging: false, startX: 0, startTarget: 0, moved: false })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => {
      if (!anim.current.hover && !anim.current.dragging) anim.current.target += 1
    }, 2600)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    let id = 0, last = performance.now()
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const a = anim.current
      if (reduce) {
        a.pos = a.target
      } else if (!a.dragging) {
        a.pos += (a.target - a.pos) * Math.min(1, dt * 7)
      }

      const w = stageRef.current?.clientWidth || 640
      const step = Math.min(195, Math.max(105, w * 0.22))

      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        let d = (((i - a.pos) % N) + N) % N
        if (d > N / 2) d -= N
        const abs = Math.abs(d)
        if (abs > 2.65) {
          el.style.opacity = '0'
          el.style.visibility = 'hidden'
          el.style.pointerEvents = 'none'
          continue
        }
        const tx = d * step
        const tz = -abs * 145
        const ry = -d * 24
        const sc = Math.max(0.64, 1 - abs * 0.12)
        const op = Math.max(0, 1 - abs * 0.26)
        const br = Math.max(0.5, 1 - abs * 0.18)
        el.style.transform = `translate3d(${tx}px, 0px, ${tz}px) rotateY(${ry}deg) scale(${sc})`
        el.style.opacity = String(op)
        el.style.filter = `brightness(${br})`
        el.style.zIndex = String(Math.round(100 - abs * 20))
        el.style.visibility = 'visible'
        el.style.pointerEvents = 'auto'
      }

      const nextActive = (((Math.round(a.target) % reels.length) + reels.length) % reels.length)
      setActive(prev => (prev === nextActive ? prev : nextActive))

      id = requestAnimationFrame(render)
    }
    id = requestAnimationFrame(render)
    return () => cancelAnimationFrame(id)
  }, [N, reels.length])

  const spinToCard = (index: number) => {
    const a = anim.current
    if (a.moved) return
    const cur = Math.round(a.target)
    let d = (((index - cur) % N) + N) % N
    if (d > N / 2) d -= N
    a.target = cur + d
  }

  const spinToReel = (reelIdx: number) => {
    const cur = Math.round(anim.current.target)
    const candidates = [reelIdx, reelIdx + reels.length].map(idx => {
      let d = (((idx - cur) % N) + N) % N
      if (d > N / 2) d -= N
      return d
    })
    const best = Math.abs(candidates[0]) <= Math.abs(candidates[1]) ? candidates[0] : candidates[1]
    anim.current.target = cur + best
  }

  const stepBy = (delta: number) => {
    anim.current.target = Math.round(anim.current.target) + delta
  }

  return (
    <div
      className="select-none"
      onMouseEnter={() => (anim.current.hover = true)}
      onMouseLeave={() => { anim.current.hover = false; anim.current.dragging = false }}
    >
      <div
        ref={stageRef}
        onPointerDown={e => {
          anim.current.dragging = true
          anim.current.moved = false
          anim.current.startX = e.clientX
          anim.current.startTarget = anim.current.pos
        }}
        onPointerMove={e => {
          if (!anim.current.dragging) return
          const dx = e.clientX - anim.current.startX
          if (Math.abs(dx) > 12) {
            if (!anim.current.moved) {
              anim.current.moved = true
              e.currentTarget.setPointerCapture(e.pointerId)
            }
          }
          if (!anim.current.moved) return
          const next = anim.current.startTarget - dx / 180
          anim.current.pos = next
          anim.current.target = next
        }}
        onPointerUp={() => {
          if (!anim.current.dragging) return
          anim.current.dragging = false
          if (anim.current.moved) anim.current.target = Math.round(anim.current.pos)
          setTimeout(() => { anim.current.moved = false }, 50)
        }}
        onPointerCancel={() => {
          anim.current.dragging = false
          anim.current.target = Math.round(anim.current.pos)
        }}
        className="relative isolate z-10 flex h-[400px] w-full touch-pan-y cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing sm:h-[460px] md:h-[500px]"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-pink/15 blur-[90px]" />
        {items.map((r, i) => (
          <button
            key={i}
            type="button"
            ref={el => (cardRefs.current[i] = el)}
            onClick={() => spinToCard(i)}
            aria-label={r.alt}
            className="absolute w-[165px] overflow-hidden rounded-[26px] border border-cream/20 bg-[#0b0b0b] shadow-[0_24px_70px_rgba(0,0,0,0.85)] will-change-transform focus-visible:border-pink sm:w-[195px] md:w-[215px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img src={r.src} alt={r.alt} loading="lazy" decoding="async" draggable={false} className="aspect-[9/19] w-full object-contain" />
          </button>
        ))}
      </div>

      <div className="relative z-30 mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous reel"
          className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 font-ui text-sm transition-colors hover:border-pink hover:text-pink"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {reels.map((_, k) => (
            <button
              key={k}
              type="button"
              aria-label={`Show reel ${k + 1}`}
              onClick={() => spinToReel(k)}
              className={`h-2 rounded-full transition-all ${active === k ? 'w-6 bg-pink' : 'w-2 bg-cream/25 hover:bg-cream/50'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next reel"
          className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 font-ui text-sm transition-colors hover:border-pink hover:text-pink"
        >
          →
        </button>
      </div>
    </div>
  )
}
