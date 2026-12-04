import { getCategoryLabel } from '../data/questions'
import { useQuiz } from '../context/QuizContext'

function getVerdict(percent) {
  if (percent === 100) {
    return {
      emoji: '🏆',
      title: 'Mukammal natija!',
      text: "Barcha savollarga to'g'ri javob berdingiz. Ajoyib!",
    }
  }
  if (percent >= 80) {
    return {
      emoji: '🌟',
      title: 'Zo‘r natija!',
      text: "Bilimlaringiz mustahkam. Yana bir urinishda mukammal bo'ladi.",
    }
  }
  if (percent >= 60) {
    return {
      emoji: '👍',
      title: 'Yaxshi natija!',
      text: "Ko'p savollarni bildingiz. Takrorlash bilan yanada yaxshilanadi.",
    }
  }
  if (percent >= 40) {
    return {
      emoji: '💪',
      title: 'Yomon emas!',
      text: "Boshlanish yaxshi. Mashq qilishda davom eting.",
    }
  }
  return {
    emoji: '📚',
    title: 'Boshlanish!',
    text: "Mavzularni takrorlab, yana urinib ko'ring. Har bir urinish o'rgatadi.",
  }
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('uz-UZ', {
    day: '2-digit',
    month: '2-digit',
  })
}

export default function ResultScreen() {
  const { state, dispatch, startQuiz, bestScore, history } = useQuiz()
  const maxScore = state.questions.length * 10
  const percent = maxScore === 0 ? 0 : Math.round((state.score / maxScore) * 100)
  const correctCount = state.answers.filter((answer) => answer.correct).length
  const verdict = getVerdict(percent)

  return (
    <section className="screen result-screen">
      <div className="result-emoji">{verdict.emoji}</div>
      <h1 className="result-title">{verdict.title}</h1>
      <p className="result-subtitle">{verdict.text}</p>

      <div className="score-ring" style={{ '--percent': `${percent}%` }}>
        <span className="score-value">{state.score}</span>
        <span className="score-max">/ {maxScore} ball</span>
      </div>

      <div className="result-stats">
        <div>
          <strong>{correctCount}</strong>
          <span>To‘g‘ri</span>
        </div>
        <div>
          <strong>{state.questions.length - correctCount}</strong>
          <span>Noto‘g‘ri</span>
        </div>
        <div>
          <strong>{percent}%</strong>
          <span>Natija</span>
        </div>
        <div>
          <strong>{bestScore}</strong>
          <span>Rekord</span>
        </div>
      </div>

      <p className="result-category">Kategoriya: {getCategoryLabel(state.category)}</p>

      <div className="result-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => startQuiz(state.category)}
        >
          Yana o‘ynash
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => dispatch({ type: 'RESTART' })}
        >
          Bosh sahifa
        </button>
      </div>

      {history.length > 1 && (
        <div className="history">
          <h2 className="history-title">So‘nggi o‘yinlar</h2>
          <ul className="history-list">
            {history.slice(0, 5).map((item) => (
              <li key={item.id}>
                <span>{getCategoryLabel(item.category)}</span>
                <span>{formatDate(item.date)}</span>
                <strong>
                  {item.score} / {item.maxScore}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
