import { motion } from 'framer-motion'
import HardcoverArtwork from './HardcoverArtwork'
import PressedFlower from './PressedFlower'
import { loveConfig } from '../config'

type BookClosingProps = {
  onClosed: () => void
  onOpenAgain: () => void
}

export default function BookClosing({ onClosed, onOpenAgain }: BookClosingProps) {
  return (
    <main className="book-closing" aria-label="The book closes">
      <div className="book-closing-open-pages" aria-hidden="true">
        <PressedFlower className="closing-flower" />
        <span className="closing-note">{loveConfig.book.continued}</span>
      </div>
      <motion.button
        type="button"
        className="closing-hardcover"
        aria-label="Open our little book again"
        initial={{ rotateY: -164 }}
        animate={{ rotateY: 0 }}
        transition={{ duration: 1.65, ease: [0.65, 0, 0.25, 1] }}
        onAnimationComplete={onClosed}
        onClick={onOpenAgain}
      >
        <HardcoverArtwork />
      </motion.button>
    </main>
  )
}
