import { useRef, type ReactNode, type RefObject } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { loveConfig } from '../config'
import BeginningMemory from './BeginningMemory'
import Countdown from './Countdown'
import DifficultDays from './DifficultDays'
import FavoriteThings from './FavoriteThings'
import FinalSection from './FinalSection'
import ForgivenessSpread from './ForgivenessSpread'
import InteractiveSurprises from './InteractiveSurprises'
import LoveLetter from './LoveLetter'
import MemoryCards from './MemoryCards'
import MistakesPage from './MistakesPage'
import NewYearWish from './NewYearWish'
import PhotoGallery from './PhotoGallery'
import QuietPage from './QuietPage'
import ScrollNote from './ScrollNote'
import Timeline from './Timeline'
import HandwritingText from './HandwritingText'
import WinterDecor from './WinterDecor'

function ScrollReveal({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <motion.div
      className={`story-reveal ${className}`}
      id={id}
      initial={{ opacity: 0.08, scale: 0.84, y: 68, rotateX: 8, rotateZ: -0.8 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0, rotateZ: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 155, damping: 16, mass: 0.78 }}
      style={{ perspective: 1100 }}
    >
      {children}
    </motion.div>
  )
}

function ScrollThread({ target }: { target: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 })

  return (
    <motion.svg className="story-thread-progress" viewBox="0 0 32 100" preserveAspectRatio="none" aria-hidden="true">
      <path className="story-thread-track" d="M16 0 C5 12 27 24 16 36 S5 58 16 70 S27 88 16 100" />
      <motion.path className="story-thread-drawn" d="M16 0 C5 12 27 24 16 36 S5 58 16 70 S27 88 16 100" style={{ pathLength: progress }} />
    </motion.svg>
  )
}

function StoryHero({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const bookDrift = useTransform(scrollProgress, [0, 0.18], [0, 34])

  return (
    <section className="story-hero" aria-labelledby="story-title">
      <div className="story-hero-photo" aria-hidden="true">
        <img src={loveConfig.heroPhoto} alt="" fetchPriority="high" />
      </div>
      <div className="story-hero-grain" aria-hidden="true" />
      <div className="story-hero-layout">
        <div className="story-hero-copy">
          <span className="story-eyebrow">A PRIVATE EDITION · JANUARY 26, 2026</span>
          <h1 id="story-title">A Year<br /><em>of Us.</em></h1>
          <p>365 days, countless conversations, a few arguments, and memories I’ll always keep.</p>
          <a className="story-start-link" href="#story-beginning">Follow our thread <ArrowRight size={16} aria-hidden="true" /></a>
          <span className="story-hero-signoff">Made with care, for {loveConfig.girlfriendName}.</span>
        </div>

        <motion.div className="story-book-stage" style={{ y: bookDrift }}>
          <div className="story-book-shadow" aria-hidden="true" />
          <div className="story-book-pages" aria-hidden="true" />
          <div className="story-book">
            <div className="story-book-spine" aria-hidden="true" />
            <div className="story-book-cover">
              <span className="book-cover-edition">A YEAR OF US</span>
              <span className="book-cover-ornament" aria-hidden="true">✳</span>
              <span className="book-cover-name">{loveConfig.book.coverTitle}</span>
              <span className="book-cover-subtitle">{loveConfig.book.coverSubheading}</span>
              <span className="book-cover-couple">{loveConfig.girlfriendName} <i>×</i> {loveConfig.myName}</span>
            </div>
          </div>
          <span className="story-book-caption">A little book of us <span>—</span> 01</span>
        </motion.div>
      </div>
      <div className="hero-bus-route" aria-hidden="true">
        <span className="hero-bus-road" />
        <span className="hero-bus-road-marks" />
        <div className="hero-bus-motion">
          <div className="hero-bus-jiggle">
            <div className="hero-bus-model">
              <span className="hero-bus-roof" />
              <span className="hero-bus-side">
                <span className="hero-bus-route-number">26</span>
                <span className="hero-bus-window bus-window-one" />
                <span className="hero-bus-window bus-window-two" />
                <span className="hero-bus-window bus-window-three" />
                <span className="hero-bus-door" />
                <span className="hero-bus-side-stripe" />
              </span>
              <span className="hero-bus-front">
                <span className="hero-bus-windscreen" />
                <span className="hero-bus-headlight" />
                <span className="hero-bus-bumper" />
              </span>
              <span className="hero-bus-wheel bus-wheel-rear"><i /></span>
              <span className="hero-bus-wheel bus-wheel-front"><i /></span>
              <span className="hero-bus-shadow" />
            </div>
          </div>
        </div>
      </div>
      <a className="story-scroll-cue" href="#story-beginning" aria-label="Scroll to the beginning of the story">
        <span>SCROLL TO BEGIN</span><ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  )
}

export default function ThreadExperience() {
  const storyRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: storyRef, offset: ['start start', 'end end'] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 })

  return (
    <main className="thread-experience" ref={storyRef}>
      <WinterDecor />
      <ScrollThread target={storyRef} />
      <StoryHero scrollProgress={smoothProgress} />
      <div className="story-scroll-body">
        <ScrollReveal id="story-beginning" className="story-opening-page">
          <BeginningMemory />
          <Countdown />
        </ScrollReveal>
        <ScrollReveal className="new-year-reveal">
          <NewYearWish />
        </ScrollReveal>
        <ScrollReveal>
          <Timeline />
        </ScrollReveal>
        <ScrollReveal>
          <PhotoGallery showAll />
        </ScrollReveal>
        <ScrollReveal>
          <DifficultDays />
        </ScrollReveal>
        <ScrollReveal>
          <ScrollNote label="A small folded note" message={loveConfig.book.difficultPagesNote} />
        </ScrollReveal>
        <ScrollReveal>
          <QuietPage />
        </ScrollReveal>
        <ScrollReveal>
          <MistakesPage />
        </ScrollReveal>
        <ScrollReveal>
          <ForgivenessSpread />
        </ScrollReveal>
        <ScrollReveal>
          <MemoryCards />
        </ScrollReveal>
        <ScrollReveal>
          <FavoriteThings />
        </ScrollReveal>
        <ScrollReveal>
          <InteractiveSurprises />
        </ScrollReveal>
        <ScrollReveal>
          <LoveLetter />
        </ScrollReveal>
        <ScrollReveal className="story-ending-reveal">
          <FinalSection />
          <p className="story-final-signature"><HandwritingText startOnView>{`With love, ${loveConfig.myName}`}</HandwritingText></p>
        </ScrollReveal>
      </div>
    </main>
  )
}
