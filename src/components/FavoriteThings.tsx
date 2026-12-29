import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Utensils } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

export default function FavoriteThings({ kind = 'all' }: { kind?: 'all' | 'actor' | 'biryani' }) {
  const [biryaniRevealed, setBiryaniRevealed] = useState(false)
  const [spoonMoved, setSpoonMoved] = useState(false)

  const revealBiryaniNote = () => {
    setSpoonMoved(true)
    setBiryaniRevealed(true)
  }

  return (
    <section className="favorites-section section-pad" id="favorites">
      <div className="section-intro">
        <span className="overline"><span className="overline-rule" /> HER FAVOURITE THINGS</span>
        <h2>Two things I<br /><em>know by heart.</em></h2>
      </div>
      <div className="favorites-grid">
        {kind !== 'biryani' && <motion.article className="favorite-card cinema-card" whileHover={{ y: -4, rotateY: -1.2 }}>
          <div className="favorite-art film-art">
            <img className="favorite-actor-photo" src={loveConfig.favouriteActorPhoto.src} alt={loveConfig.favouriteActorPhoto.alt} />
            <span className="film-label">A FILM-LOVER’S NOTE</span>
          </div>
          <div className="favorite-copy">
            <span className="card-overline">THE CINEMA CORNER</span>
            <h3>{loveConfig.favouriteActor}</h3>
            <p><HandwritingText>{loveConfig.memories.actorMessage}</HandwritingText></p>
            <p className="photo-credit">
              Photo: <a href={loveConfig.favouriteActorPhoto.source} target="_blank" rel="noreferrer">{loveConfig.favouriteActorPhoto.attribution}</a>
              {' · '}
              <a href={loveConfig.favouriteActorPhoto.license} target="_blank" rel="noreferrer">CC BY 3.0</a>
            </p>
          </div>
        </motion.article>}
        {kind !== 'actor' && <motion.article className="favorite-card biryani-card" whileHover={{ y: -4, rotateY: 1.2 }}>
          <div className="favorite-art biryani-art">
            <img className="favorite-food-photo" src={loveConfig.favouriteFoodPhoto.src} alt={loveConfig.favouriteFoodPhoto.alt} />
            <motion.button
              type="button"
              className="paper-spoon"
              aria-label="Move the spoon to reveal a biryani note"
              aria-pressed={spoonMoved}
              onClick={revealBiryaniNote}
              animate={{ rotate: spoonMoved ? 28 : -12, y: spoonMoved ? -5 : 0 }}
              transition={{ type: 'spring', stiffness: 170, damping: 13 }}
            >
              <Utensils size={23} strokeWidth={1.3} />
            </motion.button>
          </div>
          <div className="favorite-copy">
            <span className="card-overline">THE MOST IMPORTANT PLATE</span>
            <h3>{loveConfig.favouriteFood}</h3>
            {!biryaniRevealed ? (
              <button type="button" className="inline-link" onClick={revealBiryaniNote}>A small reminder <ArrowRight size={15} /></button>
            ) : (
              <p className="biryani-reveal" aria-live="polite"><HandwritingText>{loveConfig.memories.biryaniMessage}</HandwritingText></p>
            )}
            <p className="photo-credit">
              Photo: <a href={loveConfig.favouriteFoodPhoto.source} target="_blank" rel="noreferrer">{loveConfig.favouriteFoodPhoto.attribution}</a>
              {' · '}
              <a href={loveConfig.favouriteFoodPhoto.license} target="_blank" rel="noreferrer">Pexels license</a>
            </p>
          </div>
        </motion.article>}
      </div>
    </section>
  )
}
