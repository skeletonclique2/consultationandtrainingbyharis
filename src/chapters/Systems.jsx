import { useEffect, useRef, useState } from 'react'
import { systems } from '../data/chapters.js'
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion.js'

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (prefersReducedMotion()) {
      el.textContent = `${value}${suffix}`
      return undefined
    }
    const counter = { n: 0 }
    const tween = gsap.to(counter, {
      n: value,
      duration: 1.6,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = `~${Math.round(counter.n)}${suffix}`),
    })
    return () => tween.kill()
  }, [value, suffix])
  return <span ref={ref}>~0{suffix}</span>
}

export function Systems() {
  const ref = useRef(null)
  const [caseIndex, setCaseIndex] = useState(0)
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const current = systems.cases[caseIndex]

  useEffect(() => {
    setStage(0)
    setPlaying(false)
  }, [caseIndex])

  // "Follow the question": walk the stages one by one.
  useEffect(() => {
    if (!playing) return undefined
    if (stage >= current.stages.length - 1) {
      setPlaying(false)
      return undefined
    }
    const timer = setTimeout(() => setStage((s) => s + 1), prefersReducedMotion() ? 600 : 2200)
    return () => clearTimeout(timer)
  }, [playing, stage, current])

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    gsap.from(root.querySelectorAll('.toolkit li'), {
      x: -30,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.05,
      scrollTrigger: { trigger: root.querySelector('.toolkit'), start: 'top 85%' },
    })
    gsap.from(root.querySelector('.track-line'), {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.6,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: root.querySelector('.track'), start: 'top 80%' },
    })
  })

  const s = current.stages[stage]
  const progress = current.stages.length > 1 ? stage / (current.stages.length - 1) : 0

  return (
    <section id="systems" className="systems section" ref={ref} aria-labelledby="systems-heading">
      <div className="shell section-head">
        <p className="label mono">{systems.label}</p>
        <h2 id="systems-heading" className="h-display serif">{systems.headline}</h2>
        <p className="lead muted">{systems.intro}</p>
      </div>

      <div className="shell">
        <div className="case-tabs" role="tablist" aria-label="Choose a system">
          {systems.cases.map((c, index) => (
            <button key={c.id} role="tab" aria-selected={index === caseIndex} className="case-tab" onClick={() => setCaseIndex(index)}>
              <span className="mono">{String(index + 1).padStart(2, '0')}</span>{c.tab}
            </button>
          ))}
        </div>

        <article className="case" key={current.id}>
          <div className="case-top">
            <div>
              <h3 className="h-section serif">{current.title}</h3>
              <p className="mono case-org">{current.org}</p>
              <p className="case-role"><span className="mono">HARIS’S ROLE</span> {current.role}</p>
            </div>
            <div className="case-metric">
              <p className="case-metric-value serif"><CountUp value={current.metric.value} suffix={current.metric.suffix} /></p>
              <p className="case-metric-label">{current.metric.label}</p>
            </div>
          </div>

          <div className="question-card" data-cv="QUERY IN">
            <p className="mono">THE QUESTION</p>
            <p className="serif">{current.question}</p>
            <button className="btn btn-light" onClick={() => { setStage(0); setPlaying(true) }}>
              {playing ? 'Following…' : 'Follow the question'}
            </button>
          </div>

          <div className="track" style={{ '--p': progress }}>
            <span className="track-line" />
            <span className="track-fill" />
            <span className="track-pulse" />
            <ol className="track-stages">
              {current.stages.map((st, index) => (
                <li key={st.name}>
                  <button
                    className={`track-node${index === stage ? ' is-active' : ''}${index < stage ? ' is-past' : ''}`}
                    onClick={() => { setPlaying(false); setStage(index) }}
                    aria-current={index === stage ? 'step' : undefined}
                  >
                    <span className="track-dot" />
                    <span className="mono track-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="track-name">{st.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="stage-detail" data-cv="PIPELINE STAGE" key={`${current.id}-${stage}`} aria-live="polite">
            <p className="stage-plain serif">{s.plain}</p>
            <p className="stage-tech mono"><span>UNDER THE HOOD ·</span> {s.tech}</p>
            <div className="stage-risk">
              <div><p className="mono">WHAT CAN GO WRONG</p><p>{s.risk}</p></div>
              <div><p className="mono">HOW IT’S CAUGHT</p><p>{s.fix}</p></div>
            </div>
          </div>
        </article>

        <p className="small-note small-note-dark">{systems.note}</p>

        <div className="toolkit-wrap">
          <h3 className="mono toolkit-title">THE TOOLKIT</h3>
          <ul className="toolkit">
            {systems.toolkit.map(([group, items]) => (
              <li key={group}><span className="mono">{group.toUpperCase()}</span><span>{items}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
