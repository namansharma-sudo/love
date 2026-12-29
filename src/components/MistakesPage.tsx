import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'
import ScrollNote from './ScrollNote'

export default function MistakesPage() {
  return (
    <section className="mistakes-page" aria-labelledby="mistakes-title">
      <span className="overline"><span className="overline-rule" /> CHAPTER 05 / MY MISTAKES</span>
      <h2 id="mistakes-title">Things I wish I had<br /><em>done better.</em></h2>
      <div className="mistakes-journal">
        {loveConfig.book.mistakesText.map((line, index) => (
          <p
            className={index === 1 ? 'crossed-out-line' : ''}
            key={line}
          >
            <HandwritingText delay={index * 420}>{line}</HandwritingText>
          </p>
        ))}
      </div>
      <ScrollNote label="A folded note" message={loveConfig.book.mistakesNote} />
    </section>
  )
}
