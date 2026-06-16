import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeader, Card, Callout, Code, Formula } from '../components/ui'
import { preHash, divisionHash } from '../lib/hashing'

export default function WhatIsHashing() {
  const [key, setKey] = useState('raj@utd.edu')
  const m = 11
  const pre = preHash(key)
  const slot = divisionHash(pre, m)

  return (
    <section>
      <SectionHeader
        emoji="🔪"
        kicker="the core idea"
        title="What hashing actually is"
        blurb="Hashing maps a key to an array index using a function that chops, slices, and dices the key into a hash code. (Yes — named after the chopped-meat dish. Hacken → hacher → hash.)"
      />

      <Formula>
        key → <span className="text-grape">pre-hash</span> → integer →{' '}
        <span className="text-lime">hash fn</span> → index in [0, m)
      </Formula>

      <Card className="mb-6">
        <p className="mb-3 text-sm font-semibold text-zinc-300">
          Try it — turn any key into a slot:
        </p>
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="type a key…"
          className="mb-5 w-full rounded-xl border border-line bg-black/40 px-4 py-3 font-mono text-sm text-zinc-100 outline-none focus:border-grape"
        />

        <div className="grid gap-3 sm:grid-cols-3">
          <Pipe step="1 · the key" value={`"${key || '∅'}"`} tone="text-zinc-200" />
          <Pipe step="2 · pre-hash → int" value={pre.toLocaleString()} tone="text-grape" />
          <Pipe step={`3 · mod m (m=${m})`} value={`slot ${slot}`} tone="text-lime" />
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs text-zinc-500">lands in the table:</p>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: m }, (_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: i === slot ? 1.12 : 1,
                  backgroundColor: i === slot ? 'rgba(198,241,53,0.9)' : 'rgba(255,255,255,0.05)',
                }}
                className="grid h-10 w-10 place-items-center rounded-lg font-mono text-sm"
              >
                <span className={i === slot ? 'font-bold text-ink' : 'text-zinc-500'}>{i}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Callout tone="grape" title="Pre-hashing">
          Maps any key to a non-negative integer. Every key is bits on the computer, and bits are
          just an integer. Ideally <Code>pre-hash(x) = pre-hash(y)</Code> only when{' '}
          <Code>x = y</Code> — but that's not always possible.
        </Callout>
        <Callout tone="lime" title="Hashing (compression)">
          Shrinks the giant integer universe down to a small table of size{' '}
          <Code>m = Θ(n)</Code>. This is what kills the wasted-memory problem from the last step.
        </Callout>
      </div>
    </section>
  )
}

function Pipe({ step, value, tone }: { step: string; value: string; tone: string }) {
  return (
    <div className="rounded-2xl border border-line bg-black/30 p-4">
      <p className="mb-1 text-[0.7rem] uppercase tracking-wide text-zinc-500">{step}</p>
      <p className={`break-all font-mono text-sm font-semibold ${tone}`}>{value}</p>
    </div>
  )
}
