import { useRef } from 'react'
import { record } from '../data/chapters.js'
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion.js'

export function Record() {
  const ref = useRef(null)

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    // The progression line fills as the section arrives, one stage at a time.
    gsap.from(root.querySelector('.progress-fill'), {
      scaleX: 0, transformOrigin: 'left center', ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.progression'), start: 'top 85%', end: 'top 35%', scrub: true },
    })
    gsap.from(root.querySelectorAll('.stage-item'), {
      y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.8, ease: 'expo.out',
      scrollTrigger: { trigger: root.querySelector('.progression'), start: 'top 80%' },
    })
    gsap.fromTo(root.querySelector('.archive-spine'), { scaleY: 0 }, {
      scaleY: 1, ease: 'none', transformOrigin: 'top center',
      scrollTrigger: { trigger: root.querySelector('.archive'), start: 'top 70%', end: 'bottom 70%', scrub: true },
    })
    root.querySelectorAll('.entry').forEach((entry) => {
      gsap.from(entry, { y: 40, autoAlpha: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: entry, start: 'top 85%' } })
    })
  })

  return (
    <section id="record" className="record section" ref={ref} aria-labelledby="record-heading">
      <div className="shell">
        <div className="section-head">
          <p className="label mono">{record.label}</p>
          <h2 id="record-heading" className="h-display serif">{record.headline}</h2>
          <p className="lead muted">{record.intro}</p>
        </div>

        <ol className="progression" aria-label="Career progression" data-cv="CAREER PATH">
          <span className="progress-track" aria-hidden="true"><span className="progress-fill" /></span>
          {record.progression.map((s) => (
            <li key={s.year} className="stage-item">
              <span className="stage-dot" aria-hidden="true" />
              <span className="stage-year mono">{s.year}</span>
              <span className="stage-title">{s.title}</span>
              <span className="stage-line muted">{s.line}</span>
            </li>
          ))}
        </ol>

        <ol className="archive">
          <span className="archive-spine" aria-hidden="true" />
          {record.entries.map((e) => (
            <li key={e.org} className="entry" data-cv={`ROLE · ${e.org.toUpperCase()}`}>
              <p className="entry-dates mono">{e.dates}</p>
              <div className="entry-body">
                <h3><span className="serif entry-org">{e.org}</span><span className="entry-role">{e.role}</span></h3>
                <ul className="entry-points">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {e.note && <p className="entry-note mono">{e.note}</p>}
                {e.metric && <p className="entry-metric mono">{e.metric}</p>}
              </div>
            </li>
          ))}
        </ol>
        <p className="entry-edu muted">{record.education}</p>
        <p className="small-note">{record.footnote}</p>
      </div>
    </section>
  )
}
