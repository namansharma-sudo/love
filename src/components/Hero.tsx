import { useMotionValue, useSpring, motion } from 'framer-motion'
import type { PointerEvent } from 'react'
import { ArrowDownRight, Snowflake } from 'lucide-react'
import { loveConfig } from '../config'

export default function Hero() {
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 18 })
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 18 })

  const tiltPhoto = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    rawRotateX.set(((bounds.top + bounds.height / 2 - event.clientY) / bounds.height) * 5)
    rawRotateY.set(((event.clientX - bounds.left - bounds.width / 2) / bounds.width) * 7)
  }

  const resetPhoto = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#home">OUR STORY<span>—</span></a>
        <div className="nav-links">
          <a href="#journey">The journey</a>
          <a href="#photographs">Photographs</a>
          <a href="#letter">The letter</a>
        </div>
      </nav>
      <header className="hero" id="home">
        <div className="hero-copy">
          <span className="overline"><span className="overline-rule" /> A LITTLE LOOK BACK</span>
          <h1>A Year<br />of <em>Us.</em></h1>
          <p>365 days, countless conversations, a few arguments, and memories I’ll always keep.</p>
          <a className="text-link" href="#journey">Start Our Story <ArrowDownRight size={17} strokeWidth={1.5} /></a>
          <span className="hero-note">TOGETHER SINCE JANUARY 26, 2026</span>
        </div>
        <motion.figure
          className="hero-photo"
          style={{ rotateX, rotateY, transformPerspective: 1100 }}
          onPointerMove={tiltPhoto}
          onPointerLeave={resetPhoto}
        >
          <img src={loveConfig.heroPhoto} alt={loveConfig.photos[0].alt} fetchPriority="high" />
          <figcaption><span>01 / 06</span><span>A year, held in a few frames</span></figcaption>
          <Snowflake className="hero-snowflake" size={22} strokeWidth={1.2} aria-hidden="true" />
        </motion.figure>
        <span className="hero-index" aria-hidden="true">01</span>
      </header>
    </>
  )
}
