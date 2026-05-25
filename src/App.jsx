import { useState, useCallback, useRef } from 'react'
import HomePage from './components/HomePage'
import QuizPage from './components/QuizPage'
import ResultPage from './components/ResultPage'
import { calculateResult } from './utils/calculateResult.js'

function useQuiz() {
  const [page, setPage] = useState('home')
  const [result, setResult] = useState(null)
  const scoresRef = useRef(
    Object.fromEntries(
      ['Ne', 'Ni', 'Se', 'Si', 'Te', 'Ti', 'Fe', 'Fi'].map((k) => [k, 0])
    )
  )
  const q5AnswerRef = useRef(-1)

  const startQuiz = useCallback(() => {
    scoresRef.current = Object.fromEntries(
      ['Ne', 'Ni', 'Se', 'Si', 'Te', 'Ti', 'Fe', 'Fi'].map((k) => [k, 0])
    )
    q5AnswerRef.current = -1
    setResult(null)
    setPage('quiz')
  }, [])

  const handleAnswer = useCallback((adds, questionId, optionIndex) => {
    if (Array.isArray(adds)) {
      adds.forEach((dim) => {
        scoresRef.current[dim] = (scoresRef.current[dim] || 0) + 1
      })
    }
    // 追踪Q5的答案
    if (questionId === 5) {
      q5AnswerRef.current = optionIndex
    }
  }, [])

  const completeQuiz = useCallback(() => {
    const r = calculateResult({ ...scoresRef.current }, q5AnswerRef.current)
    setResult(r)
    setPage('result')
  }, [])

  const restart = useCallback(() => {
    setPage('home')
    setResult(null)
  }, [])

  return { page, result, startQuiz, handleAnswer, completeQuiz, restart }
}

export default function App() {
  const { page, result, startQuiz, handleAnswer, completeQuiz, restart } = useQuiz()

  return (
    <div className="noise-overlay grid-bg relative min-h-screen">
      <div className="scanlines" />

      {page === 'home' && <HomePage onStart={startQuiz} />}
      {page === 'quiz' && (
        <QuizPage
          onAnswer={handleAnswer}
          onComplete={completeQuiz}
        />
      )}
      {page === 'result' && result && (
        <ResultPage result={result} onRestart={restart} />
      )}
    </div>
  )
}
