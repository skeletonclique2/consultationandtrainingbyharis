import { useEffect, useRef, useState } from 'react'
import { chapters, person } from '../data/chapters.js'
import { enquiryMail } from '../config.js'
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToChapter } from '../lib/motion.js'
import { PixelIcon } from './fx.jsx'

// A CRT switching on: a line of light opens into the picture. The page is already beneath it.
export function PowerOn({ onDone }) {
  const ref = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setGone(true)
      onDone?.()
      return undefined
    }
    const el = ref.current
    const tl = gsap.timeline({ onComplete: () => setGone(true) })
    tl.fromTo(el.querySelector('.power-line'), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'expo.out' })
      .from(el.querySelector('.power-title'), { autoAlpha: 0, duration: 0.25 }, '-=0.1')
      .to(el.querySelector('.power-title'), { autoAlpha: 0, duration: 0.2 }, '+=0.7')
      .to(el.querySelector('.power-line'), { scaleY: 400, duration: 0.5, ease: 'expo.in' })
      .to(el, { autoAlpha: 0, duration: 0.35 }, '-=0.05')
      .add(() => onDone?.(), '-=0.4')
    return () => tl.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null
  return (
    <div className="power" ref={ref} aria-hidden="true">
      <span className="power-line" />
      <p className="power-title pixel">THE INTELLIGENCE EDIT</p>
    </div>
  )
}

// A floating glass pill: the mark, the acts, and a way to talk.
export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('opening')

  // Follows the act the HUD detects, so both always agree.
  useEffect(() => {
    const onChapter = (event) => setActive(event.detail)
    window.addEventListener('chapter', onChapter)
    return () => window.removeEventListener('chapter', onChapter)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToChapter(id)
  }

  return (
    <header className={`nav${open ? ' is-open' : ''}`}>
      <div className="nav-pill glass">
        <button className="nav-mark" onClick={() => go('opening')} aria-label="Back to the start">
          <span className="mono">HA</span>
        </button>
        <nav className="nav-links" aria-label="Acts">
          {chapters.filter((c) => c.nav).map((c) => (
            <button key={c.id} onClick={() => go(c.id)} className={active === c.id ? 'is-active' : ''}>
              {c.nav}
            </button>
          ))}
        </nav>
        <a className="nav-talk" href={enquiryMail()}>
          <span className="rec-dot" aria-hidden="true" /> Let’s talk
        </a>
        <button className="nav-menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div className="mobile-menu glass" id="mobile-menu" hidden={!open}>
        {chapters.filter((c) => c.nav).map((c) => (
          <button key={c.id} onClick={() => go(c.id)}>
            {c.nav}
          </button>
        ))}
        <a className="btn btn-pink" href={enquiryMail()}>Let’s talk</a>
        <p className="mono">{person.email}</p>
      </div>
    </header>
  )
}

const pad = (n, l = 2) => String(n).padStart(l, '0')

// A thin progress line across the top, and the section name for the nav.
export function Hud() {
  const barRef = useRef(null)
  useEffect(() => {
    const triggers = chapters.map((c) =>
      ScrollTrigger.create({
        trigger: `#${c.id}`,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && window.dispatchEvent(new CustomEvent('chapter', { detail: c.id })),
      }),
    )
    const progress = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => barRef.current && (barRef.current.style.transform = `scaleX(${self.progress})`),
    })
    return () => {
      triggers.forEach((t) => t.kill())
      progress.kill()
    }
  }, [])
  return <div className="progress" aria-hidden="true"><span ref={barRef} /></div>
}

export { PixelIcon }
