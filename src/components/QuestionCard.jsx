const LETTERS = ['A', 'B', 'C', 'D']

export default function QuestionCard({ question, selectedIndex, onSelect }) {
  const isAnswered = selectedIndex !== null

  return (
    <div className="question-card">
      <h2 className="question-text">{question.question}</h2>

      <div className="options">
        {question.options.map((option, index) => {
          let stateClass = ''

          if (isAnswered) {
            if (index === question.correctIndex) {
              stateClass = 'option-correct'
            } else if (index === selectedIndex) {
              stateClass = 'option-wrong'
            } else {
              stateClass = 'option-muted'
            }
          }

          return (
            <button
              key={`${question.id}-${index}`}
              type="button"
              className={`option ${stateClass}`}
              onClick={() => onSelect(index)}
              disabled={isAnswered}
            >
              <span className="option-letter">{LETTERS[index]}</span>
              <span className="option-text">{option}</span>
              {isAnswered && index === question.correctIndex && (
                <span className="option-mark">✓</span>
              )}
              {isAnswered && index === selectedIndex && index !== question.correctIndex && (
                <span className="option-mark">✕</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
