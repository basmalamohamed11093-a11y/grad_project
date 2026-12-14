import { useEffect, useState } from 'react'

export function Bar({ pct, color }) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const timeout = setTimeout(() => setWidth(pct), 80)
    return () => clearTimeout(timeout)
  }, [pct])

  return (
    <div className="bar">
      <i style={{ width: `${width}%`, background: color }} />
    </div>
  )
}

export function Switch({ on, set, label }) {
  return (
    <button
      type="button"
      className="sw"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => set(!on)}
    />
  )
}
