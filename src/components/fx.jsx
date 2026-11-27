import { useEffect, useRef, useState } from 'react'
import { dither, datamosh, loadImage, reducedMotion, useInView, useScramble } from '../lib/fx.js'

// A photograph shown as a 1-bit dither in phosphor ink. It moshes in when first seen,
// and develops into the real photograph on hover (or when `developed` is true).
export function DitherImage({ src, alt = '', aspect = 4 / 3, columns = 150, ink = '#ff4fb0', crop = null, contrast = 1.3, developed = false, className = '', label }) {
  const canvasRef = useRef(null)
  const [ref, inView] = useInView({ threshold: 0.2 })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancel = () => {}
    let alive = true
    loadImage(src).then((img) => {
      if (!alive || !canvasRef.current) return
      dither(canvasRef.current, img, { columns, aspect, ink, crop, contrast })
      setReady(true)
    }).catch(() => {})
    return () => { alive = false; cancel() }
  }, [src, columns, aspect, ink, crop, contrast])

  useEffect(() => {
    if (!inView || !ready || reducedMotion()) return undefined
    return datamosh(canvasRef.current, { duration: 900 })
  }, [inView, ready])

  return (
    <div ref={ref} className={`dither${developed ? ' is-developed' : ''} ${className}`} style={{ aspectRatio: aspect }}>
      <img src={src} alt={alt} loading="lazy" className="dither-photo" />
      <canvas ref={canvasRef} className="dither-canvas" aria-hidden="true" />
      {label && <span className="cv-tag dither-tag" aria-hidden="true">{label}</span>}
    </div>
  )
}

// Computer-vision brackets that lock onto their content as it scrolls into view.
export function Tracked({ id = '01', label, conf = '0.97', children, className = '', as: Tag = 'div', live = false }) {
  const [ref, inView] = useInView({ threshold: 0.35 })
  const text = useScramble(`${id} · ${label} · ${conf}`, inView)
  const coordRef = useRef(null)

  useEffect(() => {
    if (!live || !inView || reducedMotion()) return undefined
    let frame
    const update = () => {
      const el = ref.current
      if (el && coordRef.current) {
        const b = el.getBoundingClientRect()
        coordRef.current.textContent = `x:${Math.round(b.left + b.width / 2)} y:${Math.round(b.top + b.height / 2)}`
      }
      frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [live, inView, ref])

  return (
    <Tag ref={ref} className={`tracked${inView ? ' is-locked' : ''} ${className}`}>
      {children}
      <span className="cv-corner tl" aria-hidden="true" />
      <span className="cv-corner tr" aria-hidden="true" />
      <span className="cv-corner bl" aria-hidden="true" />
      <span className="cv-corner br" aria-hidden="true" />
      {label && <span className="cv-tag" aria-hidden="true">{text}</span>}
      {live && <span className="cv-coord" ref={coordRef} aria-hidden="true" />}
    </Tag>
  )
}

export function Scramble({ text, className = '', as: Tag = 'span' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const out = useScramble(text, inView)
  return <Tag ref={ref} className={className} aria-label={text}><span aria-hidden="true">{out || ' '}</span></Tag>
}

// Hand-drawn marks with a slightly unsteady line, drawn on when seen.
const DOODLES = {
  underline: { viewBox: '0 0 300 24', d: 'M4 15 C 60 7, 120 19, 180 11 S 270 8, 296 13' },
  circle: { viewBox: '0 0 220 90', d: 'M118 8 C 50 4, 8 22, 10 46 C 12 74, 80 86, 140 82 C 196 78, 214 56, 208 36 C 202 14, 150 4, 92 12' },
  arrow: { viewBox: '0 0 140 80', d: 'M6 12 C 40 4, 90 18, 112 58 M 96 52 L 114 62 L 122 44' },
  arrowLeft: { viewBox: '0 0 140 80', d: 'M134 14 C 100 4, 46 18, 26 60 M 40 52 L 24 62 L 18 44' },
  sparkle: { viewBox: '0 0 60 60', d: 'M30 4 L 33 26 L 56 30 L 33 34 L 30 56 L 27 34 L 4 30 L 27 26 Z' },
  squiggle: { viewBox: '0 0 200 30', d: 'M4 16 Q 20 2, 36 16 T 68 16 T 100 16 T 132 16 T 164 16 T 196 16' },
}
export function Doodle({ kind = 'underline', className = '', color = 'var(--amber)' }) {
  const [ref, inView] = useInView({ threshold: 0.6 })
  const shape = DOODLES[kind]
  return (
    <svg ref={ref} className={`doodle doodle-${kind}${inView ? ' is-drawn' : ''} ${className}`} viewBox={shape.viewBox} aria-hidden="true" fill="none">
      <path d={shape.d} stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
    </svg>
  )
}

// Pixel pictograms for the rebus. Each row is a string; '#' is a lit pixel.
const ICONS = {
  gear: ['....##....', '.#.####.#.', '.########.', '..##..##..', '###....###', '###....###', '..##..##..', '.########.', '.#.####.#.', '....##....'],
  speech: ['.########.', '##########', '##.#.#.###', '##########', '##.#.#.###', '##########', '.########.', '...##.....', '..##......', '.#........'],
  hand: ['....#.....', '...###.#..', '.#.###.##.', '.#####.##.', '.########.', '.########.', '.#######..', '..######..', '...####...', '...####...'],
  plus: ['..........', '....##....', '....##....', '....##....', '.########.', '.########.', '....##....', '....##....', '....##....', '..........'],
  equals: ['..........', '..........', '.########.', '.########.', '..........', '..........', '.########.', '.########.', '..........', '..........'],
  eye: ['..........', '..######..', '.##....##.', '##..##..##', '#..####..#', '#..####..#', '##..##..##', '.##....##.', '..######..', '..........'],
  bulb: ['...####...', '..#....#..', '.#......#.', '.#..##..#.', '.#..##..#.', '..#....#..', '...#..#...', '...####...', '...####...', '....##....'],
}
export function PixelIcon({ name, className = '', title }) {
  const rows = ICONS[name]
  return (
    <svg className={`pixel-icon ${className}`} viewBox={`0 0 ${rows[0].length} ${rows.length}`} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'} shapeRendering="crispEdges">
      {rows.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" style={{ '--d': `${(x + y) * 18}ms` }} /> : null)))}
    </svg>
  )
}

// Soft blooms of light drifting behind everything.
export function Bloom() {
  return (
    <div className="bloom" aria-hidden="true">
      <span className="bloom-a" />
      <span className="bloom-b" />
      <span className="bloom-c" />
    </div>
  )
}

// A computer-vision reticle that follows the pointer, with its coordinates.
export function Reticle() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || reducedMotion()) return undefined
    const el = ref.current
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, frame
    const move = (e) => { tx = e.clientX; ty = e.clientY; el.classList.add('is-on') }
    const leave = () => el.classList.remove('is-on')
    const tick = () => {
      x += (tx - x) * 0.25
      y += (ty - y) * 0.25
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      el.dataset.coord = `${Math.round(tx)}, ${Math.round(ty + scrollY)}`
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <div className="reticle" ref={ref} aria-hidden="true"><span /></div>
}

// Blob tracking: drifting bodies of light, each boxed, numbered and linked to its neighbours.
export function BlobTracker({ className = '', count = 8 }) {
  const canvasRef = useRef(null)
  const [ref, inView] = useInView({ threshold: 0 }, false)

  useEffect(() => {
    if (!inView) return undefined
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let w = 0, h = 0, frame
    const pointer = { x: -999, y: -999 }
    const resize = () => {
      const box = canvas.getBoundingClientRect()
      w = box.width; h = box.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const blobs = Array.from({ length: count }, (_, i) => ({
      id: String(i + 1).padStart(2, '0'),
      ax: 0.15 + Math.random() * 0.7, ay: 0.15 + Math.random() * 0.7,
      fx: 0.00012 + Math.random() * 0.0002, fy: 0.0001 + Math.random() * 0.0002,
      px: Math.random() * 6, py: Math.random() * 6, r: 30 + Math.random() * 60,
      hue: i % 3 === 0 ? '255,176,74' : '255,79,176',
    }))
    const onMove = (e) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('resize', resize)
    const still = reducedMotion()
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const pts = blobs.map((b) => ({
        ...b,
        x: (b.ax + Math.sin(t * b.fx + b.px) * 0.14) * w,
        y: (b.ay + Math.cos(t * b.fy + b.py) * 0.14) * h,
      }))
      if (pointer.x > -900) pts.push({ id: 'YOU', x: pointer.x, y: pointer.y, r: 26, hue: '255,255,255', you: true })
      ctx.globalCompositeOperation = 'lighter'
      for (const p of pts) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.8)
        g.addColorStop(0, `rgba(${p.hue},0.38)`)
        g.addColorStop(1, `rgba(${p.hue},0)`)
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.8, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
      ctx.lineWidth = 1
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < Math.min(w, h) * 0.42) {
            ctx.strokeStyle = `rgba(255,140,200,${0.35 * (1 - d / (Math.min(w, h) * 0.42))})`
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke()
          }
        }
      }
      ctx.font = '10px "Geist Mono", monospace'
      for (const p of pts) {
        const s = p.r
        ctx.strokeStyle = p.you ? 'rgba(255,255,255,0.9)' : 'rgba(255,79,176,0.85)'
        ctx.strokeRect(p.x - s / 2, p.y - s / 2, s, s)
        ctx.fillStyle = p.you ? '#fff' : '#ff8fd0'
        ctx.fillText(`#${p.id} ${Math.round(p.x)},${Math.round(p.y)}`, p.x - s / 2, p.y - s / 2 - 5)
      }
      if (!still) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [inView, count])

  return <div ref={ref} className={`blobs ${className}`} aria-hidden="true"><canvas ref={canvasRef} /></div>
}

// Hexagonal training-focus badges, in the spirit of learning-platform achievement badges.
const BADGE_ICONS = {
  copilot: (
    <path d="M7 15.5c0-2 1.2-3.2 2.6-4.3L12 9.4l2.4 1.8c1.4 1.1 2.6 2.3 2.6 4.3M9 8.5c.6-1.6 1.6-2.5 3-2.5s2.4.9 3 2.5M8 16.5h8" />
  ),
  chat: <path d="M6 7.5h12v7.5h-6.5L8 17.5V15H6z M9 10.5h6 M9 12.8h4" />,
  agent: <path d="M8 9h8v7H8z M12 9V6.5 M10.4 12h.01 M13.6 12h.01 M10.5 14.2h3 M6 12.5h2 M16 12.5h2" />,
  shield: <path d="M12 5.5l6 2.2v4.1c0 3.4-2.5 5.7-6 6.7-3.5-1-6-3.3-6-6.7V7.7z M9.3 12.1l1.9 1.9 3.6-3.7" />,
}
export function BadgeIcon({ name }) {
  return (
    <svg className="badge-hex" viewBox="0 0 48 52" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${name}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--b1)" />
          <stop offset="1" stopColor="var(--b2)" />
        </linearGradient>
      </defs>
      <path d="M24 2l20 11.5v25L24 50 4 38.5v-25z" fill={`url(#bg-${name})`} />
      <path d="M24 6.5l16 9.2v20.6L24 45.5 8 36.3V15.7z" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <g transform="translate(12 13)" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {BADGE_ICONS[name]}
      </g>
    </svg>
  )
}
