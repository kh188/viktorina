export default function Timer({ timeLeft, total }) {
  const percent = Math.max(0, Math.min(100, (timeLeft / total) * 100))
  const isDanger = timeLeft <= 5

  return (
    <div className={`timer ${isDanger ? 'timer-danger' : ''}`}>
      <div className="timer-head">
        <span>⏱</span>
        <strong>{timeLeft}s</strong>
      </div>
      <div className="timer-track">
        <div className="timer-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
