export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="mx-auto mb-8 flex max-w-4xl items-center gap-3 lg:hidden">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-lime to-grape transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="font-mono text-xs text-lime">{progress}%</span>
    </div>
  )
}
