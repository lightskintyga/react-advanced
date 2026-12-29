import { useEffect, useRef, useState } from 'react'
import styles from './PreviousInput.module.css'

export const PreviousInput = () => {
  const [value, setValue] = useState('')
  const previousValueRef = useRef('')
  const previousTextRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (previousTextRef.current) {
      previousTextRef.current.textContent =
        previousValueRef.current || 'пока нет'
    }

    previousValueRef.current = value
  }, [value])

  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor="previous-input">
        Введите текст
      </label>
      <input
        id="previous-input"
        className={styles.input}
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Начните вводить..."
      />
      <p className={styles.previous} aria-live="polite">
        Предыдущее значение: <span ref={previousTextRef}>пока нет</span>
      </p>
    </div>
  )
}
