import { useEffect, useState } from 'react'

function getTimeRemaining(targetTimestamp) {
  const diff = targetTimestamp - Date.now()
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0 }
  }

  const totalMinutes = Math.floor(diff / 60000)
  const days = Math.floor(totalMinutes / (60 * 24))
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
  const minutes = totalMinutes % 60

  return { done: false, days, hours, minutes }
}

function Countdown({ targetDate, label }) {
  const targetTimestamp = new Date(targetDate).getTime()
  const [remaining, setRemaining] = useState(() => getTimeRemaining(targetTimestamp))

  useEffect(() => {
    const sync = () => setRemaining(getTimeRemaining(targetTimestamp))
    sync()

    const intervalId = window.setInterval(sync, 10000)
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') sync()
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [targetTimestamp])

  return (
    <div
      className="countdown-card"
      role="timer"
      aria-label={
        remaining.done
          ? `${label} has started`
          : `${remaining.days} days, ${remaining.hours} hours, and ${remaining.minutes} minutes until ${label}`
      }
    >
      <div className="countdown-meta">
        <span className="countdown-eyebrow">Countdown</span>
        <p className="countdown-caption">Until {label}</p>
      </div>

      {remaining.done ? (
        <p className="countdown-live-message">Hackathon day is here!</p>
      ) : (
        <div className="countdown-units" aria-hidden="true">
          <div className="countdown-unit">
            <span className="countdown-value">{remaining.days}</span>
            <span className="countdown-label">{remaining.days === 1 ? 'Day' : 'Days'}</span>
          </div>
          <div className="countdown-unit">
            <span className="countdown-value">{String(remaining.hours).padStart(2, '0')}</span>
            <span className="countdown-label">{remaining.hours === 1 ? 'Hour' : 'Hours'}</span>
          </div>
          <div className="countdown-unit">
            <span className="countdown-value">{String(remaining.minutes).padStart(2, '0')}</span>
            <span className="countdown-label">{remaining.minutes === 1 ? 'Minute' : 'Minutes'}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Countdown
