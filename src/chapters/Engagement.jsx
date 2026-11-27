import { useRef, useState } from 'react'
import { engagement, person, credits } from '../data/chapters.js'
import { enquiryMail } from '../config.js'
import { sendDetails, useVisitor } from '../lib/visitor.jsx'
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion.js'
import { LiveClock } from '../components/Alive.jsx'

const photoCredits = 'Portrait and words: Haris Aamir.'

export function Engagement() {
  const ref = useRef(null)
  const { pass, requirePass } = useVisitor()
  const [requested, setRequested] = useState(false)

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    gsap.fromTo(root.querySelector('.credits-roll'), { yPercent: 15 }, {
      yPercent: -15, ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.credits'), start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  const request = () => {
    if (pass) sendDetails(pass, 'requested a discussion').then(() => setRequested(true)).catch(() => {})
    else requirePass('requested a discussion', () => setRequested(true))
  }

  return (
    <section id="engagement" className="contact section" ref={ref} aria-labelledby="contact-heading">
      <div className="shell contact-inner">
        <p className="label mono">{engagement.label}</p>
        <h2 id="contact-heading" className="h-display serif">{engagement.headline}</h2>
        <p className="lead muted">{engagement.intro}</p>
        <div className="contact-actions">
          <a className="btn btn-accent" href={enquiryMail()}>Email Haris</a>
          <button className="btn btn-glass" onClick={request} disabled={requested}>
            {requested ? 'Discussion requested ✓' : 'Request a discussion'}
          </button>
        </div>
        <a className="contact-email serif" href={enquiryMail()}>{person.email}</a>
        <LiveClock className="contact-clock" />
      </div>

      <div className="credits" aria-label="Credits">
        <div className="credits-roll">
          <p className="credits-title serif">{engagement.closingLine}</p>
          <dl className="credits-list">
            {credits.map(([role, names]) => (
              <div key={role}>
                <dt className="mono">{role}</dt>
                {names.map((n) => <dd key={n}>{n}</dd>)}
              </div>
            ))}
          </dl>
        </div>
      </div>

      <footer className="footer shell">
        <div>
          <p className="serif footer-name">{person.name}</p>
          <p className="muted">{person.role}</p>
        </div>
        <div>
          <a href={enquiryMail()}>{person.email}</a>
          <p className="mono">© 2026 · {person.city}</p>
        </div>
        <p className="footer-credits">{photoCredits}</p>
      </footer>
    </section>
  )
}
