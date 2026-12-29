import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, X } from 'lucide-react'
import HandwritingText from './HandwritingText'

type ScrollNoteProps = {
  label: string
  message: string
}

export default function ScrollNote({ label, message }: ScrollNoteProps) {
  const [unfolded, setUnfolded] = useState(false)

  return (
    <aside className="book-scroll-note">
      <span className="note-label">A NOTE IN THE MARGIN</span>
      <button type="button" className="note-toggle" aria-expanded={unfolded} onClick={() => setUnfolded((value) => !value)}>
        {label} <ArrowDown size={14} className={unfolded ? 'note-arrow is-unfolded' : 'note-arrow'} />
      </button>
      <AnimatePresence initial={false}>
        {unfolded && (
          <motion.div className="note-paper" initial={{ height: 0, y: -8 }} animate={{ height: 'auto', y: 0 }} exit={{ height: 0, y: -8 }}>
            <p><HandwritingText>{message}</HandwritingText></p>
            <button type="button" className="note-close" aria-label="Fold this note away" onClick={() => setUnfolded(false)}><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  )
}
