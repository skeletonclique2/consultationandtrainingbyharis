import { useEffect, useRef, useState } from 'react'
import {
  VISITOR_ALLOWANCE, greeting, starters, intents, clearance, allowanceSpent, fallback, matchIntent,
} from '../data/assistant.js'
import { PassForm, useVisitor } from '../lib/visitor.jsx'
import { scrollToChapter } from '../lib/motion.js'
import { PixelIcon } from './fx.jsx'

// Penny types at a human pace: longer answers take a little longer.
const replyDelay = (lines) => Math.min(1600, 420 + lines.join(' ').length * 4)

export function Assistant() {
  const { pass, grant } = useVisitor()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [suggestions, setSuggestions] = useState(starters)
  const [asked, setAsked] = useState(0)
  const [typing, setTyping] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [draft, setDraft] = useState('')
  const logRef = useRef(null)
  const inputRef = useRef(null)
  const tabRef = useRef(null)

  const reset = () => {
    setMessages([{ from: 'assistant', lines: greeting(pass?.name) }])
    setSuggestions(starters)
    setShowForm(false)
    setDraft('')
  }

  // Greet by name once a visitor pass exists.
  useEffect(() => {
    setMessages([{ from: 'assistant', lines: greeting(pass?.name) }])
  }, [pass?.name])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, showForm])

  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        tabRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const reply = (lines, next = [], extra = {}) => {
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setMessages((list) => [...list, { from: 'assistant', lines, link: extra.link }])
      setSuggestions(next)
      if (extra.form) setShowForm(true)
    }, replyDelay(lines))
  }

  const ask = (text, intentId) => {
    if (typing) return
    setMessages((list) => [...list, { from: 'visitor', lines: [text] }])
    setShowForm(false)
    if (intentId === 'clearance') {
      if (pass) reply([`You’re already on the list, ${pass.name.split(' ')[0]}. Haris has your details.`], ['samples', 'availability'])
      else reply(clearance.ask, [], { form: true })
      return
    }
    if (!pass && asked >= VISITOR_ALLOWANCE) {
      reply(allowanceSpent, ['clearance'])
      return
    }
    setAsked((n) => n + 1)
    const id = intentId ?? matchIntent(text)
    const intent = id && intents[id]
    if (!intent) {
      reply(fallback, ['samples', 'contact', 'clearance'])
      return
    }
    reply(intent.answer, intent.next, { link: intent.link })
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft('')
    ask(text)
  }

  const goTo = (target) => {
    scrollToChapter(target)
    if (window.innerWidth < 720) setOpen(false)
  }

  const remaining = Math.max(0, VISITOR_ALLOWANCE - asked)

  return (
    <>
      <button
        ref={tabRef}
        className={`desk-tab${open ? ' is-hidden' : ''}`}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="desk-tab-icon"><PixelIcon name="speech" /></span>
        <span>Ask Penny</span>
        <span className="rec-dot" aria-hidden="true" />
      </button>

      <aside className={`desk glass${open ? ' is-open' : ''}`} role="dialog" aria-modal="false" aria-labelledby="desk-title" aria-hidden={!open}>
        <div className="desk-bar">
          <span className="desk-avatar"><PixelIcon name="speech" /></span>
          <div>
            <p id="desk-title" className="serif">Penny <span className="desk-sub">· Haris’s assistant</span></p>
            <p className="mono desk-status">
              {pass ? `CLEARED · ${pass.name.toUpperCase()}` : `SCRIPTED, NOT AI · ${remaining} QUESTION${remaining === 1 ? '' : 'S'} LEFT`}
            </p>
          </div>
          <button className="desk-btn" onClick={reset} tabIndex={open ? 0 : -1}>Reset</button>
          <button className="desk-btn" onClick={() => { setOpen(false); tabRef.current?.focus() }} tabIndex={open ? 0 : -1}>Close</button>
        </div>

        <div className="desk-log" ref={logRef} aria-live="polite">
          {messages.map((message, index) => (
            <div key={index} className={`msg from-${message.from}`}>
              {message.lines.map((line) => <p key={line}>{line}</p>)}
              {message.link && (
                <button className="msg-link mono" onClick={() => goTo(message.link.target)} tabIndex={open ? 0 : -1}>
                  {message.link.label} →
                </button>
              )}
            </div>
          ))}
          {typing && <div className="msg from-assistant msg-typing" aria-label="Penny is typing"><i /><i /><i /><span className="typing-note">Penny is typing</span></div>}
          {showForm && !pass && (
            <div className="msg from-assistant msg-form">
              <PassForm
                compact
                reason="left details with the assistant"
                submitLabel="Pass my details to Haris"
                onGranted={(details) => {
                  const granted = grant(details)
                  setShowForm(false)
                  setMessages((list) => [...list, { from: 'visitor', lines: [`I’m ${granted.name}.`] }])
                  reply(clearance.done(granted.name), ['samples', 'availability', 'personal'])
                }}
              />
            </div>
          )}
        </div>

        {suggestions.length > 0 && !typing && (
          <div className="desk-suggestions">
            {suggestions.map((id) => {
              const label = id === 'clearance' ? clearance.label : intents[id]?.label
              if (!label) return null
              return <button key={id} onClick={() => ask(label, id)} tabIndex={open ? 0 : -1}>{label}</button>
            })}
          </div>
        )}

        <form className="desk-input" onSubmit={onSubmit}>
          <label htmlFor="desk-message" className="sr-only">Your question</label>
          <input
            id="desk-message"
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about Copilot, training, availability…"
            autoComplete="off"
            tabIndex={open ? 0 : -1}
          />
          <button type="submit" className="btn btn-solid" tabIndex={open ? 0 : -1}>Send</button>
        </form>
      </aside>
    </>
  )
}
