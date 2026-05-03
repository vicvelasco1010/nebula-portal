import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SERVICE_TILES, envUrl } from '../config/links'

export function LinksHub() {
  return (
    <div className="space-y-8">
      <div>
        <Link to="/" className="text-sm text-cyan-400 hover:underline">
          ← Deck
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-white">Homelab links</h1>
        <p className="text-sm text-slate-400">Set <code className="text-cyan-300">VITE_*_URL</code> in Railway, rebuild.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {SERVICE_TILES.map((s) => {
          const url = envUrl(s.envKey)
          return (
            <li key={s.id}>
              <Link
                to={`/links/${s.id}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-400/35"
              >
                <div>
                  <span className="text-lg">{s.emoji}</span>
                  <h2 className="mt-1 font-semibold text-white">{s.title}</h2>
                  {url ? (
                    <p className="mt-1 text-xs text-emerald-400/90">URL configured</p>
                  ) : (
                    <p className="mt-1 text-xs text-amber-200/80">Needs env var</p>
                  )}
                </div>
                <ChevronRight className="size-5 text-slate-500" />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
