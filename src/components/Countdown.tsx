import { useEffect, useState } from 'react'
import { MUHURTHAM_CONFIG } from '../config'

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number; passed: boolean }

function getTimeLeft(): TimeLeft {
  const target = new Date(
    MUHURTHAM_CONFIG.year,
    MUHURTHAM_CONFIG.month - 1,
    MUHURTHAM_CONFIG.day,
    MUHURTHAM_CONFIG.hour,
    MUHURTHAM_CONFIG.minute
  ).getTime()
  const diff = target - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    passed: false,
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft)

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const units: Array<[string, string]> = [
    ['Days', pad(time.days)],
    ['Hours', pad(time.hours)],
    ['Minutes', pad(time.minutes)],
    ['Seconds', pad(time.seconds)],
  ]

  if (time.passed) {
    return <p className="countdown__passed">The auspicious moment has arrived!</p>
  }

  return (
    <div className="countdown" role="timer" aria-live="polite">
      {units.map(([label, value]) => (
        <div key={label} className="countdown__card">
          <span className="countdown__value">{value}</span>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  )
}
