import { useEffect, useRef, useState } from 'react'

export function useCount(target) {
  const [value, setValue] = useState(0)
  const previous = useRef(0)

  useEffect(() => {
    const start = previous.current
    const startTime = performance.now()
    let frame

    const step = (time) => {
      const progress = Math.min(1, (time - startTime) / 700)
      const eased = 1 - Math.pow(1 - progress, 3)
      previous.current = start + (target - start) * eased
      setValue(Math.round(previous.current))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}

export function tone(score) {
  if (score >= 70) {
    return { c: 'var(--ok)', bg: 'var(--okbg)', t: 'On track', m: 'Great news — the project is likely to finish on time.' }
  }
  if (score >= 50) {
    return { c: 'var(--warn)', bg: 'var(--warnbg)', t: 'Needs watching', m: 'Getting better, but there is still some risk.' }
  }
  return { c: 'var(--bad)', bg: 'var(--badbg)', t: 'At risk', m: 'The project may finish late. Try the changes below.' }
}
