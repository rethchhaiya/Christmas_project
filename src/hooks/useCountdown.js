import { useEffect, useState } from 'react'

function getChristmasTarget() {
  const now = new Date()
  const year = now.getFullYear()
  const endOfChristmas = new Date(year, 11, 25, 23, 59, 59)

  if (now > endOfChristmas) {
    return new Date(year + 1, 11, 25, 0, 0, 0)
  }

  return new Date(year, 11, 25, 0, 0, 0)
}

export function useCountdown() {
  const [target] = useState(getChristmasTarget)
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, target.getTime() - Date.now()),
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, target.getTime() - Date.now()))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [target])

  const totalSeconds = Math.floor(remaining / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const isChristmas = remaining === 0

  return { days, hours, minutes, seconds, isChristmas }
}
