import { SectionHeader, Card, Callout, Code } from '../components/ui'

const OPS = [
  { name: 'insert(item)', desc: 'Add an item by key. Overwrites any existing record with the same key.', emoji: '➕' },
  { name: 'delete(item)', desc: 'Remove the item with that key.', emoji: '🗑️' },
  { name: 'search(key)', desc: 'Return the item with the given key (exact match) if it exists.', emoji: '🔍' },
]

const USES = [
  { t: 'Databases', d: 'e.g. Berkeley DB key-value stores', emoji: '🗄️' },
  { t: 'Spell check', d: 'look words up; suggest by tweaking letters & re-checking', emoji: '🔤' },
  { t: 'Compilers', d: 'symbol tables mapping variables → memory addresses', emoji: '⚙️' },
  { t: 'Networking', d: 'routers & port lookups', emoji: '🌐' },
  { t: 'Substring search', d: 'rolling hashes (Rabin–Karp style)', emoji: '🧵' },
  { t: 'Crypto & sync', d: 'file synchronization, hashing for integrity', emoji: '🔐' },
]

export default function DictionaryADT() {
  return (
    <section>
      <SectionHeader
        emoji="📚"
        kicker="the abstraction"
        title="The Dictionary ADT"
        blurb="A hash table is one implementation of a dictionary — a set of items, each with a key, supporting insert, delete, and membership tests. It's everywhere in CS."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {OPS.map((o) => (
          <Card key={o.name} className="!p-5">
            <div className="mb-2 text-2xl">{o.emoji}</div>
            <p className="mb-1 font-mono text-sm font-bold text-lime">{o.name}</p>
            <p className="text-sm leading-relaxed text-zinc-400">{o.desc}</p>
          </Card>
        ))}
      </div>

      <Callout tone="sky" title="Built into basically every language">
        Python <Code>dict</Code>, Java <Code>HashMap</Code> / <Code>HashTable</Code> /{' '}
        <Code>LinkedHashMap</Code>, JS <Code>Map</Code> &amp; objects, C++{' '}
        <Code>unordered_map</Code>, C# <Code>Dictionary</Code>… In Java, <Code>Dictionary</Code> is
        an abstract class implemented by those concrete classes.
      </Callout>

      <p className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        Where dictionaries show up
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {USES.map((u) => (
          <div key={u.t} className="rounded-2xl border border-line bg-white/[0.02] p-4">
            <div className="mb-1 flex items-center gap-2">
              <span>{u.emoji}</span>
              <span className="text-sm font-semibold text-zinc-200">{u.t}</span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-500">{u.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
