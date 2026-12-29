import { CalendarDays } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

export default function BeginningMemory() {
  const date = new Date(`${loveConfig.metDate}T00:00:00`).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <section className="beginning-memory" aria-labelledby="beginning-title">
      <span className="overline"><span className="overline-rule" /> THE FIRST PAGE</span>
      <h2 id="beginning-title"><HandwritingText>Once upon a time… it was us.</HandwritingText></h2>
      <p className="beginning-handwriting"><HandwritingText>{loveConfig.book.firstChapterNote}</HandwritingText></p>
      <span className="handwritten-date"><CalendarDays size={13} strokeWidth={1.4} /> {date}</span>
    </section>
  )
}
