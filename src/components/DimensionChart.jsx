import { DIMENSIONS, DIMENSION_ORDER } from '../data/dimensions.js'

export default function DimensionChart({ scores, maxScore }) {
  const max = maxScore || Math.max(...Object.values(scores), 1)

  return (
    <div className="w-full">
      <h3 className="font-mono text-xs text-acid/60 mb-4 text-center tracking-wider">
        ▸ 八维度雷达扫描 ◂
      </h3>
      <div className="space-y-2.5">
        {DIMENSION_ORDER.map((key) => {
          const dim = DIMENSIONS[key]
          const raw = scores[key] || 0
          const pct = Math.round((raw / max) * 100)

          return (
            <div key={key} className="flex items-center gap-2.5 group">
              {/* 维度名 */}
              <div className="w-20 sm:w-24 flex-shrink-0 text-right">
                <div className="text-xs sm:text-sm text-white/80 font-medium leading-tight">
                  {dim.name}
                </div>
                <div className="text-[10px] text-white/30 leading-tight">
                  {dim.parodyOf}
                </div>
              </div>

              {/* 进度条 */}
              <div className="flex-1 h-5 bg-void-light rounded-sm overflow-hidden border border-white/5 relative">
                <div
                  className="h-full rounded-sm bar-animate relative"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: dim.color,
                    boxShadow: `0 0 8px ${dim.color}40`,
                  }}
                >
                  {/* 扫描线效果 */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>

                {/* 网格覆盖 */}
                <div className="absolute inset-0 grid grid-cols-10 pointer-events-none">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="border-r border-white/5 h-full" />
                  ))}
                </div>
              </div>

              {/* 分数 */}
              <div className="flex-shrink-0 w-10 text-right">
                <span
                  className="font-mono text-sm font-bold"
                  style={{ color: dim.color }}
                >
                  {raw}
                </span>
              </div>

              {/* hover 提示 */}
              <div className="hidden group-hover:block absolute right-0 -top-8 bg-void-card border border-acid/30 px-2 py-1 rounded text-xs text-white/70 whitespace-nowrap z-10">
                {dim.desc}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
