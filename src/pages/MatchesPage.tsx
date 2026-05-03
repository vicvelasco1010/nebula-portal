import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { portalGet, portalSend } from '../lib/portalSend'

type M = { id: string; won: boolean; hero: string; createdAt: number }

export function MatchesPage() {
  const { user } = useAuth()
  const [rows, setRows] = useState<M[]>([])
  const [loading, setLoading] = useState(true)
  const [hero, setHero] = useState('')
  const [won, setWon] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { ok, data } = await portalGet<{ matches: M[] }>('/api/matches')
    if (ok) setRows(data.matches ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) queueMicrotask(() => void load())
  }, [user, load])

  const wins = rows.filter((r) => r.won).length
  const losses = rows.length - wins
  const pct = rows.length ? Math.round((wins / rows.length) * 100) : 0

  async function add(e: React.FormEvent) {
    e.preventDefault()
    const h = hero.trim() || 'Unknown'
    const { ok, data } = await portalSend<{ match: M }>('/api/matches', {
      method: 'POST',
      body: JSON.stringify({ won, hero: h }),
    })
    if (ok && data.match) setRows((p) => [data.match, ...p])
    setHero('')
    setWon(true)
  }

  async function del(id: string) {
    const { ok } = await portalSend(`/api/matches/${id}`, { method: 'DELETE' })
    if (ok) setRows((p) => p.filter((x) => x.id !== id))
  }

  return (
    <div className="space-y-8">
      <div>
        <Link to="/" className="text-sm text-cyan-400 hover:underline">
          ← Deck
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-white">Match log</h1>
        <p className="text-sm text-slate-400">Nebula rule #1: log honestly. Rule #2: blame the draft, not the support.</p>
      </div>
      {loading && <p className="text-sm text-slate-500">Loading…</p>}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ['Wins', wins, 'text-emerald-400'],
          ['Losses', losses, 'text-rose-400'],
          ['Rate', `${pct}%`, 'text-cyan-300'],
        ].map(([a, b, c]) => (
          <div key={String(a)} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{a}</p>
            <p className={`text-2xl font-bold tabular-nums ${c}`}>{b}</p>
          </div>
        ))}
      </div>
      <form onSubmit={add} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <label className="block text-sm text-slate-400">Hero</label>
        <input
          value={hero}
          onChange={(e) => setHero(e.target.value)}
          className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-white"
        />
        <div className="mt-3 flex gap-2">
          <label
            className={`cursor-pointer rounded-lg border px-4 py-2 text-sm ${won ? 'border-cyan-400 bg-cyan-500/20 text-white' : 'border-white/10 text-slate-400'}`}
          >
            <input type="radio" className="sr-only" checked={won} onChange={() => setWon(true)} />
            Win
          </label>
          <label
            className={`cursor-pointer rounded-lg border px-4 py-2 text-sm ${!won ? 'border-cyan-400 bg-cyan-500/20 text-white' : 'border-white/10 text-slate-400'}`}
          >
            <input type="radio" className="sr-only" checked={!won} onChange={() => setWon(false)} />
            Loss
          </label>
        </div>
        <button type="submit" className="mt-4 rounded-xl bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950">
          Add match
        </button>
      </form>
      <ul className="divide-y divide-white/10 rounded-2xl border border-white/10">
        {rows.map((m) => (
          <li key={m.id} className="flex items-center justify-between gap-2 px-4 py-3">
            <div>
              <p className="font-medium text-white">{m.hero}</p>
              <p className="text-xs text-slate-500">
                {new Date(m.createdAt).toLocaleString()} ·{' '}
                <span className={m.won ? 'text-emerald-400' : 'text-rose-400'}>{m.won ? 'Win' : 'Loss'}</span>
              </p>
            </div>
            <button type="button" onClick={() => void del(m.id)} className="text-xs text-slate-500 hover:text-rose-300">
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
