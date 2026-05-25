import { useState } from 'react'
import GlitchText from './GlitchText'
import DimensionChart from './DimensionChart'
import SharePoster from './SharePoster'

export default function ResultPage({ result, onRestart }) {
  const [showPoster, setShowPoster] = useState(false)
  const { type, dimensionScores, maxScore } = result

  return (
    <div className="min-h-screen px-4 py-6 max-w-lg mx-auto animate-fade-in relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="doodle-line w-56 h-56 border-acid/10 -top-16 right-[10%] rounded-full" />
        <div className="doodle-line w-40 h-40 border-hotpink/8 top-1/2 -left-16 rounded-full" />
        <div className="doodle-line w-64 h-64 border-cyber/6 -bottom-24 right-[5%] rounded-full" />
        <div className="absolute top-[8%] left-[8%] w-20 h-0.5 bg-acid/10 rotate-[25deg]" />
        <div className="absolute top-[40%] right-[5%] w-14 h-0.5 bg-hotpink/10 -rotate-[18deg]" />
        {/* 庆祝粒子 */}
        <div className="absolute top-[5%] right-[15%] w-1 h-1 bg-acid/50 rounded-full animate-float" />
        <div className="absolute top-[15%] left-[12%] w-1.5 h-1.5 bg-hotpink/40 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[25%] right-[25%] w-1 h-1 bg-cyber/50 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[20%] left-[20%] w-1 h-1 bg-acid/40 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[35%] right-[18%] w-1.5 h-1.5 bg-hotpink/35 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* 顶部标签 */}
      <div className="text-center mb-6 relative z-10">
        <div className="inline-block border border-acid/30 px-3 py-1 mb-4">
          <span className="font-mono text-xs text-acid tracking-widest">
            [ 鉴定完成 · RESULT ]
          </span>
        </div>
      </div>

      {/* 人格类型卡片 */}
      <div className="card-neon rounded-xl p-6 mb-6 animate-slide-up relative z-10">
        {/* 类型代码（大） */}
        <div className="text-center mb-2">
          <GlitchText as="div" className="text-5xl sm:text-6xl font-black text-hotpink">
            {type.code}
          </GlitchText>
        </div>

        {/* 类型名称 */}
        <h1 className="text-3xl sm:text-4xl font-black text-center text-white mb-1">
          {type.name}
        </h1>

        {/* 副标题 */}
        <p className="text-center text-white/50 text-sm mb-4">
          {type.subtitle}
        </p>

        {/* 金句 */}
        <div className="border-l-2 border-acid pl-4 py-2 my-4">
          <p className="text-acid text-sm sm:text-base italic leading-relaxed">
            "{type.quote}"
          </p>
        </div>

        {/* 标签 */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {type.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs border border-white/10 px-2 py-1 rounded font-mono text-white/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 解读文案 */}
      <div className="card-neon rounded-xl p-5 mb-6 animate-slide-up">
        <h3 className="font-mono text-xs text-acid/60 mb-4 tracking-wider">
          ▸ 灵魂深度扫描 ◂
        </h3>
        <div className="space-y-4">
          {type.descriptions.map((desc, i) => (
            <p key={i} className="text-sm text-white/70 leading-relaxed">
              {desc}
            </p>
          ))}
        </div>
      </div>

      {/* 八维度评分 */}
      <div className="card-neon rounded-xl p-5 mb-6 animate-slide-up">
        <DimensionChart scores={dimensionScores} maxScore={maxScore} />
      </div>

      {/* 操作按钮 */}
      <div className="space-y-3 safe-bottom relative z-10">
        <button
          onClick={() => setShowPoster(true)}
          className="btn-acid w-full py-3.5 text-base font-bold tracking-widest"
        >
          📸 生成分享海报
        </button>

        <button
          onClick={onRestart}
          className="w-full py-3 text-sm text-white/30 hover:text-white/60 transition-colors font-mono tracking-wider border border-white/5 hover:border-white/20"
        >
          ↻ 再测一次
        </button>
      </div>

      {/* 分享海报弹窗 */}
      {showPoster && (
        <SharePoster
          result={result}
          onClose={() => setShowPoster(false)}
        />
      )}
    </div>
  )
}
