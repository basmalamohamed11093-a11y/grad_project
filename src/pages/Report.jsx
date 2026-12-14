import { useState } from 'react'

const BRIEF = 'The FinCore API Migration is 57% complete and has used $38,400 (76.8%) of its $50,000 budget. 25 new requests and 3 blocked OAuth2 tasks lowered the chance of finishing on time to 32%. Recommended decision: approve two changes — move 3 report exports to Sprint 6 and split the OAuth2 token task. This raises the chance to 78% and gives a likely finish date of Oct 28, 2026.'

export default function Report() {
  const [copied, setCopied] = useState(false)
  const rows = [
    ['Dec 11, 10:22 AM', 'High risk', 32, '25 new requests and slow team chat', 'var(--bad)', 'var(--badbg)'],
    ['Dec 8, 4:15 PM', 'Needs watching', 58, 'Budget is being used faster than planned', 'var(--warn)', 'var(--warnbg)'],
    ['Dec 1, 9:00 AM', 'Low risk', 86, 'Sprint 4 started', 'var(--ok)', 'var(--okbg)'],
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BRIEF)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = BRIEF
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      textarea.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="page">
      <div className="top">
        <div>
          <h1>Status report</h1>
          <p className="mut">A short summary you can share with anyone.</p>
        </div>
        <button className="btn" type="button" onClick={copy}>
          {copied ? 'Copied' : 'Copy summary'}
        </button>
      </div>

      <div className="card">
        <h2>Sprint 4 summary</h2>
        <p className="mut small">Dec 11, 2026 · reviewed by Elena Vance</p>
        <p style={{ marginTop: 12, maxWidth: '66ch' }}>{BRIEF}</p>
      </div>

      <div className="card mt">
        <h2>Risk history</h2>
        <div className="scroll" style={{ marginTop: 8 }}>
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>Level</th>
                <th>Chance</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  <td className="mut">{row[0]}</td>
                  <td>
                    <span className="tag" style={{ background: row[5], color: row[4], margin: 0, fontSize: 13 }}>
                      {row[1]}
                    </span>
                  </td>
                  <td><b>{row[2]}%</b></td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
