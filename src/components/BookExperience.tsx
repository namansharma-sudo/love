import { useEffect, useRef, useState, type TouchEvent, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import BookChapter from './BookChapter'
import BookClosing from './BookClosing'
import BookOpening, { type BookStage } from './BookOpening'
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
import PhotoGallery from './PhotoGallery'
import QuietPage from './QuietPage'
import ScrollNote from './ScrollNote'
import Timeline from './Timeline'
import { loveConfig } from '../config'

function BookReader({ onCloseBook }: { onCloseBook: () => void }) {
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [turningTo, setTurningTo] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)

  const pages = [
    {
      id: 'beginning',
      label: 'How our story began',
      note: loveConfig.book.firstChapterNote,
      content: <BeginningMemory />,
    },
    ...loveConfig.timeline.map((chapter, index) => ({
      id: `journey-${chapter.chapter}`,
      label: chapter.title,
      note: chapter.text,
      content: <Timeline chapterIndex={index} />,
    })),
    {
      id: 'countdown',
      label: 'Since the day we met',
      note: 'One day, one conversation, the beginning of us.',
      content: <Countdown />,
    },
    ...Array.from({ length: Math.ceil(loveConfig.photos.length / 2) }, (_, index) => ({
      id: `photographs-${index + 1}`,
      label: 'The happy days',
      note: 'A few moments, kept close.',
      content: <PhotoGallery groupIndex={index} />,
    })),
    {
      id: 'difficult-days',
      label: 'Not-so-perfect pages',
      note: loveConfig.difficultDays.introduction,
      content: <DifficultDays />,
    },
    {
      id: 'difficult-note',
      label: 'A note in the margin',
      note: loveConfig.book.difficultPagesNote,
      content: <ScrollNote label="A small folded note" message={loveConfig.book.difficultPagesNote} />,
    },
    {
      id: 'quiet-pages',
      label: 'The silent pages',
      note: loveConfig.book.quietNote,
      content: <QuietPage />,
    },
    {
      id: 'mistakes',
      label: 'My mistakes',
      note: loveConfig.book.mistakesText[0],
      content: <MistakesPage />,
    },
    {
      id: 'anger',
      label: 'Your anger',
      note: loveConfig.book.angerText,
      content: <ForgivenessSpread side="anger" />,
    },
    {
      id: 'forgiveness',
      label: 'Your forgiveness',
      note: loveConfig.book.forgivenessText,
      content: <ForgivenessSpread side="forgiveness" />,
    },
    {
      id: 'earphones',
      label: 'The bus ride',
      note: loveConfig.memories.earphonesIntroduction,
      content: <MemoryCards kind="earphones" />,
    },
    {
      id: 'food',
      label: 'Her food diary',
      note: loveConfig.memories.foodIntroduction,
      content: <MemoryCards kind="food" />,
    },
    {
      id: 'shopping',
      label: 'Just one more thing',
      note: loveConfig.memories.shoppingIntroduction,
      content: <MemoryCards kind="shopping" />,
    },
    {
      id: 'cinema',
      label: 'The cinema corner',
      note: loveConfig.memories.actorMessage,
      content: <FavoriteThings kind="actor" />,
    },
    {
      id: 'biryani',
      label: 'The most important plate',
      note: loveConfig.memories.biryaniMessage,
      content: <FavoriteThings kind="biryani" />,
    },
    {
      id: 'open-when',
      label: 'Open when…',
      note: 'For the days in between.',
      content: <InteractiveSurprises mode="openWhen" />,
    },
    {
      id: 'relationship-quiz',
      label: 'A little check-in',
      note: 'We are still learning each other.',
      content: <InteractiveSurprises mode="quiz" />,
    },
    {
      id: 'surprise',
      label: 'One last little surprise',
      note: 'Just between us.',
      content: <InteractiveSurprises mode="surprise" />,
    },
    {
      id: 'letter',
      label: 'A letter, just for you',
      note: 'Some things deserve to be said slowly.',
      content: <LoveLetter />,
    },
    {
      id: 'last-page',
      label: 'To be continued',
      note: loveConfig.book.continued,
      content: <FinalSection onCloseBook={onCloseBook} />,
      last: true,
    },
  ]

  const turnPage = (nextIndex: number) => {
    if (turningTo !== null || nextIndex < 0 || nextIndex >= pages.length) return
    setDirection(nextIndex > pageIndex ? 1 : -1)
    setTurningTo(nextIndex)
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest('.photo-lightbox')) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      turnPage(pageIndex + 1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      turnPage(pageIndex - 1)
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStartX.current
    const end = event.changedTouches[0]?.clientX
    touchStartX.current = null
    if (start === null || end === undefined) return
    if (start - end > 65) turnPage(pageIndex + 1)
    if (end - start > 65) turnPage(pageIndex - 1)
  }

  const page = pages[pageIndex]

  return (
    <main className="book-reader" aria-label="Our story, one page at a time" onKeyDown={handleKeyDown} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="book-pages">
        <motion.div
          className="book-turning-page"
          key={page.id}
          initial={false}
          animate={{ rotateY: turningTo === null ? 0 : direction > 0 ? -180 : 180 }}
          transition={{ duration: 0.95, ease: [0.64, 0, 0.25, 1] }}
          onAnimationComplete={() => {
            if (turningTo === null) return
            setPageIndex(turningTo)
            setTurningTo(null)
          }}
          style={{ transformOrigin: direction > 0 ? 'left center' : 'right center' }}
        >
          <div className="book-turning-front">
            <BookChapter
              id={page.id}
              number={String(pageIndex + 1).padStart(2, '0')}
              label={page.label}
              page={String(pageIndex + 1).padStart(2, '0')}
              note={page.note}
              total={pages.length}
              last={page.id === 'last-page'}
            >
              {page.content}
            </BookChapter>
          </div>
          <div className="book-turning-back" aria-hidden="true">
            <span className="book-running-title">OUR LITTLE BOOK <span>·</span> {String(turningTo === null ? pageIndex + 1 : turningTo + 1).padStart(2, '0')}</span>
            <h2>{turningTo === null ? page.label : pages[turningTo]?.label}</h2>
            <span className="book-turn-back-note">A LITTLE MORE OF US</span>
          </div>
        </motion.div>
      </div>
      <nav className="book-page-controls" aria-label="Turn pages">
        <button type="button" className="book-page-control book-page-previous" onClick={() => turnPage(pageIndex - 1)} disabled={pageIndex === 0 || turningTo !== null}>
          <ArrowLeft size={15} aria-hidden="true" /> Previous page
        </button>
        <span className="book-page-progress" aria-live="polite">
          {String(pageIndex + 1).padStart(2, '0')} <span>/</span> {String(pages.length).padStart(2, '0')}
        </span>
        <button type="button" className="book-page-control book-page-next" onClick={() => turnPage(pageIndex + 1)} disabled={pageIndex === pages.length - 1 || turningTo !== null}>
          Turn the page <ArrowRight size={15} aria-hidden="true" />
        </button>
      </nav>
    </main>
  )
}

export default function BookExperience() {
  const [stage, setStage] = useState<BookStage | 'closing'>('closed')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [stage])

  return (
    <div className="book-experience">
      {stage === 'reading' ? (
        <BookReader onCloseBook={() => setStage('closing')} />
      ) : stage === 'closing' ? (
        <BookClosing onClosed={() => setStage('closed')} onOpenAgain={() => setStage('opening')} />
      ) : (
        <BookOpening
          stage={stage}
          onOpen={() => setStage('opening')}
          onCoverOpened={() => setStage('first-page')}
          onTurnPage={() => setStage('turning')}
          onPageTurned={() => setStage('reading')}
        />
      )}
    </div>
  )
}
