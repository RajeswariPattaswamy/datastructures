import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { QUIZ } from '../lib/content'
import { SectionHeader, Card } from '../components/ui'

export default function Quiz() {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<boolean[]>(() => QUIZ.map(() => false))
  const [done, setDone] = useState(false)

  const q = QUIZ[i]
  const total = QUIZ.length
  const allDone = useMemo(() => answered.every(Boolean), [answered])

  const choose = (idx: number) => {
    if (picked !== null) return
    setPicked(idx)
    if (idx === q.answer && !answered[i]) setScore((s) => s + 1)
    setAnswered((a) => {
      const next = [...a]
      next[i] = true
      return next
    })
  }

  const next = () => {
    if (i + 1 >= total) {
      setDone(true)
      return
    }
    setI((x) => x + 1)
    setPicked(null)
  }

  const restart = () => {
    setI(0)
    setPicked(null)
    setScore(0)
    setAnswered(QUIZ.map(() => false))
    setDone(false)
  }

  if (done) {
    const pct = Math.round((score / total) * 100)
    const msg =
      pct === 100 ? 'Flawless. You actually get hashing now. 🧠'
        : pct >= 70 ? 'Solid. A quick review of the misses and you\u2019re set. 💪'
          : 'Good start — rerun the Lab and try again. You got this. 🔁'
    return (
      <section>
        <SectionHeader emoji="🎯" kicker="quiz" title="Results" blurb="Here's how you did." />
        <Card className="text-center">
          <p className="mb-2 font-mono text-6xl font-black text-lime">{pct}%</p>
          <p className="mb-1 text-lg font-semibold text-white">
            {score} / {total} correct
          </p>
          <p className="mb-6 text-sm text-zinc-400">{msg}</p>
          <button className="btn-lime mx-auto" onClick={restart}>
            ↺ Retake quiz
          </button>
        </Card>
      </section>
    )
  }

  return (
    <section>
      <SectionHeader
        emoji="🎯"
        kicker="quiz"
        title="Lock it in"
        blurb="Ten quick checks straight from the lecture. Pick an answer to see why it's right."
      />

      <div className="mb-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-lime to-grape transition-all"
            style={{ width: `${((i + (picked !== null ? 1 : 0)) / total) * 100}%` }}
          />
        </div>
        <span className="font-mono text-xs text-zinc-400">
          {i + 1}/{total}
        </span>
        <span className="font-mono text-xs text-lime">★ {score}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card>
            <p className="mb-5 text-lg font-semibold leading-snug text-white">{q.q}</p>
            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const isAnswer = idx === q.answer
                const isPicked = idx === picked
                let cls = 'border-line bg-white/[0.02] hover:bg-white/[0.06] text-zinc-200'
                if (picked !== null) {
                  if (isAnswer) cls = 'border-lime/60 bg-lime/15 text-white'
                  else if (isPicked) cls = 'border-coral/60 bg-coral/15 text-white'
                  else cls = 'border-line bg-white/[0.02] text-zinc-500'
                }
                return (
                  <button
                    key={idx}
                    onClick={() => choose(idx)}
                    disabled={picked !== null}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${cls}`}
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-line font-mono text-xs">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {picked !== null && isAnswer && <span className="text-lime">✓</span>}
                    {picked !== null && isPicked && !isAnswer && <span className="text-coral">✕</span>}
                  </button>
                )
              })}
            </div>

            <AnimatePresence>
              {picked !== null && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 overflow-hidden"
                >
                  <div className="rounded-2xl border border-grape/40 bg-grape/10 p-4 text-sm leading-relaxed text-zinc-200">
                    <span className="font-bold text-white">
                      {picked === q.answer ? 'Correct — ' : 'Not quite — '}
                    </span>
                    {q.explain}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button className="btn-lime" onClick={next}>
                      {i + 1 >= total ? 'See results →' : 'Next question →'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      </AnimatePresence>

      {allDone && !done && (
        <p className="mt-4 text-center text-xs text-zinc-500">
          You've answered them all — finish the last one to see your score.
        </p>
      )}
    </section>
  )
}
