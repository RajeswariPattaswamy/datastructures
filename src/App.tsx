import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SECTIONS } from './lib/content'
import Sidebar from './components/Sidebar'
import ProgressBar from './components/ProgressBar'
import Why from './sections/Why'
import DirectAccess from './sections/DirectAccess'
import WhatIsHashing from './sections/WhatIsHashing'
import DictionaryADT from './sections/DictionaryADT'
import GoodHash from './sections/GoodHash'
import Lab from './sections/Lab'
import Quiz from './sections/Quiz'

const VIEWS: Record<string, () => JSX.Element> = {
  why: Why,
  direct: DirectAccess,
  what: WhatIsHashing,
  dict: DictionaryADT,
  good: GoodHash,
  lab: Lab,
  quiz: Quiz,
}

const STORAGE_KEY = 'hashlab.visited'

export default function App() {
  const [active, setActive] = useState<string>('why')
  const [visited, setVisited] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return new Set(raw ? (JSON.parse(raw) as string[]) : ['why'])
    } catch {
      return new Set(['why'])
    }
  })

  useEffect(() => {
    setVisited((prev) => {
      if (prev.has(active)) return prev
      const next = new Set(prev)
      next.add(active)
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
      } catch {
        /* ignore */
      }
      return next
    })
    document.getElementById('scroll-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [active])

  const index = useMemo(() => SECTIONS.findIndex((s) => s.id === active), [active])
  const View = VIEWS[active]
  const progress = Math.round((visited.size / SECTIONS.length) * 100)

  const go = (dir: -1 | 1) => {
    const next = SECTIONS[index + dir]
    if (next) setActive(next.id)
  }

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar active={active} visited={visited} onSelect={setActive} progress={progress} />

      <main className="flex-1 px-5 pb-24 pt-6 sm:px-8 lg:px-12 lg:pt-12">
        <div id="scroll-top" />
        <ProgressBar progress={progress} />

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="mx-auto max-w-4xl"
          >
            <View />
          </motion.div>
        </AnimatePresence>

        <div className="mx-auto mt-12 flex max-w-4xl items-center justify-between">
          <button className="btn-ghost" onClick={() => go(-1)} disabled={index === 0}>
            ← Back
          </button>
          <span className="font-mono text-xs text-zinc-500">
            {index + 1} / {SECTIONS.length}
          </span>
          <button
            className="btn-lime"
            onClick={() => go(1)}
            disabled={index === SECTIONS.length - 1}
          >
            Next →
          </button>
        </div>
      </main>
    </div>
  )
}
