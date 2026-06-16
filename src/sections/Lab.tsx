import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionHeader, Card, Code } from '../components/ui'
import {
  buildTable,
  divisionSizeHint,
  explainHash,
  hash,
  tableStats,
  type Method,
  type UniversalParams,
} from '../lib/hashing'

const METHODS: { id: Method; label: string; emoji: string }[] = [
  { id: 'division', label: 'Division', emoji: '➗' },
  { id: 'multiplication', label: 'Multiplication', emoji: '✖️' },
  { id: 'universal', label: 'Universal', emoji: '🎯' },
]

export default function Lab() {
  const [method, setMethod] = useState<Method>('division')
  const [m, setM] = useState(11)
  const [keys, setKeys] = useState<number[]>([8, 19, 30, 41])
  const [draft, setDraft] = useState('')
  const [A, setA] = useState(0.6180339887)
  const [uni, setUni] = useState<UniversalParams>({ a: 3, b: 4, p: 17 })
  const [last, setLast] = useState<number | null>(41)

  const opts = { A, universal: uni }
  const hashFn = (k: number) => hash(k, m, method, opts)

  const slots = useMemo(() => buildTable(keys, m, hashFn), [keys, m, method, A, uni])
  const stats = useMemo(() => tableStats(slots, keys.length), [slots, keys.length])
  const hint = divisionSizeHint(m)
  const steps = last !== null ? explainHash(last, m, method, opts) : []

  const addKey = (raw: string) => {
    const n = parseInt(raw, 10)
    if (Number.isNaN(n)) return
    setKeys((prev) => [...prev, n])
    setLast(n)
    setDraft('')
  }

  const addRandom = () => {
    const batch = Array.from({ length: 5 }, () => Math.floor(Math.random() * 200))
    setKeys((prev) => [...prev, ...batch])
    setLast(batch[batch.length - 1])
  }

  const reset = () => {
    setKeys([])
    setLast(null)
  }

  const hintTone =
    hint.tone === 'good' ? 'text-lime' : hint.tone === 'warn' ? 'text-sky' : 'text-coral'

  return (
    <section>
      <SectionHeader
        emoji="🧪"
        kicker="the lab"
        title="Hash Table Visualizer"
        blurb="Insert keys, pick a method, resize the table — and watch keys land in slots. Collisions chain in the same slot and light up red. This is where the math becomes visible."
      />

      {/* method tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        {METHODS.map((mm) => (
          <button
            key={mm.id}
            onClick={() => setMethod(mm.id)}
            className={[
              'btn',
              method === mm.id ? 'bg-lime text-ink' : 'border border-line bg-white/5 text-zinc-300',
            ].join(' ')}
          >
            <span>{mm.emoji}</span> {mm.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        {/* table */}
        <Card>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addKey(draft)}
              inputMode="numeric"
              placeholder="enter an integer key…"
              className="min-w-0 flex-1 rounded-xl border border-line bg-black/40 px-4 py-2.5 font-mono text-sm text-zinc-100 outline-none focus:border-lime"
            />
            <button className="btn-lime" onClick={() => addKey(draft)}>
              Insert
            </button>
            <button className="btn-ghost" onClick={addRandom}>
              +5 random
            </button>
            <button className="btn-ghost" onClick={reset}>
              Clear
            </button>
          </div>

          <div className="space-y-1.5">
            {slots.map((s) => {
              const collision = s.keys.length > 1
              return (
                <div key={s.index} className="flex items-stretch gap-2">
                  <div className="grid w-12 shrink-0 place-items-center rounded-lg bg-white/5 font-mono text-sm text-zinc-500">
                    {s.index}
                  </div>
                  <div
                    className={[
                      'flex min-h-[40px] flex-1 flex-wrap items-center gap-1.5 rounded-lg border px-2 py-1.5 transition-colors',
                      collision
                        ? 'border-coral/50 bg-coral/10'
                        : s.keys.length === 1
                          ? 'border-lime/40 bg-lime/5'
                          : 'border-line bg-black/20',
                    ].join(' ')}
                  >
                    <AnimatePresence>
                      {s.keys.map((k, i) => (
                        <motion.span
                          key={`${k}-${i}`}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className={[
                            'rounded-md px-2 py-1 font-mono text-xs font-bold',
                            k === last ? 'bg-grape text-ink ring-2 ring-white/30' : 'bg-white/10 text-zinc-100',
                          ].join(' ')}
                        >
                          {k}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                    {collision && (
                      <span className="ml-auto text-[0.65rem] font-bold uppercase text-coral">
                        collision ×{s.keys.length}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* controls + stats */}
        <div className="space-y-4">
          <Card className="!p-5">
            <label className="mb-2 flex items-center justify-between text-sm font-semibold text-zinc-300">
              table size m <span className="font-mono text-lime">{m}</span>
            </label>
            <input
              type="range"
              min={2}
              max={32}
              value={m}
              onChange={(e) => setM(Number(e.target.value))}
              className="w-full accent-lime"
            />
            {method === 'division' && (
              <p className={`mt-2 text-xs leading-relaxed ${hintTone}`}>{hint.text}</p>
            )}

            {method === 'multiplication' && (
              <div className="mt-4">
                <label className="mb-2 flex items-center justify-between text-sm font-semibold text-zinc-300">
                  constant A <span className="font-mono text-lime">{A.toFixed(4)}</span>
                </label>
                <input
                  type="range"
                  min={0.01}
                  max={0.99}
                  step={0.0001}
                  value={A}
                  onChange={(e) => setA(Number(e.target.value))}
                  className="w-full accent-lime"
                />
                <p className="mt-1 text-xs text-zinc-500">
                  Knuth suggests A ≈ 0.6180 (the golden ratio conjugate).
                </p>
              </div>
            )}

            {method === 'universal' && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {(['a', 'b', 'p'] as const).map((field) => (
                  <div key={field}>
                    <label className="mb-1 block text-center font-mono text-xs text-zinc-400">
                      {field}
                    </label>
                    <input
                      type="number"
                      value={uni[field]}
                      onChange={(e) =>
                        setUni((u) => ({ ...u, [field]: Number(e.target.value) || 0 }))
                      }
                      className="w-full rounded-lg border border-line bg-black/40 px-2 py-1.5 text-center font-mono text-sm text-zinc-100 outline-none focus:border-lime"
                    />
                  </div>
                ))}
                <p className="col-span-3 mt-1 text-xs text-zinc-500">
                  p should be prime and larger than your biggest key.
                </p>
              </div>
            )}
          </Card>

          <Card className="!p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
              live stats
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Stat label="keys" value={keys.length} />
              <Stat label="load α" value={stats.loadFactor.toFixed(2)} />
              <Stat label="collisions" value={stats.collisions} tone={stats.collisions ? 'text-coral' : 'text-lime'} />
              <Stat label="max chain" value={stats.maxChain} />
            </div>
          </Card>

          {last !== null && (
            <Card className="!p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                last insert · <Code>k = {last}</Code>
              </p>
              <div className="space-y-1 font-mono text-xs text-zinc-300">
                {steps.map((line, i) => (
                  <p key={i} className={i === steps.length - 1 ? 'font-bold text-lime' : ''}>
                    {line}
                  </p>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      <Card className="mt-5 !p-5">
        <p className="text-sm leading-relaxed text-zinc-400">
          <span className="font-semibold text-white">Try this:</span> switch to{' '}
          <Code>Division</Code>, set <Code>m = 16</Code> (a power of 2) and insert{' '}
          <Code>16, 32, 48, 64</Code> — they all pile into slot 0. Now set <Code>m = 13</Code>{' '}
          (prime) and watch them spread out. That's the lecture's point about choosing a good{' '}
          <Code>m</Code>.
        </p>
      </Card>
    </section>
  )
}

function Stat({ label, value, tone = 'text-white' }: { label: string; value: number | string; tone?: string }) {
  return (
    <div className="rounded-xl border border-line bg-black/30 p-3">
      <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">{label}</p>
      <p className={`font-mono text-xl font-bold ${tone}`}>{value}</p>
    </div>
  )
}
