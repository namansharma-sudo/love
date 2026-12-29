import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

export default function PhotoGallery({ groupIndex = 0, showAll = false }: { groupIndex?: number; showAll?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [missingRevealed, setMissingRevealed] = useState(false)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStart = useRef<number | null>(null)
  const selectedPhoto = selectedIndex === null ? null : loveConfig.photos[selectedIndex]
  const photos = showAll ? loveConfig.photos : loveConfig.photos.slice(groupIndex * 2, groupIndex * 2 + 2)

  const closePhoto = useCallback(() => {
    const trigger = selectedIndex === null ? null : triggerRefs.current[selectedIndex]
    setSelectedIndex(null)
    window.setTimeout(() => trigger?.focus(), 0)
  }, [selectedIndex])

  const movePhoto = useCallback((direction: number) => {
    setSelectedIndex((index) => {
      if (index === null) return null
      return (index + direction + loveConfig.photos.length) % loveConfig.photos.length
    })
  }, [])

  useEffect(() => {
    if (selectedIndex === null) return
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePhoto()
      if (event.key === 'ArrowLeft') movePhoto(-1)
      if (event.key === 'ArrowRight') movePhoto(1)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, closePhoto, movePhoto])

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    event.stopPropagation()
    touchStart.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    event.stopPropagation()
    const start = touchStart.current
    const end = event.changedTouches[0]?.clientX
    touchStart.current = null
    if (start === null || end === undefined) return
    if (end - start > 55) movePhoto(-1)
    if (start - end > 55) movePhoto(1)
  }

  return (
    <section className="gallery-section section-pad" id="photographs" aria-labelledby="gallery-title">
      <div className="section-intro">
        <span className="overline"><span className="overline-rule" /> THE HAPPY DAYS</span>
        <h2 id="gallery-title">The pages that<br /><em>made me smile.</em></h2>
        <p>Each photograph keeps a little piece of this year. Open one to take a closer look.</p>
      </div>
      <div className={`photo-gallery-grid ${showAll ? 'photo-gallery-carousel' : ''}`}>
        {photos.map((photo, localIndex) => {
          const index = showAll ? localIndex : groupIndex * 2 + localIndex
          return (
            <motion.button
              className="photo-memory-card"
              key={photo.src}
              type="button"
              ref={(element) => { triggerRefs.current[index] = element }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open photograph ${index + 1}: ${photo.caption}`}
              whileHover={{ y: -5, rotateY: index % 2 === 0 ? 1 : -1 }}
              style={{ transformPerspective: 1000 }}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="photo-memory-number">{String(index + 1).padStart(2, '0')} / 06</span>
              <span className="photo-memory-caption"><HandwritingText>{photo.caption}</HandwritingText><ArrowRight size={15} aria-hidden="true" /></span>
            </motion.button>
          )
        })}
        {showAll && (
          <motion.button
            className="missing-card photo-missing-card"
            type="button"
            aria-label={missingRevealed ? 'The missing person is me; do not worry, we will meet soon' : 'Reveal who is missing'}
            aria-expanded={missingRevealed}
            onClick={() => setMissingRevealed((value) => !value)}
            whileHover={{ y: -5, rotateY: -1 }}
            style={{ transformPerspective: 1000 }}
          >
            <span className="missing-index">07 / 07</span>
            {missingRevealed ? (
              <span className="missing-answer">
                <strong>ME.</strong>
                <span>Don’t worry, we’ll meet soon.</span>
              </span>
            ) : (
              <span className="missing-content">
                <span className="overline">ONE LAST THING</span>
                <span className="missing-question">It’s missing someone…<br /><em>guess who?</em></span>
                <span className="text-link">Tap to reveal <ArrowRight size={15} aria-hidden="true" /></span>
              </span>
            )}
            <span className="missing-foot">A LITTLE SURPRISE FOR YOU</span>
          </motion.button>
        )}
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedPhoto && selectedIndex !== null && (
            <motion.div
              className="photo-lightbox-backdrop"
              initial={{ scale: 0.99 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.99 }}
              onClick={(event) => {
                if (event.target === event.currentTarget) closePhoto()
              }}
            >
              <motion.div
                className="photo-lightbox"
                role="dialog"
                aria-modal="true"
                aria-labelledby="photo-lightbox-caption"
                tabIndex={-1}
                initial={{ scale: 0.94, rotateY: -3, y: 14 }}
                animate={{ scale: 1, rotateY: 0, y: 0 }}
                exit={{ scale: 0.97, y: 8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <button type="button" className="lightbox-close" onClick={closePhoto} ref={closeRef} aria-label="Close photograph"><X size={19} /></button>
                <button type="button" className="lightbox-control lightbox-previous" onClick={() => movePhoto(-1)} aria-label="Previous photograph"><ArrowLeft size={18} /></button>
                <motion.img
                  key={selectedPhoto.src}
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  initial={{ scale: 0.98 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.25 }}
                />
                <button type="button" className="lightbox-control lightbox-next" onClick={() => movePhoto(1)} aria-label="Next photograph"><ArrowRight size={18} /></button>
                <div className="lightbox-caption" key={`${selectedPhoto.src}-caption`}>
                  <span>PHOTOGRAPH {String(selectedIndex + 1).padStart(2, '0')} / 06</span>
                  <p id="photo-lightbox-caption"><HandwritingText>{selectedPhoto.caption}</HandwritingText></p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  )
}
