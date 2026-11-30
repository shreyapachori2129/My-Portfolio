import { Suspense, lazy, useEffect, useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion, useInView, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import toast, { Toaster } from 'react-hot-toast'
import { EMAIL, LINKS, PHONE, WHATSAPP_URL, about, achievementPhotos, achievements, projects, roles, skills, stats, tracks } from './data/content'

const CdSlider = lazy(() => import('./components/CdSlider'))
const ReelCarousel = lazy(() => import('./components/ReelCarousel'))
const EventsExplorer = lazy(() => import('./components/EventsExplorer'))
const AchievementShowcase = lazy(() => import('./components/AchievementShowcase'))
const LinkedInShowcase = lazy(() => import('./components/LinkedInShowcase'))

const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = typeof window !== 'undefined' && matchMedia('(pointer:fine)').matches

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null), inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t0 = performance.now(); let id = 0
    const f = (n: number) => { const p = Math.min(1, (n - t0) / 1400); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) id = requestAnimationFrame(f) }
    id = requestAnimationFrame(f); return () => cancelAnimationFrame(id)
  }, [inView, to])
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>
}

function Backdrop({ ready }: { ready: boolean }) {
  const glow = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  const saveData = typeof navigator !== 'undefined' && !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData
  useEffect(() => {
    if (!fine || reduce) return
    const m = { x: innerWidth / 2, y: innerHeight / 2 }, g = { ...m }
    const mv = (e: MouseEvent) => { m.x = e.clientX; m.y = e.clientY }
    addEventListener('mousemove', mv)
    const c = cv.current!, ctx = c.getContext('2d')!
    const rs = () => { c.width = innerWidth; c.height = innerHeight }; rs(); addEventListener('resize', rs)
    const ps = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * 0.8 + 0.2, s: Math.random() * 6 }))
    let id = 0
    const f = (t: number) => {
      g.x += (m.x - g.x) * 0.06; g.y += (m.y - g.y) * 0.06
      if (glow.current) glow.current.style.transform = `translate(${g.x - 350}px,${g.y - 350}px)`
      ctx.clearRect(0, 0, c.width, c.height)
      for (const p of ps) {
        p.y -= 0.00008 * p.z; if (p.y < 0) p.y = 1
        const x = p.x * c.width + (m.x - c.width / 2) * -0.02 * p.z + Math.sin(t / 2000 + p.s) * 8
        ctx.fillStyle = `rgba(245,242,234,${0.15 + p.z * 0.3})`; ctx.fillRect(x, p.y * c.height, p.z * 2, p.z * 2)
      }
      id = requestAnimationFrame(f)
    }
    id = requestAnimationFrame(f)
    return () => { cancelAnimationFrame(id); removeEventListener('mousemove', mv); removeEventListener('resize', rs) }
  }, [])
  return (<>
    {ready && !reduce && !saveData && (
      <video
        src="bg-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 h-full w-full scale-105 object-cover opacity-65 blur-[2px]"
      />
    )}
    <div className="pointer-events-none fixed inset-0 z-0" style={{
      backgroundImage: 'radial-gradient(ellipse 80% 55% at 15% 15%,rgba(255,95,191,.13),transparent 65%),radial-gradient(ellipse 75% 60% at 85% 85%,rgba(194,24,122,.12),transparent 65%),linear-gradient(180deg,rgba(255,95,191,.05) 0%,transparent 45%,rgba(255,95,191,.07) 100%)'
    }} />
    <div className="pointer-events-none fixed right-0 top-0 z-0 h-[70vh] w-[70vw]" style={{ background: 'radial-gradient(circle at 100% 0,rgba(255,95,191,.08),transparent 60%)' }} />
    <div ref={glow} className="pointer-events-none fixed left-0 top-0 z-0 h-[700px] w-[700px] rounded-full will-change-transform" style={{ background: 'radial-gradient(circle,rgba(255,95,191,.16),transparent 65%)' }} />
    <canvas ref={cv} className="pointer-events-none fixed inset-0 z-0" aria-hidden />
    <div className="grain" /><div className="vignette" />
  </>)
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null), [play, setPlay] = useState(false), [big, setBig] = useState(false)
  useEffect(() => {
    if (!fine) return
    const r = { x: 0, y: 0 }, m = { x: 0, y: 0 }
    const mv = (e: MouseEvent) => {
      m.x = e.clientX; m.y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${m.x - 4}px,${m.y - 4}px)`
      const el = e.target as HTMLElement
      setPlay(!!el.closest('[data-play]')); setBig(!!el.closest('a,button:not([data-play])'))
    }
    addEventListener('mousemove', mv); let id = 0
    const f = () => { r.x += (m.x - r.x) * 0.15; r.y += (m.y - r.y) * 0.15; if (ring.current) ring.current.style.transform = `translate(${r.x - 20}px,${r.y - 20}px)`; id = requestAnimationFrame(f) }
    f(); return () => { removeEventListener('mousemove', mv); cancelAnimationFrame(id) }
  }, [])
  if (!fine) return null
  return (<>
    <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-pink" />
    <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[100] grid h-10 w-10 place-items-center rounded-full border border-pink font-mono text-[9px] text-cream"
      style={{ transition: 'width .2s,height .2s,background .2s', ...(big ? { background: 'rgba(245,242,234,.9)', mixBlendMode: 'difference' } : {}), ...(play ? { background: '#FF5FBF' } : {}) }}>{play ? 'PLAY' : ''}</div>
  </>)
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const mv = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
    ref.current!.style.transform = Math.hypot(dx, dy) < 80 + r.width / 2 ? `translate(${dx * 0.3}px,${dy * 0.3}px)` : ''
  }
  return <div ref={ref} onMouseMove={mv} onMouseLeave={() => (ref.current!.style.transform = '')} className="inline-block transition-transform duration-200">{children}</div>
}

const SHARDS = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.14
  const dist = 220 + (i % 4) * 75
  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    rot: ((i % 2 === 0 ? 1 : -1) * (140 + i * 27)),
    scale: 0.7 + (i % 3) * 0.35,
    poly: i % 2 === 0 ? 'polygon(50% 0%, 100% 85%, 10% 100%)' : 'polygon(15% 0%, 100% 45%, 0% 100%)',
  }
})

function Loader({ done }: { done: () => void }) {
  const [n, setN] = useState(0)
  const [shatter, setShatter] = useState(false)
  const discRef = useRef<HTMLDivElement>(null)
  const progRef = useRef(0)

  useEffect(() => {
    const i = setInterval(() => {
      setN(v => {
        if (v >= 100) {
          clearInterval(i)
          return 100
        }
        const next = Math.min(100, v + 2)
        progRef.current = next
        if (next === 100) {
          setShatter(true)
          setTimeout(done, 450)
        }
        return next
      })
    }, 22)
    return () => clearInterval(i)
  }, [done])

  useEffect(() => {
    if (reduce) return
    let id = 0, last = performance.now(), angle = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const p = progRef.current / 100
      const speed = 120 + p * p * 1800
      angle = (angle + speed * dt) % 360
      if (discRef.current) {
        const pulse = 1 + p * 0.08
        discRef.current.style.transform = `rotate(${angle}deg) scale(${pulse})`
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-ink px-6"
    >
      <div className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-pink/15 blur-[110px]" />

      {/* Bold glitching text behind the vinyl CD */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center px-6 text-center select-none">
        <p
          data-text="lets go a little offbeat"
          className="glitch-text h-display max-w-5xl text-[clamp(2.4rem,8.5vw,7rem)] font-black leading-[0.92] text-cream/80 animate-[glitchSkew_1.1s_infinite]"
        >
          lets go a little offbeat
        </p>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative grid h-44 w-44 place-items-center sm:h-52 sm:w-52">
          {/* Accelerating vinyl disc */}
          {!shatter && (
            <div
              ref={discRef}
              className="relative h-full w-full rounded-full shadow-[0_0_60px_rgba(255,95,191,.22)] will-change-transform"
              style={{
                background: 'radial-gradient(circle,#050505 0 6%,#FF5FBF 7% 9%,#B53A3A 10% 24%,#050505 25% 27%,transparent 28%),repeating-radial-gradient(circle,#0c0c0c 0 2px,#1d1d1d 2px 3px)',
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-full opacity-75 mix-blend-screen"
                style={{
                  background: 'conic-gradient(from 30deg,transparent 0 18%,rgba(255,255,255,.35) 26%,transparent 35% 68%,rgba(255,95,191,.45) 78%,transparent 88%)',
                }}
              />
            </div>
          )}

          {/* Shatter burst shards on 100% */}
          {shatter && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0.9 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute h-36 w-36 rounded-full bg-pink/45 blur-2xl"
              />
              {SHARDS.map((s, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, rotate: 0, scale: 0.6, opacity: 1 }}
                  animate={{ x: s.x, y: s.y, rotate: s.rot, scale: s.scale, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-8 w-8 border border-pink/70 bg-gradient-to-br from-cream/90 via-pink/70 to-[#111]"
                  style={{ clipPath: s.poly }}
                />
              ))}
            </div>
          )}
        </div>

        <p className="mt-6 font-mono text-sm tracking-widest text-pink">{n}%</p>
      </div>
    </motion.div>
  )
}

const Title = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.h2 initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 0.9 }}
    className={`h-display text-[clamp(2.5rem,7vw,6rem)] ${className}`}>{children}</motion.h2>)

function Nav({ active, onNavigate }: { active: string; onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const items = ['home', 'about', 'works', 'connect']
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setOpen(false)
    onNavigate(id)
  }
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[95] flex justify-end px-6 py-5 md:px-12">
      <nav className="pointer-events-auto hidden gap-8 rounded-full border border-cream/10 bg-ink/75 px-6 py-2.5 font-ui text-sm font-medium backdrop-blur-md md:flex" aria-label="Main">
        {items.map(i => <a key={i} href={`#${i}`} onClick={e => go(e, i)} className={`group relative capitalize ${active === i ? 'text-pink' : 'text-cream'}`}>{i}
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-pink transition-transform duration-300 group-hover:scale-x-100" /></a>)}
      </nav>
      <button type="button" className="pointer-events-auto rounded-full border border-cream/10 bg-ink/75 px-4 py-2 font-ui text-sm text-cream backdrop-blur-md md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">Menu</button>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-auto fixed inset-0 z-[95] flex flex-col items-start justify-center gap-4 bg-ink px-8">
          <button type="button" onClick={() => setOpen(false)} className="absolute right-6 top-5 font-ui text-sm text-pink">Close</button>
          {items.map((i, k) => <motion.a key={i} href={`#${i}`} onClick={e => go(e, i)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 * k }}
            className="font-serif text-6xl italic capitalize">{i}</motion.a>)}
        </motion.div>)}</AnimatePresence>
    </header>)
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789*✦#@%&'

function ScrambleWord({ word, delay = 0 }: { word: string; delay?: number }) {
  const [chars, setChars] = useState<string[]>(() =>
    reduce ? word.split('') : word.split('').map((_, i) => SCRAMBLE_CHARS[(i * 7) % SCRAMBLE_CHARS.length])
  )
  const [locked, setLocked] = useState(() => (reduce ? word.length : 0))

  useEffect(() => {
    if (reduce) {
      setChars(word.split(''))
      setLocked(word.length)
      return
    }
    const start = performance.now() + delay * 1000
    const stepMs = 110
    const id = setInterval(() => {
      const elapsed = performance.now() - start
      if (elapsed < 0) {
        setChars(word.split('').map(() => SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]))
        return
      }
      const nextLocked = Math.min(word.length, Math.floor(elapsed / stepMs))
      setLocked(nextLocked)
      setChars(
        word.split('').map((target, i) =>
          i < nextLocked ? target : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        )
      )
      if (nextLocked >= word.length) clearInterval(id)
    }, 45)
    return () => clearInterval(id)
  }, [word, delay])

  return (
    <span className="block whitespace-nowrap">
      {chars.map((c, i) => (
        <motion.span
          key={i}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.035, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          className={`inline-block transition-[transform,color,text-shadow] duration-200 hover:-translate-y-2 hover:text-pink hover:[text-shadow:0_0_30px_#FF5FBF] ${i < locked ? '' : 'text-pink/80'}`}
        >
          {c}
        </motion.span>
      ))}
    </span>
  )
}

function Hero() {
  const [ri, setRi] = useState(0), [fast, setFast] = useState(false), [tilt, setTilt] = useState('')
  const [scratch, setScratch] = useState(false)
  const disc = useRef<HTMLDivElement>(null)
  const spin = useRef({ a: 0, v: 0, hover: false })
  const { scrollY } = useScroll()
  useEffect(() => { const i = setInterval(() => setRi(v => (v + 1) % roles.length), 2600); return () => clearInterval(i) }, [])
  useEffect(() => {
    if (reduce) return
    let id = 0, last = performance.now()
    const f = (n: number) => {
      const dt = Math.min(0.05, (n - last) / 1000); last = n
      const s = spin.current
      if (s.hover) {
        s.v += (30 - s.v) * Math.min(1, dt * 6)
        s.a += s.v * dt
        if (disc.current) disc.current.style.transform = `rotate(${s.a}deg)`
      } else if (s.a !== 0 || s.v !== 0) {
        s.v = 0
        const target = Math.round(s.a / 360) * 360
        const diff = target - s.a
        if (Math.abs(diff) < 0.2) {
          s.a = 0
          if (disc.current) disc.current.style.transform = ''
        } else {
          s.a += diff * Math.min(1, dt * 7)
          if (disc.current) disc.current.style.transform = `rotate(${s.a}deg)`
        }
      }
      id = requestAnimationFrame(f)
    }
    id = requestAnimationFrame(f)
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <section id="home" className="relative grid min-h-[100dvh] items-center gap-8 overflow-x-clip px-6 pb-24 pt-24 md:grid-cols-[1.18fr_0.82fr] md:px-16 md:pt-28">
      <div className="z-10 min-w-0">
        <motion.p initial={{ opacity: 0, skewX: -8 }} animate={{ opacity: 1, skewX: 0 }} transition={{ delay: 0.1 }} className="font-serif text-6xl italic sm:text-7xl">Hi!,</motion.p>
        <p className="mt-6 font-serif text-2xl sm:mt-10 sm:text-3xl">I am</p>
        <h1 className="h-display text-[clamp(2.15rem,11.2vw,5.75rem)] md:text-[clamp(3.2rem,7.6vw,8.2rem)]">
          <ScrambleWord word="SHREYA" delay={0.15} />
          <ScrambleWord word="PACHORI" delay={0.35} />
        </h1>
        <p className="mt-3 font-ui text-[clamp(1.15rem,2.6vw,2.2rem)] font-semibold text-pink">a{' '}
          <AnimatePresence mode="wait"><motion.span key={ri} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="inline-block">{roles[ri]}</motion.span></AnimatePresence></p>
      </div>
      <div className="flex flex-col items-center">
        <div className="relative mx-auto aspect-square w-full max-w-[270px] sm:max-w-[380px] md:max-w-[560px]" onMouseEnter={() => { setFast(true); spin.current.hover = true }} onMouseLeave={() => { setFast(false); spin.current.hover = false; setTilt('') }}
          onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setTilt(`perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 16}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 16}deg)`) }}>
          <div className={`absolute inset-0 rounded-full bg-pink blur-[80px] transition-opacity ${fast ? 'opacity-30' : 'opacity-15'}`} />
          <motion.div style={{ transform: tilt }} className="absolute inset-0 transition-transform duration-200">
            <button onClick={() => { setScratch(true); setTimeout(() => setScratch(false), 600) }} aria-label="Scratch the record" className="absolute inset-0 rounded-full">
              <div ref={disc} className="h-full w-full rounded-full will-change-transform">
                <div className={`h-full w-full rounded-full ${scratch ? 'animate-[spin_.15s_linear_2_reverse]' : ''}`}>
                  <div className="h-full w-full overflow-hidden rounded-full border-[10px] border-cream/90 bg-[#111] shadow-[0_0_0_2px_#000]">
                    <img src="photo.webp" alt="Portrait of Shreya Pachori" decoding="async" fetchPriority="high" className="h-full w-full object-cover" onError={e => (e.currentTarget.style.opacity = '0')} />
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
          <svg viewBox="0 0 200 200" className="pointer-events-none absolute -inset-6 animate-spin60 font-mono text-[9px]" aria-hidden>
            <defs><path id="c" d="M100,100 m-94,0 a94,94 0 1,1 188,0 a94,94 0 1,1 -188,0" /></defs>
            <text fill="#FF5FBF"><textPath href="#c">PRESS PLAY • PORTFOLIO • PRESS PLAY • PORTFOLIO • PRESS PLAY • PORTFOLIO •</textPath></text>
          </svg>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-pink">
        <svg width="56" height="28" viewBox="0 0 56 28" fill="none" stroke="currentColor" strokeWidth="4"><path d="M3 3l25 21L53 3" /></svg></a>
    </section>)
}

function About() {
  const card = 'group relative overflow-hidden transition-transform duration-300 hover:-translate-y-1'
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 text-ink md:px-12 md:py-28">
      {/* Editorial Moodboard Header */}
      <div className="relative mb-10 flex flex-col items-center text-center md:mb-12">
        <div className="mb-6 self-start text-left font-ui text-[10px] uppercase tracking-[0.22em] text-ink/65 md:absolute md:left-0 md:top-0 md:mb-0">
          <p>Portfolio</p>
          <p className="font-medium text-ink">Creative Strategist</p>
        </div>
        <h2 className="h-display text-4xl text-ink md:text-6xl">
          About Me
        </h2>
        <p className="mt-2 font-body text-xs font-light uppercase tracking-[0.22em] text-ink/60 md:text-sm">
          a little about how i build things
        </p>
      </div>

      {/* Consistent 2-Row Editorial Grid + 4-Column Stat Strip */}
      <div className="space-y-4">
        {/* Row 1: Who I Am + Education */}
        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            className={`${card} flex flex-col justify-between rounded-2xl bg-ink p-7 text-cream`}
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-pink/20 blur-3xl" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink">01 · Who I Am</span>
            <h3 className="mt-4 font-serif text-2xl italic leading-snug text-cream md:text-3xl">
              I turn emotion into content people save, share, and remember.
            </h3>
            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-cream/85 md:text-base">
              I&apos;m a brand marketer and content strategist with 2+ years of experience. From the first hook to the final performance review, I own the entire creative loop—ideation, scripting, publishing, and partnerships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.06 }}
            className={`${card} flex flex-col justify-between rounded-2xl border border-ink/10 bg-[#EAE4D7] p-7 text-ink`}
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-deep">02 · Education</span>
              <h3 className="mt-4 font-serif text-2xl italic leading-snug text-ink">
                Jabalpur Engineering College
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink/80">
                B.Tech in AI, Automation, Robotics & Mechatronics
              </p>
            </div>
            <div className="mt-6 border-t border-ink/10 pt-4">
              <p className="font-ui text-sm font-semibold text-ink">Department Rank 2</p>
              <p className="mt-0.5 font-body text-xs text-ink/70">Advisory Lead · JEC Initiatives</p>
            </div>
          </motion.div>
        </div>

        {/* Row 2: How I Build + Storytelling & Leadership */}
        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.08 }}
            className={`${card} flex flex-col justify-between rounded-2xl border border-ink/10 bg-[#EAE4D7] p-7 text-ink`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-deep">03 · How I Build</span>
            <div>
              <h3 className="mt-4 font-serif text-2xl italic leading-snug text-ink">
                Hooks backed by data.
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink/80">
                I write hooks that stop the scroll, and back every creative call with reach, retention, and engagement metrics.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.12 }}
            className={`${card} flex flex-col justify-between rounded-2xl bg-ink p-7 text-cream`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink">04 · Storytelling & Leadership</span>
            <p className="mt-4 font-body text-sm leading-relaxed text-cream/85 md:text-base">
              I grew a Hindi/Urdu storytelling & poetry page from <b className="font-normal text-pink">0 to 2,000 followers in 2 months</b> with <b className="font-normal text-pink">1.5M+ avg monthly views</b>. Beyond content, I&apos;ve led a team of <b className="font-normal text-pink">10 interns</b> at a DRDO psychology lab, managed brand sponsorships, and helped run campus events for <b className="font-normal text-pink">450+ participants</b>.
            </p>
          </motion.div>
        </div>

        {/* Row 3: 4 Uniform Stat Cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, idx) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.05 }}
              className={`${card} rounded-2xl border border-ink/10 bg-[#EAE4D7] p-6 text-ink`}
            >
              <div className="font-display text-3xl text-ink md:text-4xl">
                <CountUp to={s.n} suffix={s.s} />
              </div>
              <p className="mt-2 font-ui text-xs text-ink/70">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Editorial Moodboard Footer */}
      <div className="mt-10 flex flex-col items-center text-center md:mt-12">
        <p className="font-serif text-2xl uppercase tracking-[0.24em] text-ink md:text-3xl">
          Shreya Pachori
        </p>
        <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.26em] text-ink/60">
          Creative Strategist · Brand Marketer
        </p>
        <div className="mt-5 flex items-end gap-3 font-ui text-xs text-ink/75">
          <div className="flex h-5 items-end gap-1" aria-hidden>
            {[0, 1, 2, 3].map(i => <i key={i} className="w-1 animate-[eq_1s_ease-in-out_infinite] bg-pink-deep" style={{ animationDelay: `${i * 0.15}s`, height: '40%' }} />)}
          </div>
          Currently: writing hooks
        </div>
      </div>
    </section>)
}

function FadeGallery({ items }: { items: { src: string; alt: string; caption: string }[] }) {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (reduce || paused || items.length < 2) return
    const t = setInterval(() => setIdx(v => (v + 1) % items.length), 4000)
    return () => clearInterval(t)
  }, [paused, items.length])
  const cur = items[idx]
  return (
    <div className="mx-auto max-w-[420px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] border border-cream/15 bg-[#0b0b0b] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="pointer-events-none absolute -inset-8 bg-pink/15 blur-[80px]" />
        <AnimatePresence mode="wait">
          <motion.img
            key={cur.src}
            src={cur.src}
            alt={cur.alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-top"
            style={{ maskImage: 'radial-gradient(ellipse 95% 95% at 50% 48%, #000 68%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 95% 95% at 50% 48%, #000 68%, transparent 100%)' }}
          />
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
          <span className="font-mono text-xs tracking-wide text-cream/90">{cur.caption}</span>
          <span className="font-mono text-[10px] text-pink">0{idx + 1} / 0{items.length}</span>
        </div>
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex justify-center gap-3">
          {items.map((it, k) => (
            <button key={it.src} type="button" onClick={() => setIdx(k)} aria-label={it.caption}
              className={`h-14 w-11 overflow-hidden rounded-lg border transition-all ${idx === k ? 'scale-105 border-pink shadow-[0_0_20px_rgba(255,95,191,.35)]' : 'border-cream/15 opacity-55 hover:opacity-90'}`}>
              <img src={it.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Panel({ i, setI }: { i: number; setI: (n: number | null) => void }) {
  const p = projects[i]
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setI(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [setI])
  const hasVisual = !!(p.reels || p.gallery)
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} data-lenis-prevent role="dialog" aria-modal aria-label={p.title}
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-ink p-6 md:p-16"
      style={{ backgroundImage: 'radial-gradient(ellipse 70% 50% at 90% 10%,rgba(255,95,191,.10),transparent 60%),radial-gradient(ellipse 70% 50% at 10% 90%,rgba(194,24,122,.08),transparent 60%)' }}>
      <button onClick={() => setI(null)} className="font-ui text-sm text-pink">Close</button>
      {p.id === 'events' ? (
        <div>
          <Suspense fallback={null}><EventsExplorer /></Suspense>
          <button onClick={() => setI((i + 1) % projects.length)} className="mt-8 rounded-full bg-pink px-6 py-3 font-ui font-semibold text-ink">Next track →</button>
        </div>
      ) : hasVisual ? (
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
          <div className="min-w-0">
            <h2 className="h-display text-[clamp(2.4rem,5vw,4.75rem)]">{p.title}</h2>
            <p className="mt-4 max-w-xl font-serif text-2xl italic text-smoke">{p.brief}</p>
            <div className="mt-10 font-display text-[clamp(3.5rem,9vw,7.5rem)] leading-none text-pink"><CountUp to={p.metric} suffix={p.metricSuffix} /></div>
            <p className="font-ui text-smoke">{p.metricLabel}</p>
            {p.story && (
              <div className="mt-8 max-w-xl space-y-3 text-sm leading-relaxed text-cream/85 md:text-base">
                {p.story.map((line, k) => <p key={k}>{line}</p>)}
              </div>
            )}
            <dl className="mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">{([['Role', p.role], ['Tools', p.tools], ['Result', p.result]] as const).map(([a, b]) => <div key={a}><dt className="font-ui text-pink">{a}</dt><dd className="mt-2 text-sm leading-relaxed">{b}</dd></div>)}</dl>
            <button onClick={() => setI((i + 1) % projects.length)} className="mt-10 rounded-full bg-pink px-6 py-3 font-ui font-semibold text-ink">Next track →</button>
          </div>
          <div className="min-w-0">
            {p.reels ? <Suspense fallback={null}><ReelCarousel reels={p.reels} /></Suspense> : p.gallery ? <FadeGallery items={p.gallery} /> : null}
          </div>
        </div>
      ) : (
        <>
          <h2 className="h-display mt-8 text-[clamp(2.5rem,7vw,6rem)]">{p.title}</h2>
          <p className="mt-4 max-w-xl font-serif text-2xl italic text-smoke">{p.brief}</p>
          <div className="mt-12 font-display text-[clamp(4rem,14vw,12rem)] leading-none text-pink"><CountUp to={p.metric} suffix={p.metricSuffix} /></div>
          <p className="font-ui text-smoke">{p.metricLabel}</p>
          <dl className="mt-12 grid gap-8 md:grid-cols-3">{([['Role', p.role], ['Tools', p.tools], ['Result', p.result]] as const).map(([a, b]) => <div key={a}><dt className="font-ui text-pink">{a}</dt><dd className="mt-2">{b}</dd></div>)}</dl>
          {p.linkedinSlides ? (
            <Suspense fallback={null}><LinkedInShowcase slides={p.linkedinSlides} /></Suspense>
          ) : (
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[0, 1, 2, 3].map(k => (
                <div key={k} className="grid aspect-[9/16] place-items-center rounded-xl border border-dashed border-cream/20 text-xs text-smoke">Reel thumbnail {k + 1}</div>
              ))}
            </div>
          )}
          <button onClick={() => setI((i + 1) % projects.length)} className="mt-12 rounded-full bg-pink px-6 py-3 font-ui font-semibold text-ink">Next track →</button>
        </>
      )}
    </motion.div>)
}

function Works({ open, setOpen }: { open: number | null; setOpen: (n: number | null) => void }) {
  return (
    <section id="works" className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-32">
      <Title className="text-center">Works<span className="animate-pulse text-pink"> :</span></Title>
      <Suspense fallback={null}><CdSlider projects={projects} paused={open !== null} onOpen={setOpen} /></Suspense>
      <AnimatePresence>{open !== null && <Panel i={open} setI={setOpen} />}</AnimatePresence>
    </section>)
}

function Tracklist() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 md:px-6 md:py-32">
      <Title>Tracklist</Title>
      <div ref={ref} className="relative mt-12 pl-8">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-cream/10"><motion.div style={{ scaleY: h }} className="h-full origin-top bg-pink" /></div>
        {tracks.map(t => <motion.div key={t.n} tabIndex={0} whileHover={{ x: 16 }} className="group border-b border-cream/10 py-6 outline-none transition-colors hover:text-pink focus-visible:text-pink">
          <div className="flex flex-wrap items-baseline gap-x-6"><span className="font-mono text-sm">{t.n}</span><span className="font-ui text-xl font-semibold">{t.t}</span><span className="text-smoke">{t.r}</span><span className="ml-auto font-mono text-xs">{t.d}</span></div>
          <p className="max-h-0 overflow-hidden text-cream/80 transition-all duration-300 group-hover:mt-3 group-hover:max-h-24 group-focus-visible:mt-3 group-focus-visible:max-h-24">{t.more}</p></motion.div>)}
      </div>
    </section>)
}

function Skills() {
  return (
    <section className="overflow-hidden py-14 md:py-24" aria-label="Skills">
      {skills.map((row, r) => <div key={r} className="group my-4 flex w-max animate-marquee hover:[animation-play-state:paused]" style={{ animationDirection: r ? 'reverse' : 'normal' }}>
        {[...row, ...row, ...row, ...row].map((s, i) => <span key={i} className="mx-2 whitespace-nowrap rounded-full border border-cream/20 px-6 py-3 font-ui transition-all hover:border-pink hover:text-pink hover:shadow-[0_0_24px_rgba(255,95,191,.5)]">{s}</span>)}</div>)}
    </section>)
}

function Achievements() {
  return (
    <section className="py-16 md:py-24"><div className="mx-auto max-w-6xl px-5 md:px-6"><Title>Achievements</Title></div>
      <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-16" data-lenis-prevent-wheel>
        {achievements.map(a => <motion.div key={a} whileHover={{ rotateY: 8, rotateX: -4, y: -6, boxShadow: '0 20px 50px rgba(255,95,191,.25)' }} style={{ transformPerspective: 800 }}
          className="min-h-[200px] w-72 shrink-0 snap-center rounded-2xl border border-cream/10 p-6 font-ui text-xl">{a}</motion.div>)}</div>
      <Suspense fallback={null}><AchievementShowcase photos={achievementPhotos} /></Suspense></section>)
}

function Connect() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL) } catch { }
    toast(`Copied ${EMAIL} ✦`, { style: { background: '#050505', color: '#F5F2EA', border: '1px solid #FF5FBF' } })
  }
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const body = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio inquiry from ${name.trim() || 'Visitor'}`)}&body=${encodeURIComponent(body)}`
    toast('Opening your email client ✦', { style: { background: '#050505', color: '#F5F2EA', border: '1px solid #FF5FBF' } })
  }
  const btn = 'rounded-full border border-pink px-6 py-3 font-ui font-semibold transition-colors hover:bg-pink hover:text-ink'
  const fieldWrap = 'group rounded-2xl border border-cream/15 bg-cream/[0.03] px-5 py-3.5 transition-all focus-within:border-pink/70 focus-within:bg-cream/[0.05] focus-within:shadow-[0_0_24px_rgba(255,95,191,.16)]'
  const inputCls = 'mt-1.5 w-full bg-transparent font-body text-sm text-cream placeholder:text-smoke/50 outline-none md:text-base'
  const labelCls = 'block font-mono text-[10px] uppercase tracking-[0.22em] text-smoke transition-colors group-focus-within:text-pink'

  return (
    <section id="connect" className="mx-auto max-w-5xl px-5 py-16 md:px-6 md:py-32">
      <h2 className="font-serif text-[clamp(2.5rem,7vw,6rem)] italic leading-[0.95]">Let's make something people can't scroll past.</h2>
      <div className="mt-12 flex flex-wrap gap-4">
        <Magnetic><a href={`mailto:${EMAIL}`} onClick={copy} className={`${btn} inline-block`}>{EMAIL}</a></Magnetic>
        <Magnetic><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`${btn} inline-block`}>WhatsApp · {PHONE}</a></Magnetic>
        <Magnetic><a href={LINKS.instagram} target="_blank" rel="noreferrer" className={`${btn} inline-block`}>Instagram @mainkavinhi</a></Magnetic>
        <Magnetic><a href={LINKS.linkedin} target="_blank" rel="noreferrer" className={`${btn} inline-block`}>LinkedIn</a></Magnetic>
      </div>
      <form onSubmit={onSubmit} className="mt-14 grid max-w-2xl gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className={fieldWrap}>
            <label htmlFor="contact-name" className={labelCls}>Your Name</label>
            <input id="contact-name" name="name" type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className={inputCls} />
          </div>
          <div className={fieldWrap}>
            <label htmlFor="contact-email" className={labelCls}>Your Email</label>
            <input id="contact-email" name="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@domain.com" className={inputCls} />
          </div>
        </div>
        <div className={fieldWrap}>
          <label htmlFor="contact-msg" className={labelCls}>Message</label>
          <textarea id="contact-msg" name="message" required rows={3} value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell me about your brand, campaign, or idea..." className={`${inputCls} resize-none`} />
        </div>
        <div className="pt-2">
          <Magnetic>
            <button type="submit" className="rounded-full bg-pink px-8 py-3.5 font-ui font-semibold text-ink shadow-[0_0_28px_rgba(255,95,191,.35)] transition-transform hover:scale-[1.03]">
              Send message →
            </button>
          </Magnetic>
        </div>
      </form>
    </section>)
}

function ForHimButton() {
  const [himOpen, setHimOpen] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const depthRef = useRef(0)
  const closingAllRef = useRef(false)
  const resettingRef = useRef(false)

  const closeHim = useCallback(() => {
    if (window.history.state?.modal === 'him') {
      closingAllRef.current = true
      window.history.go(-(depthRef.current + 1))
    } else {
      setHimOpen(false)
    }
  }, [])

  useEffect(() => {
    if (!himOpen) return
    depthRef.current = 0
    closingAllRef.current = false
    resettingRef.current = false
    if (window.history.state?.modal !== 'him') {
      window.history.pushState({ modal: 'him', depth: 0 }, '')
    }
    const onPop = () => {
      if (resettingRef.current) {
        resettingRef.current = false
        depthRef.current = 0
        return
      }
      if (!closingAllRef.current && window.history.state?.modal === 'him') {
        depthRef.current = window.history.state.depth ?? Math.max(0, depthRef.current - 1)
        iframeRef.current?.contentWindow?.postMessage({ type: 'him:back' }, '*')
        return
      }
      closingAllRef.current = false
      depthRef.current = 0
      setHimOpen(false)
    }
    const onMsg = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return
      const type = e.data?.type
      if (type === 'him:push') {
        depthRef.current += 1
        window.history.pushState({ modal: 'him', depth: depthRef.current }, '')
      } else if (type === 'him:back-request') {
        window.history.back()
      } else if (type === 'him:reset' && depthRef.current > 0) {
        resettingRef.current = true
        window.history.go(-depthRef.current)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeHim()
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('message', onMsg)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('message', onMsg)
      window.removeEventListener('keydown', onKey)
    }
  }, [himOpen, closeHim])

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[90] md:bottom-8 md:right-8">
        <Magnetic>
          <button
            type="button"
            onClick={() => setHimOpen(true)}
            aria-label="for HIM"
            className="group relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-red-500/90 bg-[#d9430d] shadow-[0_0_24px_rgba(239,68,68,0.75),0_0_48px_rgba(220,38,38,0.45)] transition-all duration-300 hover:scale-105 hover:border-red-400 hover:shadow-[0_0_40px_rgba(239,68,68,0.95),0_0_80px_rgba(220,38,38,0.7)] md:h-24 md:w-24"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-2.5 -z-10 animate-pulse rounded-full bg-red-600/45 blur-xl transition-opacity duration-300 group-hover:bg-red-500/65"
            />
            <span className="h-full w-full overflow-hidden rounded-full">
              <img
                src="him-logo.jpg"
                alt="for HIM logo"
                className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-red-300/60 bg-red-600 px-2.5 py-0.5 font-ui text-[10px] font-bold tracking-wider text-white shadow-[0_0_14px_rgba(239,68,68,0.95)] md:text-[11px]">
              for HIM
            </span>
          </button>
        </Magnetic>
      </div>

      <AnimatePresence>
        {himOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            role="dialog"
            aria-modal
            aria-label="for HIM"
            className="fixed inset-0 z-[120] flex h-[100dvh] w-full flex-col bg-[#0b090e]"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-cream/10 bg-[#0b090e] px-5 py-3 md:px-8">
              <div className="flex items-center gap-3">
                <img src="him-logo.jpg" alt="" className="h-7 w-7 rounded-full border border-red-500/70 object-cover" />
                <span className="font-display text-lg tracking-[0.18em] text-red-400">for HIM</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="him-three-trains-v3.html"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-cream/20 px-4 py-1.5 font-ui text-xs text-cream transition-colors hover:border-red-400 hover:text-red-400"
                >
                  Open in new tab ↗
                </a>
                <button
                  type="button"
                  onClick={closeHim}
                  aria-label="Back to portfolio"
                  className="rounded-full border border-cream/20 px-4 py-1.5 font-ui text-xs text-cream transition-colors hover:border-red-400 hover:text-red-400"
                >
                  ← Back
                </button>
              </div>
            </div>
            <iframe ref={iframeRef} src="him-three-trains-v3.html" title="for HIM" className="h-full w-full flex-1 border-0 bg-ink" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function App() {
  const [ready, setReady] = useState(false), [active, setActive] = useState('home')
  const [openProject, setOpenProject] = useState<number | null>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const pendingNav = useRef<string | null>(null)
  const done = useCallback(() => setReady(true), [])
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    if (reduce || !ready || !fine) return
    const l = new Lenis({ anchors: true, allowNestedScroll: true }); lenisRef.current = l; let id = 0
    const f = (t: number) => { l.raf(t); id = requestAnimationFrame(f) }; id = requestAnimationFrame(f)
    return () => { cancelAnimationFrame(id); l.destroy(); lenisRef.current = null }
  }, [ready])
  // Sync project panel with browser Back button
  useEffect(() => {
    if (openProject === null) return
    if (window.history.state?.modal !== 'project') {
      window.history.pushState({ modal: 'project' }, '')
    }
    const onPop = () => setOpenProject(null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [openProject])
  // After panel closes (openProject becomes null), execute any pending navigation
  useEffect(() => {
    if (openProject !== null) return
    const id = pendingNav.current
    if (!id) return
    pendingNav.current = null
    // Give React two frames to unmount the Panel DOM, then scroll
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        setTimeout(() => {
          if (id === 'home') {
            if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: false })
            else window.scrollTo({ top: 0, behavior: 'smooth' })
            return
          }
          const el = document.getElementById(id)
          if (!el) return
          if (lenisRef.current) lenisRef.current.scrollTo(el, { immediate: false })
          else el.scrollIntoView({ behavior: 'smooth' })
        }, 60)
      })
      return raf2
    })
    return () => cancelAnimationFrame(raf1)
  }, [openProject])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { threshold: 0.15, rootMargin: '-20% 0px -45% 0px' });
    ;['home', 'about', 'works', 'connect'].forEach(i => { const el = document.getElementById(i); el && io.observe(el) }); return () => io.disconnect()
  }, [ready])
  const handleSetOpenProject = useCallback((n: number | null) => {
    if (n === null && window.history.state?.modal === 'project') {
      window.history.back()
      return
    }
    setOpenProject(n)
  }, [])
  const navigateTo = useCallback((id: string) => {
    // Store the target so the useEffect below can scroll after panel unmounts
    pendingNav.current = id
    handleSetOpenProject(null)
  }, [handleSetOpenProject])
  return (<>
    <Backdrop ready={ready} /><Cursor /><Toaster position="bottom-center" />
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-pink" />
    <AnimatePresence>{!ready && <Loader done={done} />}</AnimatePresence>
    {ready && <><Nav active={active} onNavigate={navigateTo} /><ForHimButton /><main className="relative z-10">
      <div className="bg-ink/95" style={{ backgroundImage: 'radial-gradient(ellipse 80% 55% at 15% 15%,rgba(255,95,191,.10),transparent 65%)' }}>
        <Hero />
      </div>
      {[0, 1].map(g => (
        <div key={g}>
          <div className="pointer-events-none relative h-16 md:h-[36vh]" aria-hidden>
            <div className={`absolute inset-x-0 top-0 h-16 bg-gradient-to-b md:h-28 ${g === 0 ? 'from-ink' : 'from-cream'} to-transparent`} />
            <div className={`absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t md:h-28 ${g === 0 ? 'from-cream' : 'from-ink'} to-transparent`} />
          </div>
          {g === 0 ? (
            <div className="bg-cream">
              <About />
            </div>
          ) : (
            <div className="bg-ink/95" style={{ backgroundImage: 'radial-gradient(ellipse 75% 60% at 85% 85%,rgba(194,24,122,.10),transparent 65%)' }}>
              <Works open={openProject} setOpen={handleSetOpenProject} /><Tracklist /><Skills /><Achievements /><Connect />
            </div>
          )}
        </div>
      ))}
    </main>
      <footer className="relative z-10 flex items-center justify-between bg-ink/95 px-6 py-10 font-ui text-sm text-smoke md:px-16">
        <span className="flex items-center gap-3"><i className="h-6 w-6 animate-[spin_3s_linear_infinite] rounded-full" style={{ background: 'radial-gradient(#B53A3A 0 30%,#111 31%)' }} />© 2026 Shreya Pachori</span>
        <a href="#home" onClick={e => { e.preventDefault(); navigateTo('home') }} className="hover:text-pink">Back to top ↑</a></footer></>}
  </>)
}
