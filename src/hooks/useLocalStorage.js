import { useCallback, useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw === null ? initialValue : JSON.parse(raw)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      return undefined
    }
    return undefined
  }, [key, value])

  const setStoredValue = useCallback((nextValue) => {
    setValue((previousValue) =>
      typeof nextValue === 'function' ? nextValue(previousValue) : nextValue,
    )
  }, [])

  return [value, setStoredValue]
}
