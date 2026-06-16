import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeader, Card, Callout, Code } from '../components/ui'

interface Approach {
  name: string
  big: string
  n1k: number // comparisons for n=1000 (relative bar)
  color: string
  note: string
}

const APPROACHES: Approach[] = [
  { name: 'Unsorted array', big: 'O(n)', n1k: 1000, color: 'bg-coral', note: 'check every element' },
  { name: 'Balanced BST', big: 'O(log n)', n1k: 10, color: 'bg-sky', note: '~log₂(1000) ≈ 10 steps' },
  { name: 'Hash table', big: 'O(1)', n1k: 1, color: 'bg-lime', note: 'jump straight to the slot' },
]

export default function Why() {
  const [n, setN] = useState(1000)
  const log = Math.max(1, Math.round(Math.log2(n)))
  const counts: Record<string, number> = {
    'O(n)': n,
    'O(log n)': log,
    'O(1)': 1,
  }

  return (
    <section>
      <SectionHeader
        emoji="⚡"
        kicker="motivation"
        title="Why hashing exists"
        blurb="We constantly need to search huge datasets fast. Each data structure has a speed ceiling — hashing is the move when even O(log n) isn't fast enough."
      />

      <Card className="mb-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-zinc-300">
            Searching <Code>n = {n.toLocaleString()}</Code> items
          </p>
          <input
            type="range"
            min={10}
            max={1000000}
            step={10}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-full accent-lime sm:w-64"
          />
        </div>

        <div className="space-y-4">
          {APPROACHES.map((a) => {
            const c = counts[a.big]
            const pct = Math.min(100, (Math.log10(c + 1) / Math.log10(n + 1)) * 100)
            return (
              <div key={a.name}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="font-medium text-zinc-200">{a.name}</span>
                  <span className="font-mono text-zinc-400">
                    ~{c.toLocaleString()} steps · <span className="text-white">{a.big}</span>
                  </span>
                </div>
                <div className="h-7 w-full overflow-hidden rounded-xl bg-white/5">
                  <motion.div
                    className={`flex h-full items-center justify-end rounded-xl px-3 ${a.color}`}
                    animate={{ width: `${Math.max(6, pct)}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  >
                    <span className="text-[0.7rem] font-bold text-ink">{a.note}</span>
                  </motion.div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Callout tone="lime" title="The dream: O(1) search">
        Instead of comparing keys over and over, what if a key could tell us{' '}
        <span className="text-white">exactly</span> which array slot it lives in? Match the key to an
        array index and you read it in one shot. That's the seed of the hash table.
      </Callout>
    </section>
  )
}
