import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { AchievementPhoto } from '../data/content'

const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function AchievementShowcase({ photos }: { photos: AchievementPhoto[] }) {
  const items = [...photos, ...photos]
  const N = items.length
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const anim = useRef({ pos: 0, target: 0, hover: false, dragging: false, startX: 0, startTarget: 0, moved: false })
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)

  useEffect(() => {
    if (reduce || lightbox !== null) return
    const t = setInterval(() => {
      if (!anim.current.hover && !anim.current.dragging) anim.current.target += 1
    }, 3400)
    return () => clearInterval(t)
  }, [lightbox])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      else if (e.key === 'ArrowRight') setLightbox(v => (v === null ? null : (v + 1) % photos.length))
      else if (e.key === 'ArrowLeft') setLightbox(v => (v === null ? null : (v - 1 + photos.length) % photos.length))
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [lightbox, photos.length])

  useEffect(() => {
    let id = 0, last = performance.now()
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const a = anim.current
      if (reduce) {
        a.pos = a.target
      } else if (!a.dragging) {
        a.pos += (a.target - a.pos) * Math.min(1, dt * 6.5)
      }

      const w = stageRef.current?.clientWidth || 960
      const step = Math.min(285, Math.max(145, w * 0.25))

      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        let d = (((i - a.pos) % N) + N) % N
        if (d > N / 2) d -= N
        const abs = Math.abs(d)
        if (abs > 2.8) {
          el.style.opacity = '0'
          el.style.visibility = 'hidden'
          el.style.pointerEvents = 'none'
          continue
        }
        const tx = d * step
        const tz = -abs * 165
        const ry = -d * 20
        const sc = Math.max(0.62, 1 - abs * 0.13)
        const op = Math.max(0, 1 - abs * 0.28)
        const br = Math.max(0.45, 1 - abs * 0.22)
        const blur = abs > 0.65 ? Math.min(2.2, (abs - 0.65) * 1.1) : 0
        el.style.transform = `translate3d(${tx}px, 0px, ${tz}px) rotateY(${ry}deg) scale(${sc})`
        el.style.opacity = String(op)
        el.style.filter = `brightness(${br})${blur > 0 ? ` blur(${blur.toFixed(2)}px)` : ''}`
        el.style.zIndex = String(Math.round(100 - abs * 20))
        el.style.visibility = 'visible'
        el.style.pointerEvents = 'auto'
      }

      const nextActive = (((Math.round(a.target) % photos.length) + photos.length) % photos.length)
      setActive(prev => (prev === nextActive ? prev : nextActive))

      id = requestAnimationFrame(render)
    }
    id = requestAnimationFrame(render)
    return () => cancelAnimationFrame(id)
  }, [N, photos.length])

  const onCardClick = (index: number) => {
    const a = anim.current
    if (a.moved) return
    const cur = Math.round(a.target)
    let d = (((index - cur) % N) + N) % N
    if (d > N / 2) d -= N
    if (Math.abs(d) < 0.35) {
      setLightbox(index % photos.length)
      return
    }
    a.target = cur + d
  }

  const spinToPhoto = (photoIdx: number) => {
    const cur = Math.round(anim.current.target)
    const candidates = [photoIdx, photoIdx + photos.length].map(idx => {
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

  const current = photos[active]

  return (
    <div
      className="mt-12 select-none"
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
          if (Math.abs(dx) > 12 && !anim.current.moved) {
            anim.current.moved = true
            e.currentTarget.setPointerCapture(e.pointerId)
          }
          if (!anim.current.moved) return
          const next = anim.current.startTarget - dx / 220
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
        className="relative isolate z-10 flex h-[340px] w-full touch-pan-y cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing sm:h-[410px] md:h-[460px]"
        style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
      >
        {/* Cinematic ambient spotlight behind center frame */}
        <div className="pointer-events-none absolute h-80 w-[440px] rounded-full bg-pink/15 blur-[110px]" />

        {items.map((p, i) => {
          const isFocused = i % photos.length === active
          return (
            <button
              key={i}
              type="button"
              ref={el => (cardRefs.current[i] = el)}
              onClick={() => onCardClick(i)}
              aria-label={`${p.title} — click to inspect`}
              className={`group absolute w-[260px] overflow-hidden rounded-[22px] border bg-[#09080b] shadow-[0_30px_80px_rgba(0,0,0,0.9)] will-change-transform focus-visible:border-pink sm:w-[340px] md:w-[410px] ${
                isFocused ? 'border-pink/45 shadow-[0_30px_90px_rgba(255,95,191,0.18)]' : 'border-cream/15'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e0c11]">
                <img
                  src={p.src}
                  alt={p.title}
                  draggable={false}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-[4500ms] ease-out ${
                    isFocused && !reduce ? 'scale-[1.03] group-hover:scale-[1.06]' : 'scale-100'
                  }`}
                />
                {/* Filmic gradient vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/25" />
                {/* Subtle specular sheen on hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-pink">
                      {p.tag}
                    </span>
                    <span className="mt-0.5 block truncate font-ui text-sm font-semibold text-cream md:text-base">
                      {p.title}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full border border-cream/20 bg-ink/70 px-2.5 py-1 font-mono text-[10px] text-cream/85 backdrop-blur-sm">
                    Zoom ↗
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active achievement caption */}
      <div className="mx-auto mt-2 max-w-xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-body text-sm text-cream/80">{current.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="relative z-30 mt-5 flex items-center justify-center gap-4 px-4">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous achievement photo"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/20 font-ui text-sm transition-colors hover:border-pink hover:text-pink"
        >
          ←
        </button>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {photos.map((p, k) => (
            <button
              key={p.src}
              type="button"
              aria-label={`Show ${p.title}`}
              onClick={() => spinToPhoto(k)}
              className={`h-2 rounded-full transition-all ${active === k ? 'w-6 bg-pink' : 'w-2 bg-cream/25 hover:bg-cream/50'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next achievement photo"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/20 font-ui text-sm transition-colors hover:border-pink hover:text-pink"
        >
          →
        </button>
      </div>

      {/* Cinematic Lightbox Modal */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightbox(null)}
            data-lenis-prevent
            role="dialog"
            aria-modal
            aria-label={photos[lightbox].title}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md md:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-cream/15 bg-[#0c0a0f] shadow-[0_30px_120px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between border-b border-cream/10 px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-pink">
                    {photos[lightbox].tag} · {String(lightbox + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                  </span>
                  <h3 className="font-ui text-base font-semibold text-cream md:text-lg">
                    {photos[lightbox].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="rounded-full border border-cream/20 px-3.5 py-1.5 font-ui text-xs text-cream transition-colors hover:border-pink hover:text-pink"
                >
                  Close
                </button>
              </div>
              <div className="relative flex max-h-[70vh] items-center justify-center bg-[#060508] p-3 md:p-6">
                <img
                  src={photos[lightbox].src}
                  alt={photos[lightbox].title}
                  decoding="async"
                  className="max-h-[64vh] w-auto rounded-xl object-contain shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 px-6 py-4">
                <p className="max-w-2xl font-body text-sm text-cream/80">{photos[lightbox].caption}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLightbox((lightbox - 1 + photos.length) % photos.length)}
                    aria-label="Previous photo"
                    className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 font-ui text-sm hover:border-pink hover:text-pink"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightbox((lightbox + 1) % photos.length)}
                    aria-label="Next photo"
                    className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 font-ui text-sm hover:border-pink hover:text-pink"
                  >
                    →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
