import { motion } from 'framer-motion'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'
import PressedFlower from './PressedFlower'

export default function ForgivenessSpread({ side = 'both' }: { side?: 'both' | 'anger' | 'forgiveness' }) {
  const showAnger = side === 'both' || side === 'anger'
  const showForgiveness = side === 'both' || side === 'forgiveness'

  return (
    <section className="forgiveness-section" aria-label="Your anger and your forgiveness">
      <span className="overline"><span className="overline-rule" /> CHAPTER 06 / TWO SIDES OF US</span>
      <div className={`forgiveness-spread ${side !== 'both' ? 'forgiveness-single-leaf' : ''}`}>
        {showAnger && <motion.article
          className="forgiveness-leaf anger-leaf"
        >
          <span className="forgiveness-caption">LEFT PAGE</span>
          <h2>Your anger.</h2>
          <p><HandwritingText>{loveConfig.book.angerText}</HandwritingText></p>
          <span className="torn-paper-edge" aria-hidden="true" />
        </motion.article>}
        {showForgiveness && <motion.article
          className="forgiveness-leaf forgiveness-leaf-right"
        >
          <span className="forgiveness-caption">RIGHT PAGE</span>
          <h2>Your forgiveness.</h2>
          <p><HandwritingText delay={350}>{loveConfig.book.forgivenessText}</HandwritingText></p>
          <PressedFlower className="forgiveness-flower" />
        </motion.article>}
      </div>
    </section>
  )
}
