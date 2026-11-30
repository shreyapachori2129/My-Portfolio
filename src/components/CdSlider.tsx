import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Project } from '../data/content'

const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

const DISC_ART: Record<string, { bg: string; accent: string; img?: string; light?: boolean }> = {
  kavi: {
    bg: 'radial-gradient(circle at 50% 50%, #f3efe6 0%, #ded7c8 100%)',
    accent: '#C2187A',
    img: 'kavi-cd.jpg',
    light: true,
  },
  linkedin: {
    bg: 'radial-gradient(circle at 65% 30%, #312e81 0%, #1e1b4b 45%, #09090b 100%)',
    accent: '#FF5FBF',
  },
  events: {
    bg: 'radial-gradient(circle at 30% 65%, #831843 0%, #3b0764 50%, #09090b 100%)',
    accent: '#F5F2EA',
  },
  internship: {
    bg: 'radial-gradient(circle at 65% 35%, #1e3a5f 0%, #111827 55%, #09090b 100%)',
    accent: '#FF5FBF',
    img: 'internship/drdo-campus.jpg',
  },
}

export default function CdSlider({
  projects,
  paused,
  onOpen,
}: {
  projects: Project[]
  paused: boolean
  onOpen: (index: number) => void
}) {
  const items = [...projects, ...projects]
  const N = items.length
  const stageRef = useRef<HTMLDivElement>(null)
  const slotRefs = useRef<(HTMLButtonElement | null)[]>([])
  const discRefs = useRef<(HTMLDivElement | null)[]>([])
  const anim = useRef({
    pos: 0,
    target: 0,
    hover: false,
    hoverCenter: false,
    spin: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startTarget: 0,
  })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => {
      if (!anim.current.hover && !anim.current.dragging) anim.current.target += 1
    }, 4200)
    return () => clearInterval(t)
  }, [paused])

  useEffect(() => {
    let id = 0
    let last = performance.now()
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const a = anim.current
      if (reduce) {
        a.pos = a.target
      } else if (!a.dragging) {
        a.pos += (a.target - a.pos) * Math.min(1, dt * 6)
      }

      if (!reduce && a.hoverCenter && !a.dragging) {
        a.spin = (a.spin + 22 * dt) % 360
      } else if (!reduce && a.spin !== 0) {
        const targetSpin = Math.round(a.spin / 360) * 360
        const diff = targetSpin - a.spin
        a.spin = Math.abs(diff) < 0.25 ? 0 : a.spin + diff * Math.min(1, dt * 6)
      }

      const w = stageRef.current?.clientWidth || 1100
      const stepX = Math.min(355, Math.max(185, w * 0.31))
      const stepY = Math.min(82, Math.max(32, w * 0.068))

      const curRound = Math.round(a.target)
      const activeIdx = ((curRound % projects.length) + projects.length) % projects.length
      setActive(prev => (prev === activeIdx ? prev : activeIdx))

      for (let i = 0; i < N; i++) {
        const el = slotRefs.current[i]
        if (!el) continue
        let d = (((i - a.pos) % N) + N) % N
        if (d > N / 2) d -= N
        const abs = Math.abs(d)
        if (abs > 2.45) {
          el.style.opacity = '0'
          el.style.visibility = 'hidden'
          el.style.pointerEvents = 'none'
          continue
        }
        const tx = d * stepX
        const ty = -d * stepY
        const tz = -abs * 170
        const ry = -d * 22
        const rx = d * 6
        const rz = d * 12
        const sc = Math.max(0.6, 1 - abs * 0.17)
        const op = Math.max(0, 1 - abs * 0.23)
        const br = Math.max(0.55, 1 - abs * 0.18)

        el.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${sc})`
        el.style.opacity = String(op)
        el.style.filter = `brightness(${br})`
        el.style.zIndex = String(Math.round(100 - abs * 20))
        el.style.visibility = 'visible'
        el.style.pointerEvents = 'auto'

        const disc = discRefs.current[i]
        if (disc) {
          disc.style.transform = abs < 0.35 && a.spin ? `rotate(${a.spin}deg)` : ''
        }
      }

      id = requestAnimationFrame(render)
    }
    id = requestAnimationFrame(render)
    return () => cancelAnimationFrame(id)
  }, [N, projects.length])

  const handleCardClick = (slotIdx: number) => {
    const a = anim.current
    if (a.moved) return
    const cur = Math.round(a.target)
    let d = (((slotIdx - cur) % N) + N) % N
    if (d > N / 2) d -= N
    if (d === 0) {
      onOpen(slotIdx % projects.length)
    } else {
      a.target = cur + d
    }
  }

  const jumpToProject = (projIdx: number) => {
    const cur = Math.round(anim.current.target)
    const candidates = [projIdx, projIdx + projects.length].map(idx => {
      let d = (((idx - cur) % N) + N) % N
      if (d > N / 2) d -= N
      return d
    })
    const best = Math.abs(candidates[0]) <= Math.abs(candidates[1]) ? candidates[0] : candidates[1]
    if (best === 0) onOpen(projIdx)
    else anim.current.target = cur + best
  }

  const stepBy = (delta: number) => {
    anim.current.target = Math.round(anim.current.target) + delta
  }

  const p = projects[active]

  return (
    <div
      className="relative mt-10 select-none overflow-hidden rounded-3xl border border-cream/10 bg-cream/[0.02] px-5 py-8 backdrop-blur-sm md:px-10 md:py-10"
      onMouseEnter={() => (anim.current.hover = true)}
      onMouseLeave={() => {
        anim.current.hover = false
        anim.current.hoverCenter = false
        anim.current.dragging = false
      }}
    >
      {/* Top editorial metadata block (A24-inspired) */}
      <div className="relative z-30 flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="max-w-xs"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink">
              Track 0{active + 1} / 0{projects.length}
            </p>
            <h3 className="mt-1 font-serif text-3xl leading-tight text-cream md:text-4xl">
              {p.title}
            </h3>
            <dl className="mt-4 border-t border-cream/15 text-xs">
              <div className="flex justify-between gap-4 border-b border-cream/15 py-2">
                <dt className="font-mono uppercase text-smoke">Role</dt>
                <dd className="text-right text-cream/90">{p.role.split('—')[0].split(',')[0]}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-cream/15 py-2">
                <dt className="font-mono uppercase text-smoke">Tools</dt>
                <dd className="text-right text-cream/90">{p.tools}</dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-3 self-start">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous disc"
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 font-ui text-sm transition-colors hover:border-pink hover:text-pink"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next disc"
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 font-ui text-sm transition-colors hover:border-pink hover:text-pink"
          >
            →
          </button>
        </div>
      </div>

      {/* 3D Diagonal CD Stage */}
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
          const next = anim.current.startTarget - dx / 240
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
        className="relative isolate z-10 my-2 flex h-[340px] w-full touch-pan-y cursor-grab items-center justify-center active:cursor-grabbing sm:h-[400px] md:h-[450px]"
        style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
      >
        <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-pink/15 blur-[100px]" />
        {items.map((proj, slotIdx) => {
          const art = DISC_ART[proj.id] || {
            bg: 'radial-gradient(circle,#1f1f23,#09090b)',
            accent: '#FF5FBF',
          }
          const isCenter = slotIdx % projects.length === active
          return (
            <button
              key={slotIdx}
              type="button"
              data-play={isCenter ? '' : undefined}
              ref={el => (slotRefs.current[slotIdx] = el)}
              onClick={() => handleCardClick(slotIdx)}
              onMouseEnter={() => { if (isCenter) anim.current.hoverCenter = true }}
              onMouseLeave={() => { anim.current.hoverCenter = false }}
              aria-label={isCenter ? `Open case study: ${proj.title}` : `Select ${proj.title}`}
              className="group absolute aspect-square w-[230px] rounded-full will-change-transform focus-visible:outline-none sm:w-[300px] md:w-[360px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                ref={el => (discRefs.current[slotIdx] = el)}
                className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-white/25 shadow-[0_30px_80px_rgba(0,0,0,0.85)] transition-shadow duration-300 group-hover:ring-pink/60"
                style={{ background: art.bg }}
              >
                {art.img && (
                  <img
                    src={art.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`absolute inset-0 h-full w-full object-cover ${art.light ? 'object-center opacity-95' : 'object-top opacity-40 mix-blend-luminosity'}`}
                  />
                )}
                {/* Fine optical disc grooves */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-full opacity-45"
                  style={{
                    background: art.light
                      ? 'repeating-radial-gradient(circle, rgba(5,5,5,0.05) 0 1px, transparent 1px 4px)'
                      : 'repeating-radial-gradient(circle, rgba(255,255,255,0.04) 0 1px, transparent 1px 4px)',
                  }}
                />
                {/* Iridescent CD specular sheen */}
                <div
                  className={`pointer-events-none absolute inset-0 rounded-full ${art.light ? 'opacity-45 mix-blend-overlay' : 'opacity-75 mix-blend-screen'}`}
                  style={{
                    background:
                      'conic-gradient(from 210deg, transparent 0 16%, rgba(255,255,255,.32) 25%, transparent 34% 62%, rgba(255,95,191,.35) 72%, rgba(167,139,250,.22) 78%, transparent 86%)',
                  }}
                />
                {/* Printed CD Title & Track Label */}
                <div className="pointer-events-none absolute inset-x-8 top-[14%] text-center">
                  <span className={`block font-display text-xs uppercase tracking-wider sm:text-sm md:text-base ${art.light ? 'text-ink' : 'text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]'}`}>
                    {proj.title}
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-x-10 bottom-[14%] text-center">
                  <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${art.light ? 'text-pink-deep font-semibold' : 'text-pink drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]'}`}>
                    {proj.metric.toLocaleString()}{proj.metricSuffix} {proj.metricLabel}
                  </span>
                </div>
                {/* Translucent polycarbonate inner CD hub & hollow spindle */}
                <div className={`pointer-events-none absolute left-1/2 top-1/2 grid h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border backdrop-blur-[1px] ${art.light ? 'border-ink/25 bg-ink/5' : 'border-white/35 bg-white/10'}`}>
                  <div className={`grid h-[68%] w-[68%] place-items-center rounded-full border ${art.light ? 'border-ink/20 bg-cream/40' : 'border-white/30 bg-black/25'}`}>
                    <div className={`h-[56%] w-[56%] rounded-full border bg-ink shadow-inner ${art.light ? 'border-ink/30' : 'border-white/35'}`} />
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Bottom editorial summary + Open Case Study CTA */}
      <div className="relative z-30 mt-4 flex flex-col items-center justify-between gap-6 border-t border-cream/10 pt-6 md:flex-row">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="text-center md:text-left"
          >
            <p className="font-serif text-lg italic text-cream/90 md:text-xl">“{p.brief}”</p>
            <p className="mt-1 font-mono text-xs text-smoke">{p.result}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            {projects.map((proj, k) => (
              <button
                key={proj.id}
                type="button"
                aria-label={`Select ${proj.title}`}
                onClick={() => jumpToProject(k)}
                className={`h-2 rounded-full transition-all ${active === k ? 'w-7 bg-pink' : 'w-2 bg-cream/25 hover:bg-cream/55'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onOpen(active)}
            className="rounded-full bg-pink px-6 py-2.5 font-ui text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            Open case study →
          </button>
        </div>
      </div>
    </div>
  )
}
