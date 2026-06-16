import type { ReactNode } from 'react'

export function SectionHeader({
  emoji,
  kicker,
  title,
  blurb,
}: {
  emoji: string
  kicker: string
  title: string
  blurb: string
}) {
  return (
    <header className="mb-8">
      <span className="chip mb-4">
        <span>{emoji}</span> {kicker}
      </span>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">{blurb}</p>
    </header>
  )
}

export function Callout({
  tone = 'grape',
  title,
  children,
}: {
  tone?: 'grape' | 'lime' | 'coral' | 'sky'
  title: string
  children: ReactNode
}) {
  const map: Record<string, string> = {
    grape: 'border-grape/40 bg-grape/10',
    lime: 'border-lime/40 bg-lime/10',
    coral: 'border-coral/40 bg-coral/10',
    sky: 'border-sky/40 bg-sky/10',
  }
  return (
    <div className={`rounded-2xl border p-4 ${map[tone]}`}>
      <p className="mb-1 text-sm font-bold text-white">{title}</p>
      <div className="text-sm leading-relaxed text-zinc-300">{children}</div>
    </div>
  )
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[0.85em] text-lime">
      {children}
    </code>
  )
}

export function Formula({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 overflow-x-auto rounded-2xl border border-line bg-black/40 px-5 py-4 text-center font-mono text-lg text-zinc-100">
      {children}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card p-5 sm:p-6 ${className}`}>{children}</div>
}
