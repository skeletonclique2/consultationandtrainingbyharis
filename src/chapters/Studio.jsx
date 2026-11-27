import { useEffect, useRef, useState } from 'react'
import { studio, roomQuotes } from '../data/chapters.js'
import { RoomQuotes } from '../components/Alive.jsx'
import { gsap, ScrollTrigger, prefersReducedMotion, useMotion } from '../lib/motion.js'

// Writes the answer onto the whiteboard, a few characters at a time.
function Handwritten({ text }) {
  const [count, setCount] = useState(prefersReducedMotion() ? text.length : 0)
  useEffect(() => {
    if (prefersReducedMotion()) {
      setCount(text.length)
      return undefined
    }
    setCount(0)
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(timer)
          return c
        }
        return c + 3
      })
    }, 16)
    return () => clearInterval(timer)
  }, [text])
  return (
    <p className="board-answer serif" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      {count < text.length && <span className="caret" aria-hidden="true" />}
    </p>
  )
}

export function Studio() {
  const ref = useRef(null)
  const [concept, setConcept] = useState(0)
  const [level, setLevel] = useState(0)
  const [question, setQuestion] = useState(0)

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    // Desktop: the five steps of the method pass by sideways while the section holds still.
    mm.add('(min-width: 900px)', () => {
      const strip = root.querySelector('.method-strip')
      const distance = () => strip.scrollWidth - window.innerWidth
      const tween = gsap.to(strip, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.querySelector('.method'),
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      root.querySelectorAll('.method-step').forEach((step) => {
        gsap.from(step.querySelector('.method-word'), {
          yPercent: 60,
          autoAlpha: 0,
          ease: 'power2.out',
          scrollTrigger: { trigger: step, containerAnimation: tween, start: 'left 85%', end: 'left 45%', scrub: true },
        })
      })
      return () => tween.scrollTrigger?.kill()
    })
    gsap.from(root.querySelector('.board'), {
      rotate: -2,
      y: 60,
      autoAlpha: 0,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: { trigger: root.querySelector('.board'), start: 'top 85%' },
    })
    ScrollTrigger.refresh()
  })

  const text = studio.concepts[concept].texts[level]

  return (
    <section id="studio" className="studio section" ref={ref} aria-labelledby="studio-heading">
      <div className="shell section-head">
        <p className="label mono">{studio.label}</p>
        <h2 id="studio-heading" className="h-display serif">{studio.headline}</h2>
        <p className="lead muted">{studio.intro}</p>
      </div>

      <div className="method" aria-label="The teaching method">
        <ol className="method-strip">
          <li className="method-intro">
            <p className="mono">THE METHOD · FIVE MOVES, EVERY SESSION</p>
            <p className="serif">Two and a half hours, spent mostly doing.</p>
          </li>
          {studio.method.map((step, index) => (
            <li key={step.word} className="method-step">
              <span className="mono method-num">{String(index + 1).padStart(2, '0')} / 05</span>
              <span className="method-word serif">{step.word}</span>
              <span className="method-line">{step.line}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="shell">
        <RoomQuotes heading={roomQuotes.heading} quotes={roomQuotes.quotes} />
      </div>

      <div className="shell levels">
        <div className="levels-head">
          <h3 className="h-section serif">{studio.levelsHeading}</h3>
          <p>{studio.levelsIntro}</p>
        </div>
        <div className="concepts" role="tablist" aria-label="Concepts">
          {studio.concepts.map((c, index) => (
            <button key={c.name} role="tab" aria-selected={index === concept} className="chip" onClick={() => setConcept(index)}>{c.name}</button>
          ))}
        </div>
        <div className="level-switch" role="radiogroup" aria-label="Level">
          {studio.levels.map((l, index) => (
            <button key={l} role="radio" aria-checked={index === level} className={`level${index === level ? ' is-on' : ''}`} onClick={() => setLevel(index)}>
              {l}
            </button>
          ))}
          <span className="level-thumb" style={{ '--i': level }} aria-hidden="true" />
        </div>
        <div className="level-card" key={`${concept}-${level}`} aria-live="polite" data-cv="EXPLANATION · ADAPTED">
          <p className="mono">{studio.concepts[concept].name.toUpperCase()} · FOR {studio.levels[level].toUpperCase()}</p>
          <p className="serif">{text}</p>
        </div>
      </div>

      <div className="shell ask">
        <div className="ask-list">
          <h3 className="h-section serif">{studio.questionsHeading}</h3>
          <p>{studio.questionsIntro}</p>
          <ul>
            {studio.questions.map((item, index) => (
              <li key={item.q}>
                <button className={`ask-q${index === question ? ' is-on' : ''}`} onClick={() => setQuestion(index)} aria-pressed={index === question}>
                  {item.q}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="board glass" data-cv="TRAINER ANSWER">
          <p className="board-q mono">Q. {studio.questions[question].q}</p>
          <Handwritten text={studio.questions[question].a} />
          <p className="board-sign mono">— HARIS, IN SESSION</p>
        </div>
      </div>

    </section>
  )
}
