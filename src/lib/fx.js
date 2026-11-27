// Visual effects shared across the site: 1-bit dithering, text scrambling, visibility, scroll velocity.
import { useEffect, useRef, useState } from 'react'

// 8×8 Bayer matrix for ordered dithering.
const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
].map((row) => row.map((v) => (v + 0.5) / 64))

const imageCache = new Map()
export function loadImage(src) {
  if (!imageCache.has(src)) {
    imageCache.set(src, new Promise((resolve, reject) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    }))
  }
  return imageCache.get(src)
}

const hexToRgb = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

// Draws `img` into `canvas` as a 1-bit ordered dither, `columns` pixels wide, in one ink colour.
// `fit` 'cover' crops to the canvas aspect ratio. `crop` is an optional [x, y, w, h] in 0–1 units.
export function dither(canvas, img, { columns = 160, aspect = 1, ink = '#ff4fb0', paper = null, contrast = 1.25, gamma = 1, crop = null } = {}) {
  const w = Math.max(8, Math.round(columns))
  const h = Math.max(8, Math.round(w / aspect))
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight
  if (crop) {
    sx = crop[0] * sw; sy = crop[1] * sh; sw = crop[2] * sw; sh = crop[3] * sh
  }
  const srcAspect = sw / sh
  if (srcAspect > aspect) { const nw = sh * aspect; sx += (sw - nw) / 2; sw = nw } else { const nh = sw / aspect; sy += (sh - nh) / 2; sh = nh }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
  const data = ctx.getImageData(0, 0, w, h)
  const px = data.data
  const [ir, ig, ib] = hexToRgb(ink)
  const paperRgb = paper ? hexToRgb(paper) : null
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      let l = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255
      l = Math.pow(Math.min(1, Math.max(0, (l - 0.5) * contrast + 0.5)), gamma)
      const on = l > BAYER[y % 8][x % 8]
      if (on) { px[i] = ir; px[i + 1] = ig; px[i + 2] = ib; px[i + 3] = 255 }
      else if (paperRgb) { px[i] = paperRgb[0]; px[i + 1] = paperRgb[1]; px[i + 2] = paperRgb[2]; px[i + 3] = 255 }
      else px[i + 3] = 0
    }
  }
  ctx.putImageData(data, 0, 0)
}

// A short datamosh burst: smear horizontal slices of the canvas, then restore it.
export function datamosh(canvas, { duration = 700, onDone } = {}) {
  const ctx = canvas.getContext('2d')
  const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const start = performance.now()
  let frame
  const tick = (now) => {
    const t = (now - start) / duration
    if (t >= 1) {
      ctx.putImageData(snapshot, 0, 0)
      onDone?.()
      return
    }
    ctx.putImageData(snapshot, 0, 0)
    const strength = 1 - t
    const slices = Math.ceil(10 * strength)
    for (let s = 0; s < slices; s++) {
      const y = Math.floor(Math.random() * canvas.height)
      const h = Math.max(1, Math.floor(Math.random() * canvas.height * 0.12))
      const dx = Math.round((Math.random() - 0.3) * canvas.width * 0.25 * strength)
      ctx.drawImage(canvas, 0, y, canvas.width, h, dx, y + Math.round((Math.random() - 0.5) * 3), canvas.width, h)
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useInView(options = { threshold: 0.25 }, once = true) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (once) observer.disconnect()
      } else if (!once) setInView(false)
    }, options)
    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return [ref, inView]
}

const GLYPHS = '▓▒░█▚▞#%&@$/\\<>01'
// Resolves random glyphs into the final text, left to right.
export function useScramble(text, active, speed = 28) {
  const [out, setOut] = useState(active ? '' : text)
  useEffect(() => {
    if (!active) return undefined
    if (reducedMotion()) {
      setOut(text)
      return undefined
    }
    let step = 0
    const total = text.length + 8
    const timer = setInterval(() => {
      step += 1
      const settled = Math.max(0, step - 8)
      let s = text.slice(0, settled)
      for (let i = settled; i < Math.min(text.length, step); i++) s += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]
      setOut(s)
      if (step >= total) {
        clearInterval(timer)
        setOut(text)
      }
    }, speed)
    return () => clearInterval(timer)
  }, [text, active, speed])
  return out
}
