import { useCallback, useEffect, useRef, useState } from 'react'

export const useTimer = (duration: number, start: boolean) => {
  const [count, setCount] = useState(duration)
  const intervalIdRef = useRef<NodeJS.Timeout>()

  const startTimer = useCallback(() => {
    setCount(duration)
  }, [duration])

  const stopTimer = () => {
    if (intervalIdRef.current) clearInterval(intervalIdRef.current)
  }

  useEffect(() => {
    !!start && startTimer()
  }, [start, startTimer])

  useEffect(() => {
    if (!start) return
    if (count === duration) {
      stopTimer()
      intervalIdRef.current = setInterval(timer, 1000)
    }
    if (count < 1 && intervalIdRef.current) stopTimer()
  }, [count, start, duration])

  const timer = () => {
    setCount((st) => st - 1)
  }

  return { count, startTimer, stopTimer }
}
