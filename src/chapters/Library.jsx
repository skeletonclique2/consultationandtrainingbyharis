import { useEffect, useRef, useState } from 'react'
import { library, publications } from '../data/library.js'
import { useVisitor } from '../lib/visitor.jsx'
import { gsap, pauseScroll, prefersReducedMotion, useMotion } from '../lib/motion.js'

function Page({ pub, page, index }) {
  return (
    <article className={`page page-${pub.format}`} style={{ '--bg': pub.cover.bg, '--ink': pub.cover.ink }}>
      <header className="page-head mono">
        <span>{pub.number} · {pub.title}</span>
        <span>{index + 1} / {pub.pages.length}</span>
      </header>
      <h3 className="serif">{page.title}</h3>
      {page.lines && <div className="page-lines">{page.lines.map((l) => <p key={l}>{l}</p>)}</div>}
      {page.body && <div className="page-body">{page.body.map((p) => <p key={p}>{p}</p>)}</div>}
      <footer className="page-foot mono">Haris Aamir · portfolio material · 2026</footer>
    </article>
  )
}

function Reader({ pub, onClose }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const pageRef = useRef(null)
  const count = pub.pages.length

  useEffect(() => {
    pauseScroll(true)
    document.body.dataset.print = pub.id
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setIndex((i) => Math.min(count - 1, i + 1))
      if (event.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      pauseScroll(false)
      delete document.body.dataset.print
      window.removeEventListener('keydown', onKey)
    }
  }, [pub, count, onClose])

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return
    gsap.fromTo(pageRef.current, { autoAlpha: 0.2, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.35, ease: 'power3.out' })
  }, [index])

  return (
    <div className="reader" role="dialog" aria-modal="true" aria-label={pub.title}>
      <div className="reader-bar">
        <p><span className="mono">{pub.number}</span> <span className="serif">{pub.title}</span></p>
        <div className="reader-actions">
          <button className="btn btn-ghost-light" onClick={() => setZoom((z) => !z)} aria-pressed={zoom}>{zoom ? 'Fit page' : 'Zoom in'}</button>
          <button className="btn btn-ghost-light" onClick={() => window.print()}>Save as PDF</button>
          <button className="btn btn-light" onClick={onClose}>Close</button>
        </div>
      </div>
      <div className="reader-main">
        <ol className="reader-thumbs" aria-label="Pages">
          {pub.pages.map((page, i) => (
            <li key={page.title}>
              <button className={i === index ? 'is-on' : ''} onClick={() => setIndex(i)} aria-current={i === index ? 'page' : undefined}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span> {page.title}
              </button>
            </li>
          ))}
        </ol>
        <div className={`reader-stage${zoom ? ' is-zoom' : ''}`}>
          <div ref={pageRef} className="reader-page"><Page pub={pub} page={pub.pages[index]} index={index} /></div>
          <div className="reader-nav">
            <button className="btn btn-ghost-light" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>← Previous</button>
            <span className="mono">{index + 1} / {count}</span>
            <button className="btn btn-light" onClick={() => setIndex((i) => Math.min(count - 1, i + 1))} disabled={index === count - 1}>Next →</button>
          </div>
        </div>
      </div>
      {/* Every page, laid out for printing to PDF. */}
      <div className="print-doc" aria-hidden="true">
        {pub.pages.map((page, i) => <Page key={page.title} pub={pub} page={page} index={i} />)}
      </div>
    </div>
  )
}

export function Library() {
  const ref = useRef(null)
  const { pass, requirePass } = useVisitor()
  const [open, setOpen] = useState(null)

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    gsap.from(root.querySelectorAll('.book-slot'), {
      y: 120,
      autoAlpha: 0,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.12,
      scrollTrigger: { trigger: root.querySelector('.shelf'), start: 'top 85%' },
    })
  })

  // Covers lean towards the pointer.
  const tilt = (event) => {
    if (prefersReducedMotion()) return
    const card = event.currentTarget
    const box = card.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    card.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`)
  }
  const untilt = (event) => {
    event.currentTarget.style.setProperty('--rx', '0deg')
    event.currentTarget.style.setProperty('--ry', '0deg')
  }

  const openPub = (pub) => requirePass(`opened “${pub.title}” in the library`, () => setOpen(pub))

  return (
    <section id="library" className="library section" ref={ref} aria-labelledby="library-heading">
      <div className="shell section-head">
        <p className="label mono">LIBRARY</p>
        <h2 id="library-heading" className="h-display serif">{library.headline}</h2>
        <p className="lead muted">{library.intro}</p>
        <p className="library-status mono">{pass ? `OPEN FOR ${pass.name.toUpperCase()}` : 'LOCKED · VISITOR PASS REQUIRED'}</p>
      </div>

      <div className="shelf shell" data-cv="TRAINING MATERIAL · 4 DOCUMENTS">
        {publications.map((pub) => (
          <div key={pub.id} className="book-slot">
            <button className="book" onMouseMove={tilt} onMouseLeave={untilt} onClick={() => openPub(pub)} style={{ '--bg': pub.cover.bg, '--ink': pub.cover.ink }}>
              <span className="book-spine" aria-hidden="true" />
              <span className="book-cover">
                <span className="mono book-num">{pub.number}</span>
                <span className="serif book-title">{pub.title}</span>
                <span className="book-sub">{pub.subtitle}</span>
                {pub.tags && <span className="book-tags">{pub.tags.join(' · ')}</span>}
                <span className="mono book-by">HARIS AAMIR · {pub.kind.toUpperCase()}</span>
              </span>
              {!pass && <span className="book-lock mono" aria-hidden="true">PASS REQUIRED</span>}
            </button>
            <p className="book-caption">
              <span className="mono">{pub.kind}</span>
              <button className="link-arrow" onClick={() => openPub(pub)}>{pass ? 'Read it →' : 'Unlock and read →'}</button>
            </p>
          </div>
        ))}
      </div>
      <p className="shell small-note small-note-dark">{library.label}</p>

      {open && <Reader pub={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
