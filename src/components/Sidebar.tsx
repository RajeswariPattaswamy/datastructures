import { SECTIONS } from '../lib/content'

interface Props {
  active: string
  visited: Set<string>
  progress: number
  onSelect: (id: string) => void
}

export default function Sidebar({ active, visited, progress, onSelect }: Props) {
  return (
    <aside className="sticky top-0 z-20 border-b border-line bg-ink/80 backdrop-blur lg:h-screen lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-5 py-4 lg:flex-col lg:items-stretch lg:gap-6 lg:py-7">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime font-black text-ink">
              #
            </span>
            <div>
              <h1 className="text-lg font-extrabold leading-none tracking-tight">HashLab</h1>
              <p className="text-[0.7rem] text-zinc-500">master hashing · CS3345</p>
            </div>
          </div>

          <div className="mt-4 hidden lg:block">
            <div className="mb-1 flex items-center justify-between text-[0.7rem] text-zinc-400">
              <span>your progress</span>
              <span className="font-mono text-lime">{progress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime to-grape transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* nav */}
        <nav className="flex gap-1.5 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
          {SECTIONS.map((s, i) => {
            const isActive = s.id === active
            const isDone = visited.has(s.id) && !isActive
            return (
              <button
                key={s.id}
                onClick={() => onSelect(s.id)}
                className={[
                  'group flex shrink-0 items-center gap-2.5 rounded-2xl px-3 py-2 text-left text-sm font-medium transition',
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200',
                ].join(' ')}
              >
                <span className="text-base">{s.emoji}</span>
                <span className="whitespace-nowrap lg:flex-1">{s.label}</span>
                <span
                  className={[
                    'hidden h-1.5 w-1.5 rounded-full lg:block',
                    isActive ? 'bg-lime' : isDone ? 'bg-grape/70' : 'bg-transparent',
                  ].join(' ')}
                />
                <span className="font-mono text-[0.65rem] text-zinc-600 lg:hidden">{i + 1}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
