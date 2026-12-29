import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Bus, Cherry, Cookie, Headphones, Pizza, ShoppingBag } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

function EarphonesMemory() {
  const [revealed, setRevealed] = useState(false)
  return (
    <motion.article className="memory-card earphones-memory" whileHover={{ y: -4, rotateX: 1, rotateY: -1 }}>
      <span className="card-overline">01 / THE BUS RIDE</span>
      <h3>The Great Earphones<br /><em>Mystery.</em></h3>
      <p><HandwritingText>{loveConfig.memories.earphonesIntroduction}</HandwritingText></p>
      <div className="bus-illustration">
        <motion.div className="bus-icon" initial={{ x: -24 }} animate={{ x: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <Bus size={76} strokeWidth={1.1} aria-hidden="true" />
        </motion.div>
        <span className="road-line" />
        <button className={`earphones-button ${revealed ? 'revealed' : ''}`} onClick={() => setRevealed(!revealed)} aria-expanded={revealed} aria-label={revealed ? 'Hide the earphones note' : 'Find the lost earphones'}>
          <Headphones size={27} strokeWidth={1.4} />
        </button>
      </div>
      <div className="memory-reveal" aria-live="polite">
        {revealed ? <p><HandwritingText>{loveConfig.memories.earphonesMessage}</HandwritingText></p> : <button className="inline-link" onClick={() => setRevealed(true)}>Find the earphones <ArrowRight size={15} /></button>}
      </div>
    </motion.article>
  )
}

function FoodMemory() {
  const [captionIndex, setCaptionIndex] = useState(-1)
  const foodIcons = [<Pizza key="pizza" />, <Cookie key="cookie" />, <Cherry key="cherries" />]
  return (
    <motion.article className="memory-card food-memory" whileHover={{ y: -4, rotateX: 1, rotateY: 1 }}>
      <span className="card-overline">02 / SOMETHING DELICIOUS</span>
      <h3>Your food<br /><em>diary.</em></h3>
      <p><HandwritingText>{loveConfig.memories.foodIntroduction}</HandwritingText></p>
      <div className="food-notes">
        {foodIcons.map((icon, index) => (
          <button type="button" className={captionIndex === index ? 'selected' : ''} key={index} aria-label={`Read food note ${index + 1}`} onClick={() => setCaptionIndex(index)}>
            {icon}
          </button>
        ))}
      </div>
      <p className="food-caption" aria-live="polite"><HandwritingText>{captionIndex >= 0 ? loveConfig.memories.foodCaptions[captionIndex] : "A little menu of messages, just for you."}</HandwritingText></p>
    </motion.article>
  )
}

function ShoppingMemory() {
  const [bagCount, setBagCount] = useState(1)
  const addBag = () => setBagCount((count) => count >= 5 ? 1 : count + 1)
  return (
    <motion.article className="memory-card shopping-memory" whileHover={{ y: -4, rotateX: 1, rotateY: -1 }}>
      <span className="card-overline">03 / JUST ONE MORE THING</span>
      <h3>Just one<br /><em>more thing.</em></h3>
      <p><HandwritingText>{loveConfig.memories.shoppingIntroduction}</HandwritingText></p>
      <button type="button" className="shopping-bags" onClick={addBag} aria-live="polite" aria-label={`${bagCount} shopping bag${bagCount === 1 ? '' : 's'}. Tap to add another.`}>
        {Array.from({ length: bagCount }, (_, index) => (
          <motion.div className="shopping-bag" key={index} initial={{ opacity: 0, y: 12, rotate: -8, rotateY: 25 }} animate={{ opacity: 1, y: 0, rotate: index % 2 ? 5 : -5, rotateY: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
            <ShoppingBag size={36} strokeWidth={1.15} />
          </motion.div>
        ))}
      </button>
      {bagCount > 1 && <p className="shopping-message" aria-live="polite"><HandwritingText>{loveConfig.memories.shoppingMessage}</HandwritingText></p>}
      <button type="button" className="inline-link shopping-trigger" onClick={addBag}>
        Just One More Thing <ArrowRight size={15} />
      </button>
    </motion.article>
  )
}

export default function MemoryCards({ kind = 'all' }: { kind?: 'all' | 'earphones' | 'food' | 'shopping' }) {
  const memories = {
    earphones: <EarphonesMemory />,
    food: <FoodMemory />,
    shopping: <ShoppingMemory />,
  }

  return (
    <section className="memory-section section-pad" id="little-things">
      <div className="section-intro">
        <span className="overline"><span className="overline-rule" /> THINGS I REMEMBER ABOUT YOU</span>
        <h2>The little things<br /><em>are the big things.</em></h2>
      </div>
      <div className="memory-grid">
        {kind === 'all' ? (
          <>
            <EarphonesMemory />
            <FoodMemory />
            <ShoppingMemory />
          </>
        ) : memories[kind]}
      </div>
    </section>
  )
}
