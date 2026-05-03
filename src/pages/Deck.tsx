import { motion } from 'framer-motion'
import { ArrowRight, Orbit } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const tiles = [
  { to: '/matches', title: 'Match log', blurb: 'Wins, losses, heroes — your lane diary.', hue: 'from-cyan-500/30 to-teal-600/10' },
  { to: '/notes', title: 'Notes', blurb: 'Orbit memos synced to Postgres.', hue: 'from-violet-500/30 to-fuchsia-600/10' },
  { to: '/news', title: 'News', blurb: 'Crew announcements with read state.', hue: 'from-amber-500/25 to-orange-600/10' },
  { to: '/arcade', title: 'Arcade charter', blurb: 'Different rules. Same chaos energy.', hue: 'from-emerald-500/25 to-cyan-600/10' },
  { to: '/links', title: 'Homelab links', blurb: 'Plex, Overseerr, Immich, Stash — env-driven.', hue: 'from-sky-500/25 to-indigo-600/10' },
]

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.06 } },
}

const item = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1 },
}

export function Deck() {
  const { user, loading } = useAuth()

  if (!loading && !user) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-600/10 p-10 md:p-14">
        <motion.div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-cyan-400/20 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="relative">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/90">
            <Orbit className="size-4" aria-hidden />
            Nebula portal
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-bold tracking-tight text-white md:text-5xl">
            A fresh deck — inspired by crew hubs, rebuilt for the cloud.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
            Different motion, palette, and house rules than legacy static stacks. Sign in to sync notes,
            news, and matches to Postgres on Railway.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
            >
              Sign in <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-2xl border border-violet-400/40 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-100 hover:bg-violet-500/20"
            >
              Create crew account
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">Welcome back</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">Your orbit</h1>
        <p className="mt-2 max-w-xl text-slate-400">
          Jump into any module — each panel uses spring motion on load (because static dashboards are a
          little 2014).
        </p>
      </header>

      <motion.ul
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {tiles.map((t) => (
          <motion.li key={t.to} variants={item}>
            <Link
              to={t.to}
              className={`group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br ${t.hue} p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10`}
            >
              <div>
                <h2 className="text-lg font-semibold text-white">{t.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.blurb}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-200">
                Open <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
