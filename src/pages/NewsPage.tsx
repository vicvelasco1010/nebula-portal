import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { portalGet, portalSend } from '../lib/portalSend'

type Row = { id: string; title: string; body: string; date: string; read: boolean }

export function NewsPage() {
  const { user } = useAuth()
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    const { ok, data } = await portalGet<{ items: Row[] }>('/api/news')
    if (ok) setRows(data.items ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) queueMicrotask(() => void load())
  }, [user, load])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    const t = title.trim()
    const b = body.trim()
    if (!t || !b) return
    const { ok, data } = await portalSend<{ item: Row }>('/api/news', {
      method: 'POST',
      body: JSON.stringify({ title: t, body: b }),
    })
    if (ok && data.item) setRows((p) => [data.item, ...p])
    setTitle('')
    setBody('')
  }

  async function toggle(id: string, read: boolean) {
    const { ok, data } = await portalSend<{ item: Row }>(`/api/news/${id}/read`, {
      method: 'PATCH',
      body: JSON.stringify({ read: !read }),
    })
    if (ok && data.item) setRows((p) => p.map((x) => (x.id === id ? data.item : x)))
  }

  async function del(id: string) {
    const { ok } = await portalSend(`/api/news/${id}`, { method: 'DELETE' })
    if (ok) setRows((p) => p.filter((x) => x.id !== id))
  }

  const sorted = [...rows].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="space-y-8">
      <div>
        <Link to="/" className="text-sm text-cyan-400 hover:underline">
          ← Deck
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-white">News</h1>
      </div>
      {loading && <p className="text-sm text-slate-500">Loading…</p>}
      <form onSubmit={add} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          placeholder="Body"
          className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
        />
        <button type="submit" className="rounded-xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-slate-950">
          Publish
        </button>
      </form>
      <ul className="space-y-3">
        {sorted.map((it) => (
          <li
            key={it.id}
            className={`rounded-2xl border px-4 py-3 ${it.read ? 'border-white/10 bg-white/[0.02]' : 'border-cyan-400/30 bg-cyan-500/10'}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-white">{it.title}</h3>
                <p className="text-xs text-slate-500">{new Date(it.date).toLocaleString()}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-300">{it.body}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void toggle(it.id, it.read)}
                  className="text-xs text-cyan-300 hover:underline"
                >
                  {it.read ? 'Unread' : 'Read'}
                </button>
                <button type="button" onClick={() => void del(it.id)} className="text-xs text-rose-300 hover:underline">
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
