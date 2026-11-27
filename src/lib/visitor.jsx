import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { config, mailto } from '../config.js'
import { pauseScroll } from './motion.js'

// The visitor pass: a name and email given once, which opens the library and lets the
// assistant carry on. Details go to Haris through the configured form endpoint, or a
// pre-filled email when none is set. Only the visitor's own browser remembers the pass.

const STORAGE_KEY = 'haris-visitor-pass'
const VisitorContext = createContext(null)

function readPass() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writePass(pass) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pass))
  } catch {
    // Private windows can refuse storage; the pass still lasts for this visit.
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function sendDetails(details, reason) {
  // Delivered to Haris's inbox through Web3Forms.
  if (config.web3formsKey) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: config.web3formsKey,
        subject: `Profile visitor: ${details.name} (${reason})`,
        from_name: 'Haris Aamir · profile site',
        name: details.name,
        email: details.email,
        organisation: details.organisation || '—',
        message: details.note || `Visitor ${reason}.`,
        reason,
        page: window.location.href,
      }),
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok || !data.success) throw new Error(data.message || `Form service replied ${response.status}`)
    return 'sent'
  }
  const body = `Hello Haris,\n\nI was looking at your profile (${reason}).\n\nName: ${details.name}\nEmail: ${details.email}\nOrganisation: ${details.organisation || '—'}\n`
  window.location.href = mailto(`Profile visitor: ${details.name}`, body)
  return 'email'
}

export function VisitorProvider({ children }) {
  const [pass, setPass] = useState(null)
  const [request, setRequest] = useState(null)

  useEffect(() => setPass(readPass()), [])

  // Ask for details, then run `onGranted`. If a pass exists, run it straight away.
  const requirePass = useCallback(
    (reason, onGranted) => {
      if (pass) onGranted?.(pass)
      else setRequest({ reason, onGranted })
    },
    [pass],
  )

  const grant = useCallback((details) => {
    const next = { ...details, at: new Date().toISOString() }
    writePass(next)
    setPass(next)
    return next
  }, [])

  return (
    <VisitorContext.Provider value={{ pass, requirePass, grant }}>
      {children}
      {request && (
        <PassDialog
          reason={request.reason}
          onClose={() => setRequest(null)}
          onGranted={(details) => {
            const granted = grant(details)
            setRequest(null)
            request.onGranted?.(granted)
          }}
        />
      )}
    </VisitorContext.Provider>
  )
}

export const useVisitor = () => useContext(VisitorContext)

export function PassForm({ reason, onGranted, compact = false, submitLabel }) {
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const details = {
      name: String(form.get('name') || '').trim(),
      email: String(form.get('email') || '').trim(),
      organisation: String(form.get('organisation') || '').trim(),
    }
    if (!details.name) return setError('Please add your name.')
    if (!EMAIL_PATTERN.test(details.email)) return setError('That email doesn’t look complete.')
    setError('')
    setSending(true)
    try {
      await sendDetails(details, reason)
      onGranted(details)
    } catch {
      setError('That didn’t go through. Please try again, or email Haris directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <form className={`pass-form${compact ? ' is-compact' : ''}`} onSubmit={onSubmit} noValidate>
      <label>
        <span>Name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>Work email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Organisation <em>(optional)</em></span>
        <input name="organisation" autoComplete="organization" />
      </label>
      {error && <p className="pass-error" role="alert">{error}</p>}
      <button className="btn btn-solid" type="submit" disabled={sending}>
        {sending ? 'Sending…' : submitLabel || 'Open the library'}
      </button>
      <p className="pass-small">
        Your name and email go to Haris so he knows who is reading. Nothing else is collected or tracked.
      </p>
    </form>
  )
}

function PassDialog({ reason, onClose, onGranted }) {
  const dialogRef = useRef(null)
  const [ticket] = useState(() => String(Math.floor(Math.random() * 90000) + 10000))

  useEffect(() => {
    pauseScroll(true)
    const previous = document.activeElement
    dialogRef.current?.querySelector('input')?.focus()
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      pauseScroll(false)
      window.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [onClose])

  return (
    <div className="pass-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="pass-dialog" role="dialog" aria-modal="true" aria-labelledby="pass-title" ref={dialogRef}>
        <div className="pass-ticket">
          <p className="mono">VISITOR PASS · NO. {ticket}</p>
          <p className="pass-ticket-name">Haris Aamir</p>
          <p className="mono">THE INTELLIGENCE LIBRARY · ADMIT ONE</p>
        </div>
        <div className="pass-body">
          <h2 id="pass-title" className="serif">Before you go in.</h2>
          <p>Haris shares his full training material with people he might work with. Tell him who you are and everything opens: the library, the full decks and the rest of the assistant’s answers.</p>
          <PassForm reason={reason} onGranted={onGranted} />
        </div>
        <button className="pass-close" onClick={onClose} aria-label="Close">Close</button>
      </div>
    </div>
  )
}
