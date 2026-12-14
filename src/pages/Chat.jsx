import { useEffect, useRef, useState } from 'react'

export default function Chat() {
  const [messages, setMessages] = useState([
    { name: 'Marcus Chen · Team lead', text: 'The OAuth2 token rotation spec changed again — 3 gateway tasks are blocked.' },
    { name: 'Priya Nair · Backend', text: 'Agreed. Build #842 also failed its tests after the new claim change.' },
  ])
  const [text, setText] = useState('')
  const [waiting, setWaiting] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [messages, waiting])

  const send = (event) => {
    event.preventDefault()
    if (!text.trim()) return

    setMessages((current) => [...current, { name: 'You', text: text.trim(), me: true }])
    setText('')
    setWaiting(true)

    window.setTimeout(() => {
      setWaiting(false)
      setMessages((current) => [
        ...current,
        { name: 'Marcus Chen · Team lead', text: 'Thanks, I’ll look into it now.' },
      ])
    }, 1300)
  }

  return (
    <div className="page">
      <div className="top">
        <div>
          <h1>Team chat</h1>
          <p className="mut">Talk with the team and see the health of the code.</p>
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <div className="row">
            <h2>#api-auth</h2>
            <span className="small mut">5 people</span>
          </div>
          <div className="chat" ref={box} aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.name}-${index}`} className={`msg ${message.me ? 'me' : ''}`}>
                <small>{message.name}</small>
                {message.text}
              </div>
            ))}
            {waiting && <div className="mut small">Marcus is typing…</div>}
          </div>
          <form className="inp" onSubmit={send}>
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Write a message"
              aria-label="Write a message"
            />
            <button className="btn" type="submit">Send</button>
          </form>
        </div>

        <div className="card">
          <h2>Code health</h2>
          <p className="mut small">fincore-gateway on GitHub</p>
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', margin: '14px 0' }}>
            <div style={{ background: 'var(--soft)', borderRadius: 12, padding: 14 }}>
              <div className="big">14</div>
              <span className="mut small">Open reviews</span>
            </div>
            <div style={{ background: 'var(--badbg)', borderRadius: 12, padding: 14 }}>
              <div className="big" style={{ color: 'var(--bad)' }}>22%</div>
              <span className="mut small">Failed builds</span>
            </div>
          </div>
          <div className="item">
            <span className="dot" style={{ background: 'var(--warn)' }} />
            <div>
              <b>Rate limiter review</b>
              <div className="mut small">Waiting for a second reviewer for 38 hours.</div>
            </div>
          </div>
          <div className="item">
            <span className="dot" style={{ background: 'var(--bad)' }} />
            <div>
              <b>Build #842 failed</b>
              <div className="mut small">The OAuth2 test did not pass.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
