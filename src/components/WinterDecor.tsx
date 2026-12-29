import { Snowflake } from 'lucide-react'
import type { CSSProperties } from 'react'

const flakes = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  size: `${2 + (index % 4)}px`,
  duration: `${15 + (index % 8) * 2}s`,
  delay: `${-((index * 7) % 31)}s`,
  drift: `${index % 2 === 0 ? 1 : -1}${2 + (index % 5)}vw`,
}))

export default function WinterDecor() {
  return (
    <div className="winter-decor" aria-hidden="true">
      <div className="snowfall">
        {flakes.map((flake, index) => (
          <span
            className="snowflake"
            key={index}
            style={{
              '--snow-left': flake.left,
              '--snow-size': flake.size,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
              '--snow-drift': flake.drift,
            } as CSSProperties}
          />
        ))}
      </div>
      <Snowflake className="winter-mark winter-mark-one" size={27} strokeWidth={1} />
      <Snowflake className="winter-mark winter-mark-two" size={19} strokeWidth={1} />
    </div>
  )
}
