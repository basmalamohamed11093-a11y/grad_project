import { tone, useCount } from '../utils/project'

export default function Gauge({ score }) {
  const number = useCount(score)
  const status = tone(score)
  const circumference = 2 * Math.PI * 64

  return (
    <div className="gauge" role="img" aria-label={`Chance of finishing on time: ${score} percent`}>
      <svg width="150" height="150" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="64" stroke="var(--soft)" />
        <circle
          className="ring"
          cx="75"
          cy="75"
          r="64"
          stroke={status.c}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
        />
      </svg>
      <b>{number}%</b>
    </div>
  )
}
