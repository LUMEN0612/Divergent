import { useRef, useEffect, useState } from 'react'
import { drawPoster } from '../utils/posterGen.js'
import { generateShareText } from '../utils/calculateResult.js'

export default function SharePoster({ result, onClose }) {
  const canvasRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const [posterReady, setPosterReady] = useState(false)

  useEffect(() => {
    if (canvasRef.current && result) {
      drawPoster(canvasRef.current, result)
      setPosterReady(true)
    }
  }, [result])

  const handleCopy = async () => {
    const text = generateShareText(result)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSave = () => {
    if (!canvasRef.current) return
    const link = document.createElement('a')
    link.download = `TRTI_${result.type.code}.png`
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="fixed inset-0 z-50 poster-overlay flex items-center justify-center p-4 animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-void-card border border-acid/30 rounded-lg p-4 max-w-sm w-full animate-slide-up max-h-[90vh] overflow-y-auto">
        {/* 关闭按钮 */}
        <div className="flex justify-between items-center mb-3">
          <span className="font-mono text-xs text-acid">POSTER_EXPORT</span>
          <button onClick={onClose} className="text-white/40 hover:text-white text-xl leading-none">&times;</button>
        </div>

        {/* Canvas 海报预览 */}
        <div className="rounded overflow-hidden border border-white/10 mb-3">
          <canvas
            ref={canvasRef}
            className="w-full h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="btn-acid flex-1 py-2.5 text-sm font-bold tracking-wider"
          >
            💾 保存海报
          </button>
          <button
            onClick={handleCopy}
            className={`flex-1 py-2.5 text-sm font-bold tracking-wider border transition-all duration-300 ${
              copied
                ? 'border-acid text-acid bg-acid/10'
                : 'btn-hotpink'
            }`}
          >
            {copied ? '✓ 已复制' : '📋 复制文案'}
          </button>
        </div>

        <p className="text-white/20 text-xs text-center mt-3 font-mono">
          长按海报可保存到相册 · 朋友圈见
        </p>
      </div>
    </div>
  )
}
