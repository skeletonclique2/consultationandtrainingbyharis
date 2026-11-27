import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null

// Smooth, weighted scrolling. Skipped when the visitor asks for reduced motion.
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  // Scroll speed, eased, as a CSS variable (--v, 0–1) for the datamosh titles.
  let v = 0
  const root = document.documentElement
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
    const target = Math.min(1, Math.abs(lenis.velocity || 0) / 35)
    v += (target - v) * 0.18
    if (v < 0.002) v = 0
    root.style.setProperty('--v', v.toFixed(3))
  })
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function pauseScroll(paused) {
  if (!lenis) return
  paused ? lenis.stop() : lenis.start()
}

export function scrollToChapter(id) {
  const target = document.getElementById(id)
  if (!target) return
  if (lenis) lenis.scrollTo(target, { duration: 1.4 })
  else target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

// Runs GSAP code scoped to a component and cleans it up on unmount.
export function useMotion(scopeRef, build, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined
    const ctx = gsap.context(() => build(scopeRef.current), scopeRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

// Shared scroll choreography, applied by attribute so chapters stay readable:
//   data-split  — a headline whose words rise into place
//   data-rise   — a block that rises and fades in (children stagger if data-rise="stagger")
//   data-speed  — a picture or word that drifts at a different speed while scrolling
export function initSharedMotion(root) {
  if (prefersReducedMotion()) return () => {}
  const ctx = gsap.context(() => {
    root.querySelectorAll('[data-split]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines,words', mask: 'lines', linesClass: 'split-line' })
      gsap.from(split.words, {
        yPercent: 110,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.035,
        scrollTrigger: { trigger: el, start: 'top 85%' },
      })
    })

    root.querySelectorAll('[data-rise]').forEach((el) => {
      const targets = el.dataset.rise === 'stagger' ? el.children : el
      gsap.from(targets, {
        y: 48,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      })
    })

    root.querySelectorAll('[data-speed]').forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0.2
      gsap.fromTo(
        el,
        { yPercent: -speed * 50 },
        {
          yPercent: speed * 50,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  }, root)
  return () => ctx.revert()
}
