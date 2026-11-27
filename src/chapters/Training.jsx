import { useRef } from 'react'
import { training } from '../data/chapters.js'
import { enquiryMail } from '../config.js'
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion.js'

export function Training() {
  const ref = useRef(null)

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    gsap.from(root.querySelectorAll('.module'), {
      y: 30, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out',
      scrollTrigger: { trigger: root.querySelector('.modules'), start: 'top 82%' },
    })
  })

  const c = training.credential
  return (
    <section id="training" className="training section" ref={ref} aria-labelledby="training-heading">
      <div className="shell">
        <div className="section-head">
          <p className="label mono">{training.label}</p>
          <h2 id="training-heading" className="h-display serif">{training.headline}</h2>
          <p className="lead muted">{training.intro}</p>
        </div>

        <div className="training-grid">
          <ol className="modules">
            {training.modules.map((m, i) => (
              <li key={m.title} className="module" data-cv={`MODULE ${String(i + 1).padStart(2, '0')} · ${m.title.toUpperCase()}`}>
                <span className="module-n mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="module-title">{m.title}</span>
                <span className="module-outcome muted">{m.outcome}</span>
              </li>
            ))}
          </ol>

          <aside className="training-side">
            <div className="credential panel" data-cv="CREDENTIAL · LINCOLN SCHOOL">
              <p className="label mono">{c.label}</p>
              <p className="credential-org serif">{c.org}</p>
              <p className="credential-role">{c.role}</p>
              <p className="credential-since mono">{c.since}</p>
              <ul className="credential-subjects">
                {c.subjects.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="muted small">{c.note}</p>
            </div>
            <dl className="format panel" data-cv="SESSION FORMAT">
              {training.format.map(([k, v]) => (
                <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <a className="btn btn-accent" href={enquiryMail()}>Plan a programme for your team</a>
          </aside>
        </div>
      </div>
    </section>
  )
}
