import { useEffect, useRef, useState } from 'react'
import useChat from './useChat.js'
import './Chatbot.css'

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const { messages, pending, error, send } = useChat()
  const logEnd = useRef(null)
  const input = useRef(null)

  useEffect(() => {
    logEnd.current?.scrollIntoView({ block: 'end' })
  }, [messages, pending, open])

  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])

  const handleSubmit = (event) => {
    event.preventDefault()
    send(draft)
    setDraft('')
  }

  return (
    <div className="chatbot">
      {open && (
        <section
          className="chatbot__panel"
          role="dialog"
          aria-label="Chat assistant"
          onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
        >
          <header className="chatbot__header">
            <h2>Chat with us</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </header>

          <div className="chatbot__log" role="log" aria-live="polite">
            {messages.map(({ id, role, content }) => (
              <p key={id} className={`chatbot__msg chatbot__msg--${role}`}>
                {content}
              </p>
            ))}
            {pending && <p className="chatbot__msg chatbot__msg--assistant chatbot__typing">Typing…</p>}
            {error && <p className="chatbot__error" role="alert">{error}</p>}
            <div ref={logEnd} />
          </div>

          <form className="chatbot__form" onSubmit={handleSubmit}>
            <label className="chatbot__label" htmlFor="chat-input">Message</label>
            <input
              id="chat-input"
              ref={input}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type a message…"
              autoComplete="off"
              maxLength={500}
            />
            <button type="submit" disabled={pending || !draft.trim()}>Send</button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chatbot__toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Chat'}
      </button>
    </div>
  )
}
