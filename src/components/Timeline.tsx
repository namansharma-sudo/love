import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

function TimelineChapter({ chapter, index }: {
  chapter: typeof loveConfig.timeline[number]
  index: number
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      className={`timeline-entry ${index % 2 === 1 ? 'timeline-entry-right' : ''}`}
      initial={{ opacity: 0.15, y: 30, rotateY: index % 2 === 0 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotateY: index % 2 === 0 ? 1.2 : -1.2, z: 8 }}
    >
      <span className="timeline-number">{chapter.chapter}</span>
      <div className="timeline-copy">
        <span className="timeline-kicker">CHAPTER {chapter.chapter}</span>
        <h3><HandwritingText startOnView>{chapter.title}</HandwritingText></h3>
        <button type="button" className="timeline-expand" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
          {expanded ? 'Fold this page' : 'Read this page'} <ArrowDown size={14} className={expanded ? 'is-turned' : ''} />
        </button>
        {expanded && <p className="timeline-story"><HandwritingText>{chapter.text}</HandwritingText></p>}
      </div>
    </motion.article>
  )
}

export default function Timeline({ chapterIndex }: { chapterIndex?: number }) {
  const chapters = chapterIndex === undefined
    ? loveConfig.timeline
    : loveConfig.timeline.slice(chapterIndex, chapterIndex + 1)
  if (!chapters.length) return null
  return (
    <section className="story-section section-pad" id="journey">
      <div className="section-intro">
        <span className="overline"><span className="overline-rule" /> CHAPTERS 01—07</span>
        <h2><HandwritingText startOnView>One year, in seven chapters.</HandwritingText></h2>
        <p>Not a perfect story. A real one—and one I’m grateful we get to tell.</p>
      </div>
      <div className="timeline">
        <div className="timeline-rail" aria-hidden="true">
          <motion.span
            className="timeline-progress"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        </div>
        {chapters.map((chapter, index) => <TimelineChapter chapter={chapter} index={index} key={chapter.chapter} />)}
      </div>
    </section>
  )
}
