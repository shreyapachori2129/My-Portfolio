import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { achievementPhotos } from '../data/content'

const AchievementShowcase = lazy(() => import('./AchievementShowcase'))

type TabKey = 'tedxjec' | 'codekumbh' | 'jigyasa' | 'certificates'

const TABS: {
  key: TabKey
  label: string
  tag: string
  title: string
  metric: string
  metricLabel: string
  summary: string
  points: string[]
  icon: string
}[] = [
  {
    key: 'tedxjec',
    label: 'TEDxJEC',
    tag: 'Core Team',
    title: 'TEDxJabalpur (TEDxJEC)',
    metric: 'Core',
    metricLabel: 'organizing & creative team',
    summary:
      'Part of the TEDxJabalpur core team — shaping narrative-driven event communication, audience engagement, and visual campaign storytelling.',
    points: [
      'TEDxJabalpur core organizing team',
      'Crafted event storytelling, promotional copy & visual direction',
      'Coordinated campaign timelines across speakers and student teams',
    ],
    icon: 'M12 3v18M5 8l14 8M19 8L5 16',
  },
  {
    key: 'codekumbh',
    label: 'CodeKumbh',
    tag: 'Hackathons',
    title: 'Code Kumbh Hackathons',
    metric: '45+',
    metricLabel: 'participating teams · ~450 participants',
    summary:
      'Drove campaigns, sponsorship outreach, posters, and reels for Code Kumbh hackathons, scaling participation to 45+ teams and ~450 builders.',
    points: [
      '45+ competing hackathon teams & ~450 total participants',
      'Led sponsorship drives, social reels, and visual collateral in Canva',
      'Built pre-event hype and live community engagement',
    ],
    icon: 'M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12',
  },
  {
    key: 'jigyasa',
    label: 'Jigyasa',
    tag: 'National-Level Recognition',
    title: 'Jigyasa National-Level',
    metric: '2×',
    metricLabel: 'District Top 3',
    summary:
      'Recognised at Jigyasa National-Level — finishing in the District Top 3 twice across both essay writing and elocution.',
    points: [
      'District Top 3 in Essay Writing',
      'District Top 3 in Elocution',
      'National-level competitive speaking & structured writing',
    ],
    icon: 'M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.3 6.7 19.1l1-5.8L3.5 9.2l5.9-.9z',
  },
  {
    key: 'certificates',
    label: 'Certificates',
    tag: 'Verified Milestones',
    title: 'Certificates & Honors',
    metric: '05',
    metricLabel: 'key credentials & recognitions',
    summary:
      'Academic distinction, national-level speaking & writing honors, defence research internship credentials, and campus leadership records.',
    points: [
      'Department Rank 2 — Jabalpur Engineering College (B.Tech AI, Automation, Robotics & Mechatronics)',
      'DIPR, DRDO — Research Analytics Intern (Ministry of Defence, May–Jul 2026)',
      'Jigyasa National-Level — District Top 3, twice (Essay Writing & Elocution)',
      'TEDxJabalpur Core Team & Code Kumbh Hackathons Leadership',
    ],
    icon: 'M7 4h10a2 2 0 012 2v14l-7-3-7 3V6a2 2 0 012-2z',
  },
]

export default function EventsExplorer() {
  const [tab, setTab] = useState<TabKey>('certificates')
  const cur = TABS.find(t => t.key === tab) || TABS[0]

  return (
    <div className="mt-8 grid overflow-hidden rounded-[28px] border border-cream/15 bg-[#09080b] shadow-[0_30px_90px_rgba(0,0,0,0.85)] md:min-h-[520px] md:grid-cols-[240px_1fr]">
      {/* Left Sidebar (dark pink-tinted connected-pill style) */}
      <aside
        aria-label="Events and achievements sections"
        className="flex flex-col justify-between border-b border-cream/10 bg-gradient-to-b from-[#230b1a] via-[#12080f] to-[#080709] p-4 md:border-b-0 md:border-r md:border-cream/10 md:py-7 md:pl-4 md:pr-0"
      >
        <div>
          <div className="mb-5 flex items-center gap-2.5 px-3">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-pink/20 text-xs text-pink">✦</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/85">
              Events & Achievements
            </span>
          </div>

          <nav className="flex flex-wrap gap-2 md:flex-col md:gap-1.5">
            {TABS.map(item => {
              const active = item.key === tab
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 px-4 py-3 text-left font-ui text-sm transition-all md:w-full ${
                    active
                      ? 'rounded-full border border-pink/35 bg-[#141018] font-semibold text-cream shadow-[0_0_24px_rgba(255,95,191,.18)] md:-mr-px md:rounded-l-full md:rounded-r-none md:border-r-0'
                      : 'rounded-full text-smoke hover:bg-cream/5 hover:text-cream md:mr-3'
                  }`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={active ? 'text-pink' : 'text-pink/70'}
                    aria-hidden
                  >
                    <path d={item.icon} />
                  </svg>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <p className="mt-6 hidden px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-smoke md:block">
          JEC · Community & Honors
        </p>
      </aside>

      {/* Right Dark Editorial Content Area */}
      <div
        className="relative bg-[#141018] p-6 text-cream md:p-12"
        style={{
          backgroundImage: 'radial-gradient(ellipse 70% 55% at 85% 15%, rgba(255,95,191,.09), transparent 65%)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={cur.key}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-pink">
                {cur.tag}
              </p>
              <h3 className="h-display mt-2 text-3xl text-cream md:text-5xl">
                {cur.title}
              </h3>

              <div className="mt-6 flex items-baseline gap-3 border-y border-cream/10 py-4">
                <span className="font-display text-4xl text-pink md:text-5xl">
                  {cur.metric}
                </span>
                <span className="font-ui text-xs uppercase tracking-wider text-smoke md:text-sm">
                  {cur.metricLabel}
                </span>
              </div>

              <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-cream/85">
                {cur.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {cur.points.map(pt => (
                  <li key={pt} className="flex items-start gap-3 font-ui text-sm text-cream/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {cur.key === 'tedxjec' && (
                <div className="mt-7 overflow-hidden rounded-2xl border border-red-500/30 bg-black p-4 shadow-[0_12px_40px_rgba(0,0,0,0.65)] sm:max-w-xs">
                  <img
                    src="tedxjec-logo.webp"
                    alt="TEDx JEC Jabalpur"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto aspect-square w-full max-w-[220px] object-contain"
                  />
                </div>
              )}

              {cur.key === 'certificates' && (
                <div className="mt-4 overflow-hidden">
                  <Suspense fallback={null}>
                    <AchievementShowcase photos={achievementPhotos} />
                  </Suspense>
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-cream/10 pt-4 font-mono text-[11px] uppercase tracking-wider text-smoke">
              <span>{cur.label}</span>
              <span>Canva · Instagram · Excel</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
