import { useState } from 'react'
import GlitchText from './GlitchText'

export default function HomePage({ onStart }) {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 animate-fade-in relative overflow-hidden">
      {/* 背景装饰涂鸦线条 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="doodle-line w-64 h-64 border-acid/20 -top-20 -left-20 rounded-full" />
        <div className="doodle-line w-48 h-48 border-hotpink/20 top-1/4 -right-16 rounded-full" />
        <div className="doodle-line w-80 h-80 border-cyber/10 -bottom-32 left-1/3 rounded-full" />
        <div className="doodle-line w-36 h-36 border-mold/15 top-2/3 right-1/4 rounded-full" />
        {/* 涂鸦线条 */}
        <div className="absolute top-[15%] left-[10%] w-32 h-0.5 bg-acid/10 rotate-45" />
        <div className="absolute top-[30%] right-[15%] w-24 h-0.5 bg-hotpink/10 -rotate-12" />
        <div className="absolute bottom-[25%] left-[20%] w-20 h-0.5 bg-mold/15 rotate-[30deg]" />
        <div className="absolute top-[60%] right-[25%] w-40 h-0.5 bg-cyber/8 -rotate-[20deg]" />
        <div className="absolute top-[10%] right-[35%] w-16 h-0.5 bg-acid/8 rotate-[60deg]" />
        {/* 涂鸦文字 */}
        <div className="absolute top-[20%] left-[5%] text-acid/[0.04] text-8xl font-black select-none rotate-[-15deg]">TRTI</div>
        <div className="absolute bottom-[15%] right-[5%] text-hotpink/[0.04] text-7xl font-black select-none rotate-[10deg]">同人</div>
        {/* 星星点点 */}
        <div className="absolute top-[12%] left-[25%] w-1 h-1 bg-acid/40 rounded-full animate-pulse-glow" />
        <div className="absolute top-[35%] right-[20%] w-1.5 h-1.5 bg-hotpink/30 rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-[30%] left-[40%] w-1 h-1 bg-cyber/40 rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[55%] right-[10%] w-1 h-1 bg-mold/30 rounded-full animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[45%] left-[15%] w-1.5 h-1.5 bg-acid/25 rounded-full animate-pulse-glow" style={{ animationDelay: '0.8s' }} />
      </div>

      {/* 主内容 */}
      <div className="relative z-10 text-center max-w-lg">
        {/* 顶部标签 */}
        <div className="inline-block border border-acid/30 px-3 py-1 mb-6">
          <span className="font-mono text-xs text-acid tracking-widest animate-pulse-glow">
            [ TRTI_SYSTEM v6.6.6 ]
          </span>
        </div>

        {/* 主标题 */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-2 leading-tight">
          <GlitchText as="span" className="text-acid block">
            同人女
          </GlitchText>
          <span className="text-white block mt-1">
            人格测试
          </span>
        </h1>

        {/* 副标题 */}
        <p className="text-white/40 font-mono text-xs sm:text-sm mb-3 tracking-wider">
          TONG REN NV TYPE INDICATOR
        </p>

        {/* 讽刺描述 */}
        <p className="text-white/50 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
          一个高度不严谨的、基于大量刻板印象和少量真情实感的
          <br />
          赛博同人灵魂鉴定工具。
          <br />
          <span className="text-acid/60 text-xs">* 结果仅供娱乐，当真你就输了。</span>
        </p>

        {/* 怨气值仪表盘 */}
        <div className="mb-8 max-w-xs mx-auto w-full">
          <div className="flex justify-between items-center mb-1.5 text-[10px] font-mono">
            <span className="text-mold-light/60">怨气值 RESENTMENT_LV</span>
            <span className="text-mold-light/40 animate-pulse-glow">MAX</span>
          </div>
          <div className="w-full h-2 bg-void-light rounded-full overflow-hidden border border-mold/20">
            <div
              className="h-full rounded-full"
              style={{
                width: '100%',
                background: 'linear-gradient(90deg, #4a7c3f, #8b9a1a, #b7410e, #ff1493)',
                boxShadow: '0 0 10px rgba(255, 20, 147, 0.3)',
              }}
            />
          </div>
          <p className="text-[10px] text-white/20 font-mono text-center mt-1.5">
            ▸ 怨气已溢出，请立即开始测试释放 ◂
          </p>
        </div>

        {/* 开始按钮 */}
        <button
          onClick={onStart}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className={`
            btn-acid px-10 py-4 text-lg font-bold tracking-widest
            transition-all duration-300
            ${isHovering ? 'animate-shake' : ''}
          `}
        >
          <span className="relative z-10 flex items-center gap-2">
            <span className="text-acid">▶</span>
            开始测试
            <span className="text-acid">▶</span>
          </span>
        </button>

        {/* 底部小字 */}
        <p className="mt-8 text-white/20 text-xs font-mono">
          共 20 题 · 约需 5 分钟 · 不支持退款
        </p>
      </div>

      {/* 底部跑马灯 */}
      <div className="absolute bottom-8 left-0 right-0 overflow-hidden whitespace-nowrap pointer-events-none">
        <div className="inline-block animate-marquee text-acid/10 text-xs font-mono">
          ★ 本测试结果与任何真实人格无关 ★ 如果你认真了请出门左转 ★ TRTI不代表任何学术标准 ★ 同人女万岁 ★
        </div>
      </div>
    </div>
  )
}
