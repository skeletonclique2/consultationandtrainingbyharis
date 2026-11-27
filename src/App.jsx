import { useEffect, useRef } from 'react'
import { Nav, Hud } from './components/Chrome.jsx'
import { Bloom } from './components/fx.jsx'
import { Assistant } from './components/Assistant.jsx'
import { VisitorProvider } from './lib/visitor.jsx'
import { initSharedMotion, startSmoothScroll, ScrollTrigger } from './lib/motion.js'
import { Opening } from './chapters/Opening.jsx'
import { KeywordBand, FocusTracker, Cursor } from './components/Alive.jsx'
import { keywords } from './data/chapters.js'
import { Training } from './chapters/Training.jsx'
import { Workplace } from './chapters/Workplace.jsx'
import { Record } from './chapters/Record.jsx'
import { Studio } from './chapters/Studio.jsx'
import { Systems } from './chapters/Systems.jsx'
import { Library } from './chapters/Library.jsx'
import { Engagement } from './chapters/Engagement.jsx'

export default function App() {
  const mainRef = useRef(null)

  useEffect(() => {
    startSmoothScroll()
    let cleanup = () => {}
    document.fonts.ready.then(() => {
      cleanup = initSharedMotion(mainRef.current)
      ScrollTrigger.refresh()
    })
    return () => cleanup()
  }, [])

  return (
    <VisitorProvider>
      <Bloom />
      <Nav />
      <main ref={mainRef}>
        <Opening />
        <KeywordBand words={keywords} />
        <Training />
        <Workplace />
        <Record />
        <Studio />
        <Systems />
        <Library />
        <Engagement />
      </main>
      <Hud />
      <FocusTracker />
      <Cursor />
      <Assistant />
    </VisitorProvider>
  )
}
