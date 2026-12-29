import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

export default function QuietPage() {
  return (
    <section className="quiet-page" aria-labelledby="quiet-title">
      <span className="overline"><span className="overline-rule" /> CHAPTER 04 / THE SILENT PAGES</span>
      <h2 id="quiet-title">Some pages<br /><em>were quiet.</em></h2>
      <div className="quiet-photo-placeholder" aria-label="Photograph placeholder for a quiet moment">
        <span>A photograph from a quiet moment</span>
      </div>
      <p className="quiet-handwritten-note"><HandwritingText delay={250}>{loveConfig.book.quietNote}</HandwritingText></p>
    </section>
  )
}
