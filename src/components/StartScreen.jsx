import { CATEGORIES, QUESTION_TIME, ROUND_SIZE, getCategoryLabel } from '../data/questions'
import { useQuiz } from '../context/QuizContext'

function formatDate(value) {
  return new Date(value).toLocaleDateString('uz-UZ', {
    day: '2-digit',
    month: '2-digit',
  })
}

export default function StartScreen() {
  const { startQuiz, bestScore, history, categoryStats } = useQuiz()

  const statsRows = CATEGORIES.map((category) => {
    const stats = categoryStats[category.id]
    if (!stats || stats.total === 0) {
      return null
    }
    return {
      id: category.id,
      label: category.label,
      emoji: category.emoji,
      correct: stats.correct,
      total: stats.total,
      percent: Math.round((stats.correct / stats.total) * 100),
    }
  }).filter(Boolean)

  return (
    <section className="screen start-screen">
      <span className="brand-badge">🎯 Viktorina o'yini</span>

      <h1 className="hero-title">
        Bilimingizni <span>sinab ko'ring</span>
      </h1>

      <p className="hero-subtitle">
        {ROUND_SIZE} ta savol, har biriga {QUESTION_TIME} soniya. To'g'ri javob uchun 10 ball.
        Kategoriyani tanlang va boshlang.
      </p>

      <div className="best-banner">
        <span>🏆 Eng yaxshi natija</span>
        <strong>{bestScore} ball</strong>
      </div>

      <div className="category-grid">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className="category-card"
            onClick={() => startQuiz(category.id)}
          >
            <span className="category-emoji">{category.emoji}</span>
            <span className="category-label">{category.label}</span>
          </button>
        ))}
      </div>

      {statsRows.length > 0 && (
        <div className="category-stats">
          <h2 className="history-title">Kategoriyalar bo'yicha statistika</h2>
          <ul className="stats-list">
            {statsRows.map((row) => (
              <li key={row.id}>
                <span className="stats-name">
                  <span aria-hidden="true">{row.emoji}</span> {row.label}
                </span>
                <span className="stats-track">
                  <span className="stats-fill" style={{ width: `${row.percent}%` }} />
                </span>
                <strong>
                  {row.correct} / {row.total}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      )}

      {history.length > 0 && (
        <div className="history">
          <h2 className="history-title">So'nggi o'yinlar</h2>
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
