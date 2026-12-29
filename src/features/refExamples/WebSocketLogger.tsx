import { useEffect, useRef } from 'react'
import styles from './WebSocketLogger.module.css'

const WS_URL = 'wss://echo.websocket.org'

export const WebSocketLogger = () => {
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const socket = new WebSocket(WS_URL)
    socketRef.current = socket

    socket.onmessage = (event) => {
      console.log('Сообщение из WebSocket:', event.data)
    }

    return () => {
      socketRef.current?.close()
      socketRef.current = null
    }
  }, [])

  const handleSend = () => {
    const socket = socketRef.current

    if (socket?.readyState === WebSocket.OPEN) {
      socket.send('Тестовое сообщение')
    }
  }

  return (
    <div className={styles.container}>
      <p className={styles.hint}>
        Соединение открывается при монтировании. Входящие сообщения выводятся в
        консоль.
      </p>
      <button type="button" className={styles.button} onClick={handleSend}>
        Отправить тестовое сообщение
      </button>
    </div>
  )
}
