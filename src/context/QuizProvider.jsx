import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import { QUESTIONS, QUESTION_TIME, ROUND_SIZE } from '../data/questions'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { QuizContext } from './QuizContext'

const BEST_SCORE_KEY = 'viktorina:bestScore'
const HISTORY_KEY = 'viktorina:history'
const CATEGORY_STATS_KEY = 'viktorina:categoryStats'
const POINTS_PER_ANSWER = 10

function shuffle(items) {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const temporary = copy[index]
    copy[index] = copy[randomIndex]
    copy[randomIndex] = temporary
  }
  return copy
}

function prepareQuestions(pool) {
  return shuffle(pool)
    .slice(0, ROUND_SIZE)
    .map((question) => {
      const options = shuffle(
        question.options.map((text, index) => ({
          text,
          isCorrect: index === question.correctIndex,
        })),
      )

      return {
        ...question,
        options: options.map((option) => option.text),
        correctIndex: options.findIndex((option) => option.isCorrect),
      }
    })
}

function createInitialState() {
  return {
    status: 'idle',
    category: 'all',
    questions: [],
    currentIndex: 0,
    score: 0,
    selectedIndex: null,
    answers: [],
    timeLeft: QUESTION_TIME,
  }
}

function markTimeout(state) {
  const question = state.questions[state.currentIndex]
  return {
    ...state,
    timeLeft: 0,
    selectedIndex: -1,
    answers: [
      ...state.answers,
      { questionId: question.id, selectedIndex: null, correct: false },
    ],
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'START':
      return {
        ...createInitialState(),
        status: 'playing',
        category: action.category,
        questions: action.questions,
        timeLeft: QUESTION_TIME,
      }

    case 'SELECT_ANSWER': {
      if (state.status !== 'playing' || state.selectedIndex !== null) {
        return state
      }

      const question = state.questions[state.currentIndex]
      const isCorrect = action.index === question.correctIndex

      return {
        ...state,
        selectedIndex: action.index,
        score: state.score + (isCorrect ? POINTS_PER_ANSWER : 0),
        answers: [
          ...state.answers,
          { questionId: question.id, selectedIndex: action.index, correct: isCorrect },
        ],
      }
    }

    case 'TICK': {
      if (state.status !== 'playing' || state.selectedIndex !== null) {
        return state
      }

      if (state.timeLeft <= 1) {
        return markTimeout(state)
      }

      return { ...state, timeLeft: state.timeLeft - 1 }
    }

    case 'NEXT': {
      if (state.status !== 'playing' || state.selectedIndex === null) {
        return state
      }

      if (state.currentIndex >= state.questions.length - 1) {
        return { ...state, status: 'finished' }
      }

      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        selectedIndex: null,
        timeLeft: QUESTION_TIME,
      }
    }

    case 'RESTART':
      return createInitialState()

    default:
      return state
  }
}

export function QuizProvider({ children }) {
  const [bestScore, setBestScore] = useLocalStorage(BEST_SCORE_KEY, 0)
  const [history, setHistory] = useLocalStorage(HISTORY_KEY, [])
  const [categoryStats, setCategoryStats] = useLocalStorage(CATEGORY_STATS_KEY, {})
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState)
  const savedResult = useRef(false)

  useEffect(() => {
    if (state.status === 'playing') {
      savedResult.current = false
      return
    }

    if (state.status !== 'finished' || savedResult.current) {
      return
    }

    savedResult.current = true
    const maxScore = state.questions.length * POINTS_PER_ANSWER

    if (state.score > bestScore) {
      setBestScore(state.score)
    }

    setHistory((previous) =>
      [
        {
          id: Date.now(),
          date: new Date().toISOString(),
          score: state.score,
          maxScore,
          category: state.category,
        },
        ...previous,
      ].slice(0, 10),
    )

    const correctCount = state.answers.filter((answer) => answer.correct).length
    const totalCount = state.answers.length

    if (totalCount > 0) {
      setCategoryStats((previous) => {
        const previousStats = previous[state.category] ?? { correct: 0, total: 0 }
        return {
          ...previous,
          [state.category]: {
            correct: previousStats.correct + correctCount,
            total: previousStats.total + totalCount,
          },
        }
      })
    }
  }, [
    state.status,
    state.score,
    state.questions.length,
    state.category,
    state.answers,
    bestScore,
    setBestScore,
    setHistory,
    setCategoryStats,
  ])

  const startQuiz = useCallback((category) => {
    const pool =
      category === 'all'
        ? QUESTIONS
        : QUESTIONS.filter((question) => question.category === category)

    dispatch({ type: 'START', category, questions: prepareQuestions(pool) })
  }, [])

  const value = useMemo(
    () => ({ state, dispatch, startQuiz, bestScore, history, categoryStats }),
    [state, startQuiz, bestScore, history, categoryStats],
  )

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}
