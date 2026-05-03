import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const err: Record<string, string> = {
  invalid_credentials: 'Email or password is wrong.',
  server_misconfigured: 'Server needs SESSION_SECRET and DATABASE_URL.',
  database_not_configured: 'Database not connected.',
}

export function LoginPage() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  if (user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-slate-400">Signed in as {user.email}</p>
        <Link to="/" className="mt-4 inline-block text-cyan-400 hover:underline">
          → Deck
        </Link>
      </div>
    )
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    const r = await login(email.trim(), password)
    setBusy(false)
    if (!r.ok) {
      setMsg(err[r.error] ?? r.error)
      return
    }
    navigate('/', { replace: true })
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4">
      <div className="rounded-3xl border border-cyan-500/20 bg-[#0a1522]/90 p-8 shadow-2xl shadow-cyan-900/20">
        <h1 className="text-2xl font-bold text-white">Sign in</h1>
        <p className="mt-2 text-sm text-slate-400">Nebula uses httpOnly cookies — no token in localStorage.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none ring-cyan-500/30 focus:ring-2"
          />
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none ring-cyan-500/30 focus:ring-2"
          />
          {msg && <p className="text-sm text-rose-300">{msg}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50"
          >
            {busy ? '…' : 'Enter deck'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          New here?{' '}
          <Link to="/register" className="text-cyan-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
