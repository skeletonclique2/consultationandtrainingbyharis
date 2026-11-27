import { useEffect, useRef, useState } from 'react'
import { useInView } from '../lib/fx.js'

// What Haris is probably doing right now, by the clock in Karachi.
const STATUS = [
  [0, 7, 'offline, most likely asleep'],
  [7, 9, 'coffee and the inbox'],
  [9, 13, 'probably teaching or building'],
  [13, 14, 'lunch, briefly'],
  [14, 19, 'deep in an AI system'],
  [19, 23, 'writing the next session’s exercises'],
  [23, 24, 'winding down with a film'],
]

function karachiNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())
  const hour = Number(parts.find((p) => p.type === 'hour').value) % 24
  const minute = parts.find((p) => p.type === 'minute').value
  const status = STATUS.find(([from, to]) => hour >= from && hour < to)[2]
  return { time: `${String(hour).padStart(2, '0')}:${minute}`, status, awake: hour >= 7 && hour < 23 }
}

export function LiveClock({ className = '' }) {
  const [now, setNow] = useState(karachiNow)
  useEffect(() => {
    const timer = setInterval(() => setNow(karachiNow()), 20000)
    return () => clearInterval(timer)
  }, [])
  return (
    <p className={`live-clock ${className}`}>
      <span className={`live-dot${now.awake ? '' : ' is-asleep'}`} aria-hidden="true" />
      <span>Karachi {now.time}</span>
      <span className="live-status">· {now.status}</span>
    </p>
  )
}

export function KeywordBand({ words }) {
  const row = words.map((w) => <li key={w}>{w}</li>)
  return (
    <div className="keyword-band" aria-label={words.join(', ')}>
      <ul aria-hidden="true">{row}{row}</ul>
    </div>
  )
}

export function RoomQuotes({ heading, quotes }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <div ref={ref} className={`room${inView ? ' is-in' : ''}`} data-cv="VOICES FROM THE ROOM">
      <p className="label mono">{heading}</p>
      <ul>
        {quotes.map((q, i) => (
          <li key={q.line} style={{ '--i': i }}>
            <span className="room-line serif">“{q.line}”</span>
            <span className="room-when mono">{q.when}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Computer-vision brackets that follow the page and lock onto whatever is in focus.
// Anything marked data-cv="LABEL" can be locked onto.
export function FocusTracker() {
  const boxRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (!finePointer() || window.innerWidth < 900) return undefined
    const box = boxRef.current
    const cur = { x: 0, y: 0, w: 0, h: 0, o: 0 }
    let target = null
    let frame = 0
    let lastLabel = ''

    const pick = () => {
      const mid = window.innerHeight / 2
      let best = null
      let bestDist = window.innerHeight * 0.38
      document.querySelectorAll('[data-cv]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.height === 0 || r.height > window.innerHeight * 0.85 || r.bottom < 0 || r.top > window.innerHeight) return
        const d = Math.abs(r.top + r.height / 2 - mid)
        if (d < bestDist) { bestDist = d; best = { el, r } }
      })
      return best
    }

    const tick = () => {
      const found = pick()
      target = found
      if (found) {
        const pad = 10
        const t = { x: found.r.left - pad, y: found.r.top - pad, w: found.r.width + pad * 2, h: found.r.height + pad * 2 }
        const k = cur.o < 0.05 || calm() ? 1 : 0.18
        cur.x += (t.x - cur.x) * k; cur.y += (t.y - cur.y) * k
        cur.w += (t.w - cur.w) * k; cur.h += (t.h - cur.h) * k
        cur.o += (1 - cur.o) * 0.2
        const label = found.el.dataset.cv
        if (label !== lastLabel) {
          lastLabel = label
          const conf = (0.9 + ((label.length * 7) % 10) / 100).toFixed(2)
          labelRef.current.textContent = `${label} · ${conf}`
          box.classList.remove('is-locking'); void box.offsetWidth; box.classList.add('is-locking')
        }
      } else {
        cur.o += (0 - cur.o) * 0.2
      }
      box.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`
      box.style.width = `${cur.w}px`
      box.style.height = `${cur.h}px`
      box.style.opacity = cur.o.toFixed(3)
      const settled = !target ? cur.o < 0.01 : false
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick) }
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    wake()
    // Keep following moving content (streaming answers, opening panels) for a while after each wake.
    const keepAlive = setInterval(wake, 400)
    return () => {
      cancelAnimationFrame(frame)
      clearInterval(keepAlive)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [])

  return (
    <div className="focus-box" ref={boxRef} aria-hidden="true">
      <i className="fc tl" /><i className="fc tr" /><i className="fc bl" /><i className="fc br" />
      <span className="focus-label mono" ref={labelRef} />
    </div>
  )
}

// One cursor only: the system pointer is hidden and replaced by a dot and a trailing ring.
export function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!finePointer() || calm()) return undefined
    const root = document.documentElement
    root.classList.add('custom-cursor')
    const dot = dotRef.current
    const ring = ringRef.current
    let x = -100, y = -100, rx = -100, ry = -100, frame
    const move = (e) => {
      x = e.clientX; y = e.clientY
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      ring.classList.add('is-on'); dot.classList.add('is-on')
      const interactive = e.target.closest('a, button, input, textarea, label, [role="tab"], summary')
      ring.classList.toggle('is-hover', Boolean(interactive))
    }
    const leave = () => { ring.classList.remove('is-on'); dot.classList.remove('is-on') }
    const down = () => ring.classList.add('is-down')
    const up = () => ring.classList.remove('is-down')
    const tick = () => {
      rx += (x - rx) * 0.22; ry += (y - ry) * 0.22
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    frame = requestAnimationFrame(tick)
    return () => {
      root.classList.remove('custom-cursor')
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <>
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  )
}
