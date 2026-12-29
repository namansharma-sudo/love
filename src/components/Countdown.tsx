import { useEffect, useState } from 'react'
import { CalendarDays, Clock3 } from 'lucide-react'
import { loveConfig } from '../config'

export default function Countdown() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timerId)
  }, [])

  const metAt = new Date(`${loveConfig.metDate}T00:00:00`)
  const elapsed = Math.max(0, now.getTime() - metAt.getTime())
  const units = [
    { label: 'Days together', value: Math.floor(elapsed / 86_400_000) },
    { label: 'Hours', value: Math.floor((elapsed / 3_600_000) % 24) },
    { label: 'Minutes', value: Math.floor((elapsed / 60_000) % 60) },
    { label: 'Seconds', value: Math.floor((elapsed / 1000) % 60) },
  ]
  const dateLabel = metAt.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <section className="countdown-section" aria-labelledby="countdown-title">
      <div className="countdown-copy">
        <span className="overline"><CalendarDays size={15} /> OUR FIRST DAY</span>
        <h2 id="countdown-title">Since the day<br /><em>we met.</em></h2>
        <p>Every second since {dateLabel}, counted together.</p>
      </div>
      <div className="countdown-display" aria-live="polite">
        <div className="countdown-units">
          {units.map(({ label, value }) => (
            <div className="countdown-unit" key={label}>
              <strong>{String(value).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <p className="countdown-target"><Clock3 size={14} /> Counting up from {dateLabel}</p>
      </div>
    </section>
  )
}
