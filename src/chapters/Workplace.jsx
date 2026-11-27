import { useEffect, useMemo, useRef, useState } from 'react'
import { workplace, zones, copilotTasks, betterPrompt } from '../data/workplace.js'
import { opening } from '../data/chapters.js'
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion.js'

const TASKS = copilotTasks.map((t) => ({ ...zones.find((z) => z.id === t.zone), ask: t.ask }))

// Break a response into tokens (words, rows, slides) so it can stream in.
// Consecutive words with the same mark are grouped, so a detection box wraps the whole phrase.
function tokenize(blocks) {
  let index = 0
  const out = blocks.map((block) => {
    if (block.type === 'h') return { ...block, groups: [{ mark: null, words: block.text.split(' ').map((text) => ({ text, i: index++ })) }] }
    if (block.parts) {
      const groups = []
      for (const part of block.parts) {
        const mark = typeof part === 'string' ? null : part.mark
        const text = typeof part === 'string' ? part : part.text
        const words = text.split(/\s+/).filter(Boolean).map((w) => ({ text: w, i: index++ }))
        groups.push({ mark, words })
      }
      return { ...block, groups }
    }
    if (block.type === 'table') return { ...block, rowsAt: block.rows.map(() => index++) }
    if (block.type === 'slides') return { ...block, itemsAt: block.items.map(() => index++) }
    return block
  })
  return { blocks: out, total: index }
}

function Groups({ groups, shown, scan, tags }) {
  return groups.map((g, n) => {
    const words = g.words.map((w) => <span key={w.i} className={`w${w.i < shown ? ' is-in' : ''}`}>{w.text} </span>)
    if (!g.mark) return <span key={n}>{words}</span>
    return (
      <span key={n} className={`mk${scan ? ' is-detected' : ''}`} data-tag={`#${g.mark} ${tags[g.mark] || ''}`}>
        {words}
      </span>
    )
  })
}

function Response({ tokens, shown, scan, tags }) {
  const lis = tokens.blocks.filter((b) => b.type === 'li')
  return tokens.blocks.map((block, n) => {
    if (block.type === 'h') return <p key={n} className="resp-title"><Groups groups={block.groups} shown={shown} scan={scan} tags={tags} /></p>
    if (block.type === 'p') return <p key={n}><Groups groups={block.groups} shown={shown} scan={scan} tags={tags} /></p>
    if (block.type === 'li') {
      if (block !== lis[0]) return null
      return (
        <ul key={n}>
          {lis.map((li, k) => (
            <li key={k} className={li.groups[0].words[0].i < shown ? 'is-in' : ''}>
              <Groups groups={li.groups} shown={shown} scan={scan} tags={tags} />
            </li>
          ))}
        </ul>
      )
    }
    if (block.type === 'chat') {
      return (
        <div key={n} className={`resp-chat${block.groups[0].words[0].i < shown ? ' is-in' : ''}`}>
          <p className="mono">{block.who}</p>
          <p><Groups groups={block.groups} shown={shown} scan={scan} tags={tags} /></p>
        </div>
      )
    }
    if (block.type === 'table') {
      return (
        <table key={n} className="resp-table">
          <thead><tr>{block.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={row[0]} className={block.rowsAt[r] < shown ? 'is-in' : ''}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      )
    }
    if (block.type === 'slides') {
      return (
        <ol key={n} className="resp-slides">
          {block.items.map((parts, s) => {
            const part = parts[0]
            const text = typeof part === 'string' ? part : part.text
            const mark = typeof part === 'string' ? null : part.mark
            return (
              <li key={s} className={block.itemsAt[s] < shown ? 'is-in' : ''}>
                <span className="mono">{s + 1}</span>
                {mark ? <span className={`mk${scan ? ' is-detected' : ''}`} data-tag={`#${mark} ${tags[mark] || ''}`}>{text}</span> : <span>{text}</span>}
              </li>
            )
          })}
        </ol>
      )
    }
    return null
  })
}

function Stage({ task }) {
  const tokens = useMemo(() => tokenize(task.response), [task])
  const tags = useMemo(() => Object.fromEntries(task.review.filter((r) => r.mark).map((r) => [r.mark, r.tag])), [task])
  const [phase, setPhase] = useState('idle')
  const [typed, setTyped] = useState(0)
  const [shown, setShown] = useState(0)
  const [scan, setScan] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [note, setNote] = useState(false)
  const [run, setRun] = useState(0)
  const [seen, setSeen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // The prompt types itself, Copilot thinks, the answer streams in.
  useEffect(() => {
    setScan(false)
    setNote(false)
    if (!seen) return undefined
    if (prefersReducedMotion()) {
      setTyped(task.prompt.length); setShown(tokens.total); setPhase('done')
      return undefined
    }
    setTyped(0); setShown(0); setPhase('typing')
    const timers = []
    const step = Math.max(1, Math.round(task.prompt.length / 60))
    let chars = 0
    const typing = setInterval(() => {
      chars = Math.min(task.prompt.length, chars + step)
      setTyped(chars)
      if (chars >= task.prompt.length) {
        clearInterval(typing)
        setPhase('thinking')
        timers.push(setTimeout(() => {
          setPhase('streaming')
          let count = 0
          const streaming = setInterval(() => {
            count += 1
            setShown(count)
            if (count >= tokens.total) { clearInterval(streaming); setPhase('done') }
          }, tokens.total < 12 ? 240 : 45)
          timers.push(streaming)
        }, 850))
      }
    }, 22)
    timers.push(typing)
    return () => timers.forEach((t) => { clearInterval(t); clearTimeout(t) })
  }, [task, run, seen, tokens])

  // Scanning: a sweep across the answer, then the detections appear.
  const startScan = () => {
    if (scan) { setScan(false); return }
    if (prefersReducedMotion()) { setScan(true); return }
    setScanning(true)
    setTimeout(() => { setScanning(false); setScan(true) }, 1100)
  }

  const done = phase === 'done'
  return (
    <div className="copilot" ref={ref}>
      <div className="copilot-window panel" data-cv="COPILOT · LIVE TASK">
        <div className="copilot-bar">
          <span className="copilot-spark" aria-hidden="true" />
          <span className="copilot-name">Copilot</span>
          <span className="copilot-file mono">{task.file}</span>
        </div>

        <div className="copilot-body">
          <aside className="copilot-context" aria-label="What Copilot was given">
            <p className="mono">CONTEXT</p>
            {task.source.map((line, n) => <p key={n} className="ctx-line">{line}</p>)}
          </aside>

          <div className={`copilot-chat${scanning ? ' is-scanning' : ''}`}>
            <div className="ask-bubble">
              {task.prompt.slice(0, typed)}
              {phase === 'typing' && <span className="caret" />}
            </div>
            {phase === 'thinking' && <div className="thinking" aria-label="Copilot is working"><i /><i /><i /></div>}
            <div className={`answer${shown ? ' is-in' : ''}`} aria-live="polite">
              <Response tokens={tokens} shown={shown} scan={scan} tags={tags} />
            </div>
            <span className="scanline" aria-hidden="true" />
          </div>
        </div>

        <div className="copilot-controls">
          <button className="btn btn-glass" onClick={() => setRun((r) => r + 1)}>{done ? 'Run again' : 'Restart'}</button>
          <button className={`btn ${scan ? 'btn-pink' : 'btn-light'}`} onClick={startScan} disabled={!done} aria-pressed={scan}>
            {scanning ? 'Scanning…' : scan ? 'Hide detections' : 'Scan for errors'}
          </button>
          <button className="btn btn-glass" onClick={() => setNote((v) => !v)} disabled={!done} aria-pressed={note}>Trainer’s note</button>
        </div>
      </div>

      <div className="copilot-side">
        <div className={`detections panel${scan ? ' is-on' : ''}`}>
          <p className="mono">DETECTIONS</p>
          {scan ? (
            <ol>
              {task.review.map((r, n) => (
                <li key={r.text} style={{ '--d': `${n * 140}ms` }}>
                  <span className="det-tag mono">{r.mark ? `#${r.mark}` : '+'} {r.tag}</span>
                  <span>{r.text}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted">Nothing scanned yet. A trained eye checks before it trusts.</p>
          )}
        </div>
        <div className={`trainer-note${note ? ' is-on' : ''}`}>
          <p className="mono">TRAINER’S NOTE</p>
          <p className="serif">{note ? task.lesson : 'The principle a learner takes away.'}</p>
          {note && <p className="muted">Most people would have typed: “{task.weakPrompt}”</p>}
        </div>
      </div>
    </div>
  )
}

function BetterPrompt() {
  const [active, setActive] = useState(null)
  return (
    <div className="better shell">
      <div className="better-head">
        <h3 className="h-section serif">{betterPrompt.heading}</h3>
        <p className="muted">{betterPrompt.intro}</p>
      </div>
      <div className="better-body panel" data-cv="PROMPT ANALYSIS">
        <p className="better-weak"><span className="mono">WEAK</span><s>{betterPrompt.weak}</s></p>
        <p className="better-strong">
          <span className="mono">USEFUL</span>
          {betterPrompt.parts.map((part, index) => (
            <button key={part.label} className={`better-part p${index}${active === index ? ' is-on' : ''}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <span className="better-label mono">{part.label}</span>
              {part.text}{' '}
            </button>
          ))}
        </p>
        <p className="better-note muted" aria-live="polite">
          {active === null ? 'Audience · structure · boundaries · verification. Not length.' : <><strong className="mono">{betterPrompt.parts[active].label.toUpperCase()}</strong> {betterPrompt.parts[active].note}</>}
        </p>
      </div>
    </div>
  )
}

export function Workplace() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  useMotion(ref, (root) => {
    if (prefersReducedMotion()) return
    gsap.fromTo(root.querySelectorAll('.bridge-word'), { opacity: 0.1 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.bridge'), start: 'top 75%', end: 'bottom 45%', scrub: true },
    })
  })

  return (
    <section id="workplace" className="workplace section" ref={ref} aria-labelledby="workplace-heading">
      <div className="bridge shell" aria-hidden="true">
        <p className="serif">{opening.question.split(' ').map((w, n) => <span key={n} className="bridge-word">{w} </span>)}</p>
      </div>

      <div className="shell section-head">
        <p className="label mono">{workplace.act}</p>
        <h2 id="workplace-heading" className="h-display serif">{workplace.headline}</h2>
        <p className="lead muted">{workplace.intro}</p>
      </div>

      <div className="shell">
        <div className="task-chips" role="tablist" aria-label="Copilot tasks">
          {TASKS.map((t, index) => (
            <button key={t.id} role="tab" aria-selected={index === active} className="task-chip" onClick={() => setActive(index)}>
              <span className="mono">{String(index + 1).padStart(2, '0')}</span> {t.ask}
            </button>
          ))}
        </div>
        <Stage task={TASKS[active]} />
        <p className="small-note">{workplace.accuracy}</p>
      </div>

      <BetterPrompt />
    </section>
  )
}
