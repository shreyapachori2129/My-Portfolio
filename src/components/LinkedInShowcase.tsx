import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export type LinkedInSlide = {
  src: string
  title: string
  metric: string
  tag: string
  caption: string
  group: 'push' | 'billboard' | 'overview'
}

export default function LinkedInShowcase({ slides }: { slides: LinkedInSlide[] }) {
  const [filter, setFilter] = useState<'all' | 'push' | 'billboard' | 'overview'>('all')
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [tilt, setTilt] = useState('')

  const visible = filter === 'all' ? slides : slides.filter(s => s.group === filter)
  const cur = visible[active] || visible[0]

  useEffect(() => {
    setActive(0)
  }, [filter])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      else if (e.key === 'ArrowRight') setLightbox(v => (v === null ? null : (v + 1) % slides.length))
      else if (e.key === 'ArrowLeft') setLightbox(v => (v === null ? null : (v - 1 + slides.length) % slides.length))
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [lightbox, slides.length])

  const tabs: { key: typeof filter; label: string }[] = [
    { key: 'all', label: 'All 5 Shots' },
    { key: 'push', label: 'Push Ad · 52K' },
    { key: 'billboard', label: 'Billboard · 38.8K' },
    { key: 'overview', label: '7-Day Surge · 92.8K' },
  ]

  return (
    <div className="mt-12">
      {/* Filter / Story Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map(t => (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                filter === t.key
                  ? 'border-pink bg-pink text-ink shadow-[0_0_24px_rgba(255,95,191,.4)]'
                  : 'border-cream/15 bg-cream/[0.03] text-cream/80 hover:border-pink/50 hover:text-cream'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
          Click any frame to inspect ↗
        </span>
      </div>

      {/* Main Cinematic Stage: 3D Hero Preview + Staggered Proof Strip */}
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: 3D Tilt Spotlight Frame */}
        <div
          className="relative flex justify-center"
          onMouseMove={e => {
            const r = e.currentTarget.getBoundingClientRect()
            const rx = -((e.clientY - r.top) / r.height - 0.5) * 12
            const ry = ((e.clientX - r.left) / r.width - 0.5) * 12
            setTilt(`perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`)
          }}
          onMouseLeave={() => setTilt('')}
        >
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-pink/15 blur-[95px]" />
          <AnimatePresence mode="wait">
            <motion.button
              key={cur.src}
              type="button"
              onClick={() => setLightbox(slides.findIndex(s => s.src === cur.src))}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transform: tilt }}
              className="group relative w-full max-w-[380px] overflow-hidden rounded-[28px] border border-pink/35 bg-[#0b090e] shadow-[0_30px_90px_rgba(0,0,0,0.9)] transition-transform duration-200"
            >
              <div className="relative aspect-[9/16] max-h-[520px] w-full overflow-hidden bg-[#0e0c12]">
                <img
                  src={cur.src}
                  alt={cur.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              </div>
              <div className="border-t border-cream/10 bg-[#120e17]/95 p-5 text-left backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-pink">{cur.tag}</span>
                  <span className="rounded-full border border-pink/40 bg-pink/10 px-2.5 py-0.5 font-mono text-[10px] text-pink">
                    {cur.metric}
                  </span>
                </div>
                <p className="mt-1.5 font-ui text-base font-semibold text-cream">{cur.title}</p>
                <p className="mt-1 font-body text-xs leading-relaxed text-cream/75">{cur.caption}</p>
              </div>
            </motion.button>
          </AnimatePresence>
        </div>

        {/* Right: Staggered Interactive Card Stack */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {visible.map((s, idx) => {
            const isSel = s.src === cur.src
            return (
              <motion.button
                key={s.src}
                type="button"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 6 }}
                onClick={() => setActive(idx)}
                className={`group flex items-center gap-4 rounded-2xl border p-3 text-left transition-all ${
                  isSel
                    ? 'border-pink/60 bg-pink/10 shadow-[0_12px_40px_rgba(255,95,191,.18)]'
                    : 'border-cream/10 bg-cream/[0.02] hover:border-cream/30 hover:bg-cream/[0.05]'
                }`}
              >
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-cream/15 bg-ink">
                  <img src={s.src} alt={s.title} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-pink">{s.tag}</span>
                    <span className="font-mono text-[11px] font-semibold text-cream/90">{s.metric}</span>
                  </div>
                  <p className="mt-1 truncate font-ui text-sm font-semibold text-cream">{s.title}</p>
                  <p className="mt-0.5 line-clamp-2 font-body text-xs text-smoke">{s.caption}</p>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Cinematic Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            data-lenis-prevent
            role="dialog"
            aria-modal
            aria-label={slides[lightbox].title}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-cream/15 bg-[#0c0a0f] shadow-[0_30px_120px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between border-b border-cream/10 px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-pink">
                    {slides[lightbox].tag} · {slides[lightbox].metric}
                  </span>
                  <h3 className="font-ui text-base font-semibold text-cream">{slides[lightbox].title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="rounded-full border border-cream/20 px-3.5 py-1.5 font-ui text-xs text-cream hover:border-pink hover:text-pink"
                >
                  Close
                </button>
              </div>
              <div className="flex max-h-[72vh] items-center justify-center bg-[#060508] p-4">
                <img
                  src={slides[lightbox].src}
                  alt={slides[lightbox].title}
                  className="max-h-[66vh] w-auto rounded-xl object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 px-6 py-4">
                <p className="max-w-xl font-body text-sm text-cream/80">{slides[lightbox].caption}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLightbox((lightbox - 1 + slides.length) % slides.length)}
                    aria-label="Previous"
                    className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 font-ui text-sm hover:border-pink hover:text-pink"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightbox((lightbox + 1) % slides.length)}
                    aria-label="Next"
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
