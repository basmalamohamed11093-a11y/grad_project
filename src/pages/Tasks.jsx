import { useState } from 'react'

export default function Tasks() {
  const [statuses, setStatuses] = useState({})
  const suggestions = [
    ['a', 'Move 3 report exports to Sprint 6', 'Frees up 42 developer hours', 18],
    ['b', 'Split the OAuth2 token task and reassign it', 'Unblocks 3 important tasks', 12],
  ]
  const columns = [
    ['To do', 6, ['CSV audit export', 'Webhook retry queue']],
    ['In progress', 9, ['Rate limiter', 'JWT claims migration']],
    ['Blocked', 3, ['OAuth2 token rotation']],
    ['Done', 24, ['PostgreSQL schema sync']],
  ]

  return (
    <div className="page">
      <div className="top">
        <div>
          <h1>Tasks</h1>
          <p className="mut">Suggested changes to the plan, and where every task stands.</p>
        </div>
      </div>

      <div className="grid g2">
        {suggestions.map(([id, title, description, points]) => (
          <div className="card" key={id}>
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <div>
                <h2>{title}</h2>
                <p className="mut small">{description}</p>
              </div>
              <span className="tag" style={{ background: 'var(--okbg)', color: 'var(--ok)', margin: 0 }}>+{points}%</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16, alignItems: 'center' }}>
              {statuses[id] ? (
                <b style={{ color: statuses[id] === 'approved' ? 'var(--ok)' : 'var(--mut)' }}>
                  {statuses[id] === 'approved' ? 'Approved — added to the plan' : 'Dismissed'}
                </b>
              ) : (
                <>
                  <button className="btn" type="button" onClick={() => setStatuses((current) => ({ ...current, [id]: 'approved' }))}>
                    Approve
                  </button>
                  <button className="btn sec" type="button" onClick={() => setStatuses((current) => ({ ...current, [id]: 'dismissed' }))}>
                    Dismiss
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="cols mt">
        {columns.map(([title, count, tasks]) => (
          <div className="col" key={title}>
            <div className="row">
              <b style={{ color: title === 'Blocked' ? 'var(--bad)' : 'var(--text)' }}>{title}</b>
              <span className="mut small">{count}</span>
            </div>
            {tasks.map((task) => (
              <div className="task" key={task}>{task}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
