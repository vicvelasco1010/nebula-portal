import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function ArcadePage() {
  return (
    <div className="space-y-8">
      <div>
        <Link to="/" className="text-sm text-cyan-400 hover:underline">
          ← Deck
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-white">Arcade charter</h1>
        <p className="mt-2 text-slate-400">
          Nebula is <strong className="text-white">not</strong> a drop-in replacement for legacy portals — it’s a
          clean-room rebuild with its own tone, motion, and house rules.
        </p>
      </div>

      <motion.ol
        className="list-decimal space-y-4 pl-5 text-slate-300"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {[
          'No “pixel-perfect clone” goal — we remix layout, timing, and palette on purpose.',
          'Ship small: table games / sockets / chips can land here later as separate modules.',
          'Fair play: rate limits and audit trails when real-money-adjacent features arrive.',
          'Ops: one Postgres per Railway service; rotate SESSION_SECRET if a cookie ever leaks.',
          'Fun: if a feature feels like homework, we redesign it until it feels like a toy.',
        ].map((rule, i) => (
          <motion.li
            key={i}
            variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
            className="leading-relaxed"
          >
            {rule}
          </motion.li>
        ))}
      </motion.ol>

      <p className="rounded-2xl border border-violet-500/25 bg-violet-500/10 px-4 py-3 text-sm text-violet-100">
        Want a specific portal2 mini-game ported? Add it as a tracked issue — we’ll scope API + UI instead of
        copy-pasting old scripts.
      </p>
    </div>
  )
}
