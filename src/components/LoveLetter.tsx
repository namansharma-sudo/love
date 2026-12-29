import { useState } from 'react'
import { motion } from 'framer-motion'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

type LetterPhase = 'closed' | 'opening' | 'open' | 'closing'

export default function LoveLetter() {
  const [phase, setPhase] = useState<LetterPhase>('closed')
  const open = phase === 'opening' || phase === 'open'
  const envelopeActive = phase !== 'closed'

  const toggle = () => {
    if (phase === 'closed') setPhase('opening')
    if (phase === 'open') setPhase('closing')
  }

  return (
    <section className="letter-section section-pad" id="letter">
      <div className="letter-heading">
        <span className="overline"><span className="overline-rule" /> A LETTER, JUST FOR YOU</span>
        <h2>Some things deserve<br /><em>to be said slowly.</em></h2>
        <p>There’s something I’ve wanted to tell you.</p>
      </div>
      <div
        className={`letter-envelope ${envelopeActive ? 'is-open' : ''}`}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={phase === 'open' ? 'Fold the letter closed' : 'Open the letter'}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('.letter-paper')) return
          toggle()
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            toggle()
          }
        }}
      >
        <motion.article
          className="letter-paper"
          initial={{ y: 20, scaleY: 0.38, rotateX: -4 }}
          animate={{ y: open ? 5 : 20, scaleY: open ? 1 : 0.38, rotateX: open ? 0 : -4 }}
          transition={{
            duration: phase === 'opening' ? 0.82 : phase === 'closing' ? 0.92 : 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: phase === 'opening' ? 0.46 : 0,
          }}
          onAnimationComplete={() => {
            if (phase === 'opening') setPhase('open')
            if (phase === 'closing') setPhase('closed')
          }}
        >
          <p className="letter-greeting"><HandwritingText start={open}>{`To ${loveConfig.girlfriendName},`}</HandwritingText></p>
          {loveConfig.letter.map((paragraph, index) => (
            <p key={paragraph}><HandwritingText start={open} delay={index * 180} speed={12}>{paragraph}</HandwritingText></p>
          ))}
          <p className="letter-signature"><HandwritingText start={open} delay={1800} speed={12}>{`With love, ${loveConfig.myName}`}</HandwritingText> <span aria-hidden="true">♥</span></p>
        </motion.article>
        <span className="envelope-back" />
        <span className="envelope-pocket" />
        <motion.span
          className="envelope-flap"
          animate={{ rotateX: open ? 180 : 0 }}
          transition={{
            duration: 0.62,
            ease: [0.22, 1, 0.36, 1],
            delay: phase === 'closing' ? 0.25 : 0,
          }}
        />
        <span className="letter-hint">{phase === 'open' ? 'TAP TO FOLD THE LETTER' : phase === 'closing' ? 'FOLDING THE LETTER…' : phase === 'opening' ? 'OPENING YOUR LETTER…' : 'TAP TO OPEN THE LETTER'}</span>
      </div>
    </section>
  )
}
