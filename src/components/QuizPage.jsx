import { useState } from 'react'
import { QUESTIONS } from '../data/questions.js'
import ProgressBar from './ProgressBar'

export default function QuizPage({ onComplete, onAnswer }) {
  const [current, setCurrent] = useState(0)
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [animKey, setAnimKey] = useState(0)

  const question = QUESTIONS[current]
  const total = QUESTIONS.length

  const handleSelect = (idx) => {
    setSelectedIdx(idx)
    onAnswer(question.options[idx].adds, question.id, idx)

    setTimeout(() => {
      if (current < total - 1) {
        setCurrent(current + 1)
        setSelectedIdx(null)
        setAnimKey((k) => k + 1)
      } else {
        onComplete()
      }
    }, 350)
  }

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 max-w-lg mx-auto relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="doodle-line w-48 h-48 border-acid/8 -top-16 -right-16 rounded-full" />
        <div className="doodle-line w-56 h-56 border-hotpink/6 -bottom-20 -left-20 rounded-full" />
        <div className="absolute top-[25%] right-[5%] w-16 h-0.5 bg-acid/8 rotate-45" />
        <div className="absolute bottom-[30%] left-[8%] w-12 h-0.5 bg-hotpink/8 -rotate-12" />
      </div>

      {/* 进度条 */}
      <div className="mb-8 relative z-10">
        <ProgressBar current={current + 1} total={total} />
      </div>

      {/* 题目卡片 */}
      <div className="flex-1 flex flex-col relative z-10" key={animKey}>
        <div className="animate-slide-up">
          {/* 题号 */}
          <div className="font-mono text-xs text-acid/60 mb-3">
            Q.{String(current + 1).padStart(2, '0')}
          </div>

          {/* 题目 */}
          <h2 className="text-lg sm:text-xl font-medium mb-8 leading-relaxed text-white/90">
            {question.question}
          </h2>

          {/* 选项 */}
          <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={selectedIdx !== null}
                className={`
                  option-btn px-5 py-4 rounded-lg text-sm sm:text-base
                  ${selectedIdx === idx
                    ? '!border-acid !text-acid !bg-acid/10 !shadow-[0_0_20px_rgba(57,255,20,0.15)]'
                    : ''
                  }
                  ${selectedIdx !== null && selectedIdx !== idx ? 'opacity-40' : ''}
                `}
              >
                <span className="font-mono text-acid/50 mr-3 text-xs">
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 底部提示 */}
      <div className="mt-6 text-center text-white/20 text-xs font-mono relative z-10">
        {current + 1} / {total} · 请根据第一反应作答
      </div>
    </div>
  )
}
