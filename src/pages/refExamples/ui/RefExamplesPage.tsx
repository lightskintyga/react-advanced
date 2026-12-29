import {
  ClickTimer,
  DebouncedLogger,
  FocusTracker,
  PreviousInput,
  WebSocketLogger,
} from 'features/refExamples'
import styles from './RefExamplesPage.module.css'

export const RefExamplesPage = () => (
  <main className={styles.page}>
    <h1>useRef: примеры</h1>

    <section className={styles.card} aria-labelledby="click-timer-title">
      <h2 className={styles.title} id="click-timer-title">
        ClickTimer
      </h2>
      <p className={styles.description}>
        Время первого клика и счётчик хранятся в useRef. Откройте консоль
        разработчика, чтобы увидеть разницу во времени и число кликов.
      </p>
      <ClickTimer />
    </section>

    <section className={styles.card} aria-labelledby="previous-input-title">
      <h2 className={styles.title} id="previous-input-title">
        PreviousInput
      </h2>
      <p className={styles.description}>
        Предыдущее значение поля хранится в useRef и обновляется в useEffect.
      </p>
      <PreviousInput />
    </section>

    <section className={styles.card} aria-labelledby="focus-tracker-title">
      <h2 className={styles.title} id="focus-tracker-title">
        FocusTracker
      </h2>
      <p className={styles.description}>
        Кнопка устанавливает фокус на первое поле через ref.current.focus().
        Переходы фокуса между полями считаются в useRef и выводятся в консоль.
      </p>
      <FocusTracker />
    </section>

    <section className={styles.card} aria-labelledby="debounced-logger-title">
      <h2 className={styles.title} id="debounced-logger-title">
        DebouncedLogger
      </h2>
      <p className={styles.description}>
        Текст выводится в консоль через 1 секунду после остановки ввода. Таймер
        хранится в useRef и очищается при каждом изменении.
      </p>
      <DebouncedLogger />
    </section>

    <section className={styles.card} aria-labelledby="websocket-logger-title">
      <h2 className={styles.title} id="websocket-logger-title">
        WebSocketLogger
      </h2>
      <p className={styles.description}>
        WebSocket создаётся один раз при монтировании и хранится в useRef.
        Входящие сообщения выводятся в консоль, соединение закрывается в
        cleanup.
      </p>
      <WebSocketLogger />
    </section>
  </main>
)
