import { useEffect, useRef } from 'react'
import type { ChangeEvent } from 'react'
import styles from './DebouncedLogger.module.css'

const DEBOUNCE_DELAY = 1000

export const DebouncedLogger = () => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      console.log('Введённый текст:', value)
      timeoutRef.current = null
    }, DEBOUNCE_DELAY)
  }

  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor="debounced-input">
        Введите текст
      </label>
      <input
        id="debounced-input"
        className={styles.input}
        type="text"
        onChange={handleChange}
        placeholder="Печатайте: лог появится через секунду"
      />
    </div>
  )
}
