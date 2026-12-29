import { useRef } from 'react'
import styles from './ClickTimer.module.css'

interface ClickData {
  startTime: number | null
  clickCount: number
}

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  })

  const handleClick = () => {
    const now = Date.now()

    if (clickDataRef.current.startTime === null) {
      clickDataRef.current.startTime = now
    }

    clickDataRef.current.clickCount += 1

    const elapsed = now - clickDataRef.current.startTime

    console.log(
      `Кликов: ${clickDataRef.current.clickCount}, с первого клика прошло ${elapsed} мс`
    )
  }

  return (
    <button type="button" className={styles.button} onClick={handleClick}>
      Кликнуть
    </button>
  )
}
