import { QuizProvider } from './context/QuizProvider'
import { useQuiz } from './context/QuizContext'
import StartScreen from './components/StartScreen'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'
import './App.css'

function ScreenRouter() {
  const { state } = useQuiz()

  if (state.status === 'playing') {
    return <QuizScreen />
  }

  if (state.status === 'finished') {
    return <ResultScreen />
  }

  return <StartScreen />
}

export default function App() {
  return (
    <QuizProvider>
      <main className="app-shell">
        <div className="app-card">
          <ScreenRouter />
        </div>
        <footer className="app-footer">Viktorina · React + Vite</footer>
      </main>
    </QuizProvider>
  )
}
