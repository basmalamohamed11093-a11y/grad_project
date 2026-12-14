import { useState } from 'react'
import { tone, useCount } from '../utils/project'

function Slider({ id, label, max, step = 1, value, hint, displayValue, onChange }) {
  return (
    <div className="slide">
      <div className="row">
        <label htmlFor={id}><b>{label}</b></label>
        <b style={{ color: 'var(--a)' }}>{displayValue}</b>
      </div>
      <input
        id={id}
        type="range"
        min="0"
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="mut small">{hint}</div>
    </div>
  )
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function TryChanges() {
  const [values, setValues] = useState({ d: 2, s: 10, p: 30 })
  const score = Math.min(95, 32 + values.d * 11 + values.s * 2 + Math.round(values.p * .2))
  const status = tone(score)
  const number = useCount(score)
  const early = Math.round((score - 32) * .46)
  const finish = new Date(2026, 10, 18 - early)

  const update = (key) => (value) => setValues((current) => ({ ...current, [key]: value }))

  return (
    <div className="page">
      <div className="top">
        <div>
          <h1>Try changes</h1>
          <p className="mut">Move the sliders to see what could happen. Nothing is saved.</p>
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>What would you change?</h2>
          <Slider
            id="developers"
            label="Add developers"
            max={4}
            value={values.d}
            displayValue={`+${values.d}`}
            hint="More people means more work done each week."
            onChange={update('d')}
          />
          <Slider
            id="requests"
            label="Postpone new requests"
            max={20}
            value={values.s}
            displayValue={`${values.s} tasks`}
            hint="Fewer changes means a steadier plan."
            onChange={update('s')}
          />
          <Slider
            id="reviews"
            label="Faster code reviews"
            max={50}
            step={10}
            value={values.p}
            displayValue={`${values.p}% faster`}
            hint="Reviews now take about 38 hours."
            onChange={update('p')}
          />
          <div style={{ marginTop: 22 }}>
            <button className="btn sec" type="button" onClick={() => setValues({ d: 0, s: 0, p: 0 })}>
              Reset
            </button>
          </div>
        </div>

        <div className="card res">
          <span className="mut">Chance of finishing on time</span>
          <div className="n" style={{ color: status.c }}>{number}%</div>
          <span className="tag" style={{ background: status.bg, color: status.c }}>{status.t}</span>
          <p className="mut small">
            {score > 32 ? `That is ${score - 32} points better than today (32%).` : 'This is where the project is today.'}
          </p>
          <div style={{ background: 'var(--soft)', borderRadius: 12, padding: 16, marginTop: 14 }}>
            <span className="mut small">Likely finish date</span>
            <div className="big">{formatDate(finish)}</div>
            <div className="small" style={{ color: early ? 'var(--ok)' : 'var(--mut)' }}>
              {early ? `${early} days earlier than Nov 18` : 'Same as the Nov 18 target'}
            </div>
          </div>
        </div>
      </div>

      <div className="card mt">
        <h2>Possible finish dates</h2>
        <p className="mut small">Based on 1,000 simulated runs of the project.</p>
        <div className="grid g3" style={{ marginTop: 12 }}>
          {[
            ['Most likely', -7],
            ['Plan for this', 0],
            ['Worst case', 7],
          ].map(([label, offset]) => (
            <div key={label} style={{ background: 'var(--soft)', borderRadius: 12, padding: 14 }}>
              <span className="mut small">{label}</span>
              <div className="big" style={{ fontSize: 20 }}>
                {formatDate(new Date(finish.getTime() + offset * 86400000))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
