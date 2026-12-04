import { useEffect } from 'react'
import { QUESTION_TIME } from '../data/questions'
import { useQuiz } from '../context/QuizContext'
import ProgressBar from './ProgressBar'
import Timer from './Timer'
import QuestionCard from './QuestionCard'

export default function QuizScreen() {
  const { state, dispatch } = useQuiz()
  const { questions, currentIndex, selectedIndex, timeLeft, score } = state
  const question = questions[currentIndex]
  const isAnswered = selectedIndex !== null
  const isLast = currentIndex === questions.length - 1

  useEffect(() => {
    if (isAnswered) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      dispatch({ type: 'TICK' })
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [dispatch, isAnswered, currentIndex])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (isAnswered) {
        if (event.key === 'Enter') {
          dispatch({ type: 'NEXT' })
        }
        return
      }

      const index = Number(event.key) - 1
      if (index >= 0 && index < question.options.length) {
        dispatch({ type: 'SELECT_ANSWER', index })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [dispatch, isAnswered, currentIndex, question.options.length])

  const isCorrect = selectedIndex === question.correctIndex

  return (
    <section className="screen quiz-screen">
      <header className="quiz-topbar">
        <div className="quiz-meta">
          <span className="pill">
            Savol {currentIndex + 1} / {questions.length}
          </span>
          <span className="pill pill-score">⭐ {score} ball</span>
        </div>
        <Timer timeLeft={timeLeft} total={QUESTION_TIME} />
      </header>

      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <QuestionCard
        question={question}
        selectedIndex={selectedIndex}
        onSelect={(index) => dispatch({ type: 'SELECT_ANSWER', index })}
      />

      {isAnswered && (
        <div className={`feedback ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
          <p className="feedback-title">
            {isCorrect
              ? '✅ To‘g‘ri javob!'
              : selectedIndex === -1
                ? '⏰ Vaqt tugadi!'
                : '❌ Noto‘g‘ri javob'}
          </p>
          <p className="feedback-text">{question.explanation}</p>
        </div>
      )}

      <button
        type="button"
        className="btn btn-primary next-btn"
        onClick={() => dispatch({ type: 'NEXT' })}
        disabled={!isAnswered}
      >
        {isLast ? 'Natijani ko‘rish' : 'Keyingi savol'} →
      </button>
    </section>
  )
}
