import { SectionHeader, Card, Callout, Code, Formula } from '../components/ui'

export default function DirectAccess() {
  const rows = [
    { idx: '0', val: null },
    { idx: '…', val: null },
    { idx: '2000000001', val: 'Aisha — CS major' },
    { idx: '2000000002', val: 'Diego — DS major' },
    { idx: '…', val: null },
    { idx: '2021999999', val: 'Mei — SE major' },
  ]

  return (
    <section>
      <SectionHeader
        emoji="📇"
        kicker="the naive idea"
        title="Direct-access table"
        blurb="The simplest version of the dream: use the key itself as the array index. Store each student record at Array[studentID]."
      />

      <Formula>
        Search(K) = Array[K] &nbsp;→&nbsp; <span className="text-lime">O(1)</span> 🎉
      </Formula>

      <Card className="mb-6">
        <p className="mb-3 text-sm font-semibold text-zinc-300">
          Student IDs <Code>2000000001 … 2021999999</Code> as indexes:
        </p>
        <div className="overflow-hidden rounded-xl border border-line font-mono text-sm">
          {rows.map((r, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 px-4 py-2.5 ${
                i % 2 ? 'bg-white/[0.02]' : ''
              }`}
            >
              <span className="w-40 shrink-0 text-zinc-500">[{r.idx}]</span>
              <span className={r.val ? 'text-zinc-100' : 'text-zinc-700'}>
                {r.val ?? '— empty —'}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        So… problem solved? Not quite. There are 2 problems 👇
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Callout tone="coral" title="Problem 1 · weird keys">
          Keys aren't always non-negative integers. They can be strings, emails, objects… You can't
          index an array with <Code>"raj@utd.edu"</Code>.
        </Callout>
        <Callout tone="coral" title="Problem 2 · wasted memory">
          To fit IDs up to ~2.02 billion you'd allocate a <span className="text-white">2-billion-slot</span>{' '}
          array to store maybe a few thousand students. Almost all of it is empty.
        </Callout>
      </div>

      <div className="mt-6" />
      <Callout tone="grape" title="Where this goes">
        <span className="text-white">Hashing keeps this O(1) idea</span> but fixes both problems:
        pre-hashing turns any key into a non-negative integer, and a hash function squeezes that
        integer into a small, reasonable table. Next up →
      </Callout>
    </section>
  )
}
