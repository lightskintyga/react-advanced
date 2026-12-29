import { useRef } from 'react'
import type { FocusEvent } from 'react'
import styles from './FocusTracker.module.css'

export const FocusTracker = () => {
  const firstInputRef = useRef<HTMLInputElement>(null)
  const secondInputRef = useRef<HTMLInputElement>(null)
  const focusTransitionsRef = useRef(0)

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    if (!event.relatedTarget) return

    focusTransitionsRef.current += 1
    console.log(`Переходов фокуса: ${focusTransitionsRef.current}`)
  }

  const handleFocusFirst = () => {
    firstInputRef.current?.focus()
  }

  return (
    <div className={styles.container}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="focus-first">
          Первое поле
        </label>
        <input
          id="focus-first"
          ref={firstInputRef}
          className={styles.input}
          type="text"
          onFocus={handleFocus}
          placeholder="Первое поле"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="focus-second">
          Второе поле
        </label>
        <input
          id="focus-second"
          ref={secondInputRef}
          className={styles.input}
          type="text"
          onFocus={handleFocus}
          placeholder="Второе поле"
        />
      </div>

      <button
        type="button"
        className={styles.button}
        onClick={handleFocusFirst}
      >
        Сфокусировать на первом
      </button>
    </div>
  )
}
