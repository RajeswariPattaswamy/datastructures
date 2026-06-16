import { SectionHeader, Card, Callout, Code, Formula } from '../components/ui'

const PROPS = [
  {
    t: 'Easy to compute',
    d: 'Computing h(k) must be fast — ideally O(1). A slow hash defeats the whole purpose.',
    emoji: '⚡',
  },
  {
    t: 'Approximates randomness',
    d: 'For every input, every output slot is equally likely. This is the "simple uniform hashing" assumption.',
    emoji: '🎲',
  },
  {
    t: 'Spreads keys evenly',
    d: 'No clustering. Keys that look similar should still scatter across the table.',
    emoji: '🌫️',
  },
]

const METHODS = [
  { t: 'Division', f: 'h(k) = k mod m', emoji: '➗' },
  { t: 'Multiplication', f: 'h(k) = ⌊m·((kA) mod 1)⌋', emoji: '✖️' },
  { t: 'Universal', f: 'h(k) = ((ak+b) mod p) mod m', emoji: '🎯' },
  { t: 'Polynomial', f: "Horner's rule", emoji: '🧮' },
]

export default function GoodHash() {
  return (
    <section>
      <SectionHeader
        emoji="✨"
        kicker="design goals"
        title="What makes a hash function good"
        blurb="A hash function transforms a key into a table address. The best ones are fast and look random — but true randomness is hard unless you know the key distribution in advance."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {PROPS.map((p) => (
          <Card key={p.t} className="!p-5">
            <div className="mb-2 text-2xl">{p.emoji}</div>
            <p className="mb-1 font-semibold text-white">{p.t}</p>
            <p className="text-sm leading-relaxed text-zinc-400">{p.d}</p>
          </Card>
        ))}
      </div>

      <Callout tone="coral" title="The catch">
        Simple uniform hashing is hard to truly achieve — it needs you to know the probability
        distribution the keys are drawn from. Different functions suit different key sub-universes,
        which is why there are several methods.
      </Callout>

      <p className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        Four common families (play with the first three in the Lab)
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {METHODS.map((m) => (
          <div
            key={m.t}
            className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-4"
          >
            <span className="text-2xl">{m.emoji}</span>
            <div>
              <p className="text-sm font-semibold text-zinc-200">{m.t}</p>
              <p className="font-mono text-xs text-lime">{m.f}</p>
            </div>
          </div>
        ))}
      </div>

      <Formula>
        good hash ≈ <span className="text-grape">random function</span> · every slot equally likely
      </Formula>

      <Callout tone="lime" title="Next: get your hands dirty">
        Head to <Code>The Lab</Code> 🧪 to insert keys and watch each method fill the table — and
        see exactly when collisions happen.
      </Callout>
    </section>
  )
}
