import { ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { SERVICE_TILES, envUrl } from '../config/links'

export function LinkServicePage() {
  const { id } = useParams()
  const s = SERVICE_TILES.find((x) => x.id === id)
  if (!s) {
    return (
      <p className="text-slate-400">
        Unknown service. <Link to="/links" className="text-cyan-400 hover:underline">Back</Link>
      </p>
    )
  }
  const url = envUrl(s.envKey)
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link to="/links" className="text-sm text-cyan-400 hover:underline">
        ← Links
      </Link>
      <h1 className="text-2xl font-bold text-white">
        {s.emoji} {s.title}
      </h1>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 py-3 text-sm font-semibold text-slate-950"
        >
          <ExternalLink className="size-4" />
          Open
        </a>
      ) : (
        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-xs text-slate-300">
          {`Set ${s.envKey}=https://... in Railway → Redeploy`}
        </pre>
      )}
    </div>
  )
}
