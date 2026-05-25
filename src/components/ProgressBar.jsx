export default function ProgressBar({ current, total }) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
        <span className="text-acid">TRTI_SCAN</span>
        <span className="text-white/50">
          {current}/{total} · {pct}%
        </span>
      </div>
      <div className="w-full h-2 bg-void-light rounded-full overflow-hidden border border-acid/10">
        <div
          className="h-full progress-fill rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
