import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../data/content'

export default function Vinyl({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const disc = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const arm = useRef<SVGSVGElement>(null)
  const s = useRef({ a: 0, v: 0, t: 0, x: 0 })

  useEffect(() => {
    let id = 0, last = performance.now()
    const f = (n: number) => {
      const dt = Math.min(0.05, (n - last) / 1000); last = n
      const S = s.current, k = Math.min(1, dt * 5) // ~600ms ease up/down
      S.v += (S.t - S.v) * k
      S.x += ((S.t ? 20 : 0) - S.x) * k
      S.a = (S.a + S.v * dt) % 360
      if (disc.current) disc.current.style.transform = `translateX(${S.x}px) rotate(${S.a + S.x * 0.9}deg)`
      id = requestAnimationFrame(f)
    }
    id = requestAnimationFrame(f)
    return () => cancelAnimationFrame(id)
  }, [])

  const on = () => { s.current.t = 360; if (arm.current) arm.current.style.transform = 'rotate(0deg)' }
  const off = () => {
    s.current.t = 0
    if (arm.current) arm.current.style.transform = 'rotate(-35deg)'
    if (card.current) card.current.style.transform = ''
  }
  const move = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    if (card.current) card.current.style.transform = `perspective(700px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`
  }

  return (
    <motion.button layoutId={p.id} data-play onClick={onOpen}
      onMouseEnter={on} onMouseLeave={off} onMouseMove={move} onFocus={on} onBlur={off} onTouchStart={on}
      aria-label={`Open case study: ${p.title}`} className="group relative mx-auto block w-full max-w-[320px] text-center">
      <div className="absolute inset-0 rounded-full bg-pink opacity-0 blur-[90px] transition-opacity duration-500 group-hover:opacity-25 group-focus-visible:opacity-25" />
      <div ref={card} className="relative aspect-square transition-transform duration-200" style={{ transformStyle: 'preserve-3d' }}>
        <div ref={disc} className="absolute inset-0 rounded-full will-change-transform"
          style={{ background: 'repeating-radial-gradient(circle,#0b0b0b 0 2px,#1d1d1d 2px 3px)', boxShadow: '0 20px 60px #000' }}>
          <div className="absolute inset-0 rounded-full mix-blend-screen opacity-60"
            style={{ background: 'conic-gradient(from 20deg,transparent 0 20%,rgba(255,255,255,.35) 28%,transparent 36% 70%,rgba(255,95,191,.3) 78%,transparent 86%)' }} />
          <div className="absolute left-1/2 top-1/2 grid h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-vinyl-red ring-2 ring-cream/80">
            <span className="px-2 font-mono text-[7px] leading-tight text-cream">{p.title}</span>
            <i className="absolute h-1.5 w-1.5 rounded-full bg-ink" />
          </div>
        </div>
        <svg ref={arm} viewBox="0 0 100 100" className="pointer-events-none absolute -right-6 -top-4 h-[60%] w-[60%] origin-[88%_12%] transition-transform duration-700"
          style={{ transform: 'rotate(-35deg)' }}>
          <circle cx="88" cy="12" r="7" fill="#F5F2EA" /><path d="M88 12 L40 70 L34 78" stroke="#F5F2EA" strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="28" y="76" width="10" height="6" fill="#FF5FBF" />
        </svg>
      </div>
      <h3 className="mt-8 font-ui text-lg font-semibold">{p.title}</h3>
      <p className="font-body text-sm text-smoke">{p.brief}</p>
    </motion.button>
  )
}
