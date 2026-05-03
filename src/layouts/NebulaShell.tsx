import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Orbit, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { NAV } from '../config/links'

const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
    isActive
      ? 'bg-cyan-500/15 text-cyan-100 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]'
      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200',
  ].join(' ')

export function NebulaShell() {
  const { user, loading, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  return (
    <div className="flex min-h-dvh">
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-cyan-500/20 bg-[#070f18]/95 py-6 pl-4 pr-3 shadow-2xl shadow-cyan-900/20 backdrop-blur-xl transition-transform duration-300 ease-out md:static md:z-0 md:translate-x-0 md:bg-[#070f18]/80 md:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-2 pr-1 md:justify-start">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-lg shadow-cyan-500/30">
              <Orbit className="size-5 text-slate-950" aria-hidden />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
                Nebula
              </p>
              <p className="text-sm font-medium text-slate-200">crew deck</p>
            </div>
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 md:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Main">
          {NAV.filter((n) => !n.protected || user).map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={navClass} onClick={() => setOpen(false)}>
              <n.icon className="size-4 shrink-0 opacity-80" />
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-4 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-slate-500">
          <Sparkles className="mb-1 inline size-3 text-violet-400" aria-hidden /> New theme & motion — not a clone
          of any legacy stack.
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-cyan-500/15 bg-[#050a12]/85 px-4 py-3 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-xl p-2 text-cyan-200/80 hover:bg-white/10 md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
            <span className="text-sm font-semibold text-slate-200 md:hidden">Nebula</span>
          </div>
          <div className="flex items-center gap-2">
            {!loading && (
              <>
                {user ? (
                  <>
                    <span className="hidden max-w-[160px] truncate text-xs text-slate-500 sm:inline">
                      {user.email}
                    </span>
                    <button
                      type="button"
                      onClick={() => void logout()}
                      className="rounded-xl border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/10"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/20"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/register"
                      className="rounded-xl border border-violet-500/40 px-3 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-500/10"
                    >
                      Join
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 py-8 md:px-10 md:py-12">
          <div className="mx-auto max-w-5xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={loc.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
