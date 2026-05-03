import { Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { portalGet, portalSend } from '../lib/portalSend'

type Note = { id: string; title: string; body: string; accent: string; createdAt: number }

const ACCENTS = [
  'from-cyan-500/25 to-teal-700/10 border-cyan-400/25',
  'from-violet-500/25 to-fuchsia-700/10 border-violet-400/25',
  'from-emerald-500/25 to-cyan-700/10 border-emerald-400/25',
  'from-amber-500/20 to-orange-700/10 border-amber-400/25',
  'from-sky-500/25 to-indigo-700/10 border-sky-400/25',
]

function pick() {
  return ACCENTS[Math.floor(Math.random() * ACCENTS.length)]!
}

export function NotesPage() {
  const { user } = useAuth()
  const [rows, setRows] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    const { ok, data } = await portalGet<{ notes: Note[] }>('/api/notes')
    if (ok) setRows(data.notes ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) queueMicrotask(() => void load())
  }, [user, load])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    const t = title.trim() || 'Untitled'
    const b = body.trim()
    if (!b) return
    const accent = pick()
    const { ok, data } = await portalSend<{ note: Note }>('/api/notes', {
      method: 'POST',
      body: JSON.stringify({ title: t, body: b, accent }),
    })
    if (ok && data.note) setRows((p) => [data.note, ...p])
    setTitle('')
    setBody('')
  }

  async function del(id: string) {
    const { ok } = await portalSend(`/api/notes/${id}`, { method: 'DELETE' })
    if (ok) setRows((p) => p.filter((x) => x.id !== id))
  }

  return (
    <div className="space-y-8">
      <div>
        <Link to="/" className="text-sm text-cyan-400 hover:underline">
          ← Deck
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-white">Notes</h1>
        <p className="text-sm text-slate-400">Stored per account in Postgres.</p>
      </div>
      {loading && <p className="text-sm text-slate-500">Loading…</p>}
      <form onSubmit={add} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-sm font-semibold text-white">New note</h2>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-500/40"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={4}
          placeholder="Body"
          className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-500/40"
        />
        <button
          type="submit"
          className="mt-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-5 py-2 text-sm font-semibold text-slate-950"
        >
          Save
        </button>
      </form>
      <ul className="grid gap-4 sm:grid-cols-2">
        {rows.map((n) => (
          <li
            key={n.id}
            className={`rounded-2xl border bg-gradient-to-br p-4 ${n.accent}`}
          >
            <div className="flex justify-between gap-2">
              <h3 className="font-semibold text-white">{n.title}</h3>
              <button type="button" onClick={() => void del(n.id)} className="text-slate-400 hover:text-rose-300">
                <Trash2 className="size-4" />
              </button>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-200">{n.body}</p>
            <p className="mt-2 text-[10px] text-white/40">{new Date(n.createdAt).toLocaleString()}</p>
          </li>
        ))}
      </ul>
      {!loading && rows.length === 0 && (
        <p className="text-center text-sm text-slate-500">No notes yet.</p>
      )}
    </div>
  )
}
