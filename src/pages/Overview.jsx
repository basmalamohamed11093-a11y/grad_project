import { useState } from 'react'
import Gauge from '../components/Gauge'
import { tone } from '../utils/project'
import { Bar, Switch } from '../components/Common'

export default function Overview({ view, viewText }) {
  const [moveExports, setMoveExports] = useState(false)
  const [addEngineer, setAddEngineer] = useState(false)
  const score = Math.min(95, 32 + (moveExports ? 18 : 0) + (addEngineer ? 21 : 0))
  const status = tone(score)

  const stats = [
    ['Budget used', '$38,400', 'of $50,000', 76.8, 'var(--warn)', 'Spending is a little faster than the calendar.'],
    ['Tasks done', '24 of 42', '3 blocked', 57, 'var(--a)', '15 in progress. 3 are waiting on the login (OAuth2) work.'],
    ['Team time', '186h', 'of 200h', 93, 'var(--ok)', '14 open code reviews, about 38 hours each.'],
  ]

  return (
    <div className="page">
      <div className="top">
        <div>
          <h1>FinCore API Migration</h1>
          <p className="mut">{viewText[view]}</p>
        </div>
      </div>

      <div className="card status" style={{ background: status.bg }}>
        <div>
          <span className="tag" style={{ background: '#fff', color: status.c }}>{status.t}</span>
          <h2>Chance of finishing on time</h2>
          <p className="mut" style={{ marginTop: 4 }}>
            {status.m} Target date: <b style={{ color: 'var(--text)' }}>Nov 18, 2026</b>.
          </p>
        </div>
        <Gauge score={score} />
      </div>

      <div className="card mt">
        <h2>Try a quick fix</h2>
        <p className="mut small">Turn one on to see how the chance changes.</p>
        <div className="opt" style={{ marginTop: 8 }}>
          <div>
            <b>Move 3 export tasks to later</b>
            <div className="small" style={{ color: 'var(--ok)' }}>Adds 18 points</div>
          </div>
          <Switch on={moveExports} set={setMoveExports} label="Move 3 export tasks to later" />
        </div>
        <div className="opt">
          <div>
            <b>Add 1 senior engineer</b>
            <div className="small" style={{ color: 'var(--ok)' }}>Adds 21 points</div>
          </div>
          <Switch on={addEngineer} set={setAddEngineer} label="Add 1 senior engineer" />
        </div>
      </div>

      <div className="grid g3 mt">
        {stats.map((stat) => (
          <div className="card" key={stat[0]} style={{ borderTop: `5px solid ${stat[4]}` }}>
            <span className="mut small">{stat[0]}</span>
            <div className="row" style={{ alignItems: 'baseline' }}>
              <span className="big">{stat[1]}</span>
              <span className="mut small">{stat[2]}</span>
            </div>
            <Bar pct={stat[3]} color={stat[4]} />
            <p className="mut small">{stat[5]}</p>
          </div>
        ))}
      </div>

      <div className="grid g2 mt">
        <div className="card">
          <h2>What is lowering the chance</h2>
          {[
            ['Many new requests (25)', -18, 78, 'var(--bad)'],
            ['Team is stuck in chat', -14, 60, 'var(--bad)'],
            ['Budget used too fast', -10, 42, 'var(--warn)'],
          ].map((risk) => (
            <div style={{ marginTop: 14 }} key={risk[0]}>
              <div className="row">
                <span>{risk[0]}</span>
                <b style={{ color: risk[3] }}>{risk[1]} pts</b>
              </div>
              <Bar pct={risk[2]} color={risk[3]} />
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Latest updates</h2>
          <div className="item" style={{ marginTop: 6 }}>
            <span className="dot" style={{ background: 'var(--bad)' }} />
            <div>
              <b>Chance dropped to 32%</b>
              <div className="mut small">New requests were added 2 minutes ago.</div>
            </div>
          </div>
          <div className="item">
            <span className="dot" style={{ background: 'var(--warn)' }} />
            <div>
              <b>3 tasks are blocked</b>
              <div className="mut small">The team lead flagged the OAuth2 token work 19 minutes ago.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
