import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, X } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

function RelationshipQuiz() {
  const [index, setIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const isComplete = index >= loveConfig.quiz.length
  const current = loveConfig.quiz[index]

  const next = () => {
    setShowAnswer(false)
    setIndex((value) => value + 1)
  }

  return (
    <section className="quiz-section" aria-labelledby="quiz-heading">
      <span className="card-overline">A LITTLE CHECK-IN</span>
      <h3 id="quiz-heading">How well do you know us?</h3>
      <AnimatePresence mode="wait">
        {isComplete ? (
          <motion.div className="quiz-result" key="result" initial={{ y: 8 }} animate={{ y: 0 }}>
            <p>Conclusion: we’re still learning, laughing, and figuring it out—together.</p>
            <button type="button" className="inline-link" onClick={() => { setIndex(0); setShowAnswer(false) }}>Start again <ArrowRight size={15} /></button>
          </motion.div>
        ) : (
          <motion.div key={index} className="quiz-question" initial={{ x: 14 }} animate={{ x: 0 }} exit={{ x: -14 }}>
            <span className="quiz-progress">0{index + 1} / 0{loveConfig.quiz.length}</span>
            <h4>{current.question}</h4>
            {showAnswer ? <p className="quiz-answer"><HandwritingText>{current.answer}</HandwritingText></p> : <p className="quiz-prompt">I have a guess. Do you?</p>}
            <button type="button" className="inline-link" onClick={() => showAnswer ? next() : setShowAnswer(true)}>
              {showAnswer ? index === loveConfig.quiz.length - 1 ? 'See our result' : 'Next question' : 'Show me'} <ArrowRight size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function OpenWhen() {
  const [openedIndex, setOpenedIndex] = useState<number | null>(null)

  return (
    <section className="open-when-section" aria-labelledby="open-when-heading">
      <span className="overline"><span className="overline-rule" /> FOR ANOTHER DAY</span>
      <h2 id="open-when-heading">Open when…</h2>
      <div className="open-when-list">
        {loveConfig.openWhen.map((envelope, index) => {
          const isOpen = openedIndex === index
          return (
            <button
              type="button"
              key={envelope.title}
              className={`open-when-item ${isOpen ? 'is-open' : ''}`}
              onClick={() => setOpenedIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              <span className="envelope-number">0{index + 1}</span>
              <span className="envelope-label">{envelope.title}</span>
              <span className="mini-envelope" aria-hidden="true">
                <span className="mini-envelope-paper" />
                <span className="mini-envelope-pocket" />
                <motion.span className="mini-envelope-flap" animate={{ rotateX: isOpen ? -175 : 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} />
              </span>
              <ArrowDown className={`open-when-arrow ${isOpen ? 'is-open' : ''}`} size={16} />
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.span className="envelope-message" initial={{ height: 0, y: -8 }} animate={{ height: 'auto', y: 0 }} exit={{ height: 0, y: -8 }}>
                    <span><HandwritingText>{envelope.message}</HandwritingText></span>
                    <span className="fold-instruction">Tap this letter again to fold it away.</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function FinalSurprise() {
  const [open, setOpen] = useState(false)
  return (
    <section className="last-surprise" aria-live="polite">
      {!open ? (
        <button type="button" className="surprise-button" onClick={() => setOpen(true)}>
          <span className="card-overline">ONE LAST LITTLE SURPRISE</span>
          <span className="surprise-title">There’s one more thing.</span>
          <span className="inline-link">I’m listening <ArrowRight size={15} /></span>
        </button>
      ) : (
        <div className="surprise-reveal">
          <button type="button" className="surprise-close" aria-label="Close surprise" onClick={() => setOpen(false)}><X size={16} /></button>
          <span className="card-overline">JUST BETWEEN US</span>
          <p><HandwritingText>Even the ordinary moments feel a little more like home with you in them.</HandwritingText></p>
        </div>
      )}
    </section>
  )
}

export default function InteractiveSurprises({ mode = 'all' }: { mode?: 'all' | 'openWhen' | 'quiz' | 'surprise' }) {
  if (mode === 'openWhen') return <section className="surprises-section section-pad"><OpenWhen /></section>
  if (mode === 'quiz') return <section className="surprises-section section-pad"><RelationshipQuiz /></section>
  if (mode === 'surprise') return <section className="surprises-section section-pad"><FinalSurprise /></section>

  return (
    <section className="surprises-section section-pad" id="surprises">
      <div className="section-intro">
        <span className="overline"><span className="overline-rule" /> LITTLE THINGS TO OPEN</span>
        <h2>For the days<br /><em>in between.</em></h2>
      </div>
      <div className="surprises-layout">
        <OpenWhen />
        <div className="surprise-side">
          <RelationshipQuiz />
          <FinalSurprise />
        </div>
      </div>
    </section>
  )
}
