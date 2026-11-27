import { useEffect, useRef } from 'react'
import { opening, person } from '../data/chapters.js'
import { enquiryMail } from '../config.js'
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToChapter, useMotion } from '../lib/motion.js'
import { dither, loadImage } from '../lib/fx.js'
import { BadgeIcon } from '../components/fx.jsx'
import { LiveClock } from '../components/Alive.jsx'

export function Opening() {
  const ref = useRef(null)
  const frameRef = useRef(null)
  const canvasRef = useRef(null)
  const imgRef = useRef(null)
  const state = useRef({ columns: 120, drawn: 0, user: false })

  const redraw = (columns) => {
    const img = imgRef.current
    if (!img || !canvasRef.current) return
    const rounded = Math.round(columns / 8) * 8
    if (rounded === state.current.drawn) return
    state.current.drawn = rounded
    dither(canvasRef.current, img, { columns: rounded, aspect: 1, ink: '#7fb0ff', contrast: 1.4, gamma: 1.05 })
  }

  useEffect(() => {
    loadImage('images/haris-office.jpg').then((img) => {
      imgRef.current = img
      redraw(state.current.columns)
    })
  }, [])

  // The flashlight follows the pointer (or a finger), and drifts on its own until then.
  useEffect(() => {
    const frame = frameRef.current
    const stage = ref.current
    let raf
    const set = (x, y) => {
      frame.style.setProperty('--mx', `${x}%`)
      frame.style.setProperty('--my', `${y}%`)
    }
    const onMove = (e) => {
      const b = frame.getBoundingClientRect()
      state.current.user = true
      set(((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100)
    }
    stage.addEventListener('pointermove', onMove)
    const drift = (t) => {
      if (!state.current.user) set(50 + Math.sin(t / 2100) * 18, 32 + Math.cos(t / 1600) * 16)
      raf = requestAnimationFrame(drift)
    }
    if (!prefersReducedMotion()) raf = requestAnimationFrame(drift)
    else set(50, 22)
    return () => {
      cancelAnimationFrame(raf)
      stage.removeEventListener('pointermove', onMove)
    }
  }, [])

  // Arrival.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = ref.current
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from(frameRef.current, { autoAlpha: 0, scale: 1.05, duration: 1.6 }, 0)
      .from(root.querySelectorAll('.hero-reveal'), { y: 24, autoAlpha: 0, stagger: 0.08, duration: 1 }, 0.15)
      .from(root.querySelectorAll('.badge'), { y: 18, autoAlpha: 0, stagger: 0.07, duration: 0.8 }, 0.6)
  }, [])

  // As you scroll, the portrait sharpens and the match locks on.
  useMotion(ref, (root) => {
    const lock = root.querySelector('.det')
    const lines = root.querySelectorAll('.identify p')
    const apply = (p) => {
      redraw(120 + p * 180)
      frameRef.current.style.setProperty('--r', `${18 + p * 16}%`)
      lock.classList.toggle('is-on', p > 0.12)
      lines.forEach((l, i) => l.classList.toggle('is-on', p > 0.2 + i * 0.12))
    }
    if (prefersReducedMotion()) {
      apply(0.8)
      return
    }
    ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom 30%', scrub: true, onUpdate: (self) => apply(self.progress) })
  })

  return (
    <section id="opening" className="hero" ref={ref} aria-labelledby="hero-name">
      <div className="hero-frame" ref={frameRef}>
        <img className="frame-photo" src="images/haris-office.jpg" alt="Haris Aamir in a navy suit in an office above a city skyline." width="1600" height="1600" fetchpriority="high" />
        <canvas className="frame-dither" ref={canvasRef} aria-hidden="true" />
        <div className="det" style={{ left: '33%', top: '2%', width: '36%', height: '94%' }} aria-hidden="true">
          <span className="cv-tag">MATCH · 0.99</span>
        </div>
        <div className="identify mono" aria-hidden="true">
          {opening.identify.map((line) => <p key={line}>{line}</p>)}
        </div>
      </div>

      <div className="hero-copy shell">
        <LiveClock className="hero-reveal" />
        <p className="hero-kicker mono hero-reveal">{opening.kicker}</p>
        <h1 className="hero-name serif hero-reveal" id="hero-name">
          {person.name}
          <span className="hero-role">{opening.role}</span>
        </h1>
        <p className="hero-line hero-reveal">{opening.line}</p>

        <div className="badges hero-reveal" aria-label="Training focus">
          <p className="mono badges-label">{opening.badgesLabel}</p>
          <ul>
            {opening.badges.map((b) => (
              <li key={b.title} className={`badge badge-${b.icon}`}>
                <BadgeIcon name={b.icon} />
                <span className="badge-text">
                  <strong>{b.title}</strong>
                  <span>{b.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-actions hero-reveal">
          <a className="btn btn-accent" href={enquiryMail()}>{opening.primary}</a>
          <button className="btn btn-glass" onClick={() => scrollToChapter('workplace')}>{opening.secondary}</button>
        </div>

        <ul className="proof hero-reveal" aria-label="Credentials">
          {opening.proof.map((p) => (
            <li key={p.value}>
              <span className="proof-value serif">{p.value}</span>
              <span className="proof-label">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
