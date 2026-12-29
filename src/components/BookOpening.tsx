import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { loveConfig } from '../config'
import HardcoverArtwork from './HardcoverArtwork'
import HandwritingText from './HandwritingText'
import PressedFlower from './PressedFlower'

export type BookStage = 'closed' | 'opening' | 'first-page' | 'turning' | 'reading'

type BookOpeningProps = {
  stage: BookStage
  onOpen: () => void
  onCoverOpened: () => void
  onTurnPage: () => void
  onPageTurned: () => void
}

export default function BookOpening({ stage, onOpen, onCoverOpened, onTurnPage, onPageTurned }: BookOpeningProps) {
  const isCoverOpening = stage !== 'closed'
  const firstPageVisible = stage !== 'closed'
  const turnButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (stage === 'first-page') turnButtonRef.current?.focus()
  }, [stage])

  return (
    <main className="book-opening" aria-label="Open our story book">
      <div className="book-opening-top">
        <span className="book-wordmark">A YEAR OF US <span>—</span> A PERSONAL EDITION</span>
        <span className="book-edition"><PressedFlower className="book-edition-flower" /> JANUARY 26, 2026</span>
      </div>

      <div className="book-entry">
        <div className="book-entry-shadow" aria-hidden="true" />
        <div className="book-pages-block" aria-hidden="true" />
        <motion.article
          className="book-first-page"
          aria-hidden={stage !== 'first-page'}
          initial={false}
          animate={{
            opacity: firstPageVisible ? 1 : 0,
            rotateY: stage === 'turning' ? -174 : 0,
          }}
          transition={{
            opacity: { duration: 0 },
            rotateY: { duration: 0.88, ease: [0.35, 0.08, 0.18, 1] },
          }}
          onAnimationComplete={() => {
            if (stage === 'turning') onPageTurned()
          }}
        >
          <div className="book-first-page-content">
            <span className="book-running-title">OUR LITTLE BOOK <span>·</span> 01</span>
            <div className="book-first-page-quote">
              {loveConfig.book.firstPage.map((line, index) => (
                <p key={line}><HandwritingText start={stage === 'first-page'} delay={index * 520}>{line}</HandwritingText></p>
              ))}
            </div>
            <PressedFlower className="first-page-flower" />
            <button type="button" className="book-turn-button" onClick={onTurnPage} disabled={stage !== 'first-page'} ref={turnButtonRef}>
              So, turn the page <ArrowRight size={16} />
            </button>
            <span className="book-page-folio">01</span>
          </div>
        </motion.article>

        <motion.button
          type="button"
          className={`book-cover ${stage !== 'closed' ? 'book-cover-open' : ''}`}
          aria-label="Open the Our Story book"
          aria-hidden={stage === 'first-page' || stage === 'turning'}
          onClick={onOpen}
          disabled={stage !== 'closed'}
          initial={false}
          animate={{ rotateY: isCoverOpening ? -166 : 0 }}
          transition={{ duration: 1.55, ease: [0.65, 0, 0.25, 1] }}
          onAnimationComplete={() => {
            if (stage === 'opening') onCoverOpened()
          }}
        >
          <HardcoverArtwork />
        </motion.button>
      </div>

      <div className="book-opening-footer">
        <span>{stage === 'closed' ? 'TAP THE COVER TO BEGIN' : stage === 'opening' ? 'A STORY IS UNFOLDING' : stage === 'turning' ? 'THE PAGE IS TURNING' : 'A LITTLE BOOK, JUST FOR YOU'}</span>
        <span>MADE WITH CARE</span>
      </div>
    </main>
  )
}
