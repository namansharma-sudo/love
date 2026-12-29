import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'
import PressedFlower from './PressedFlower'

export default function FinalSection({ onCloseBook }: { onCloseBook?: () => void }) {
  return (
    <section className="final-section" aria-labelledby="last-page-title">
      <div className="last-page-copy">
        <span className="last-page-running-head">THE LAST PAGE</span>
        <div className="last-page-words" id="last-page-title">
          {loveConfig.book.lastPage.map((line, index) => (
            <p
              className={index === 2 ? 'last-page-final-line' : ''}
              key={line}
            >
              <HandwritingText delay={index * 700}>{line}</HandwritingText>
            </p>
          ))}
        </div>
        {onCloseBook ? (
          <button type="button" className="to-be-continued" onClick={onCloseBook}><HandwritingText>{loveConfig.book.continued}</HandwritingText></button>
        ) : (
          <p className="to-be-continued"><HandwritingText startOnView>{loveConfig.book.continued}</HandwritingText></p>
        )}
        {onCloseBook && <span className="last-page-close-hint">TAP TO CLOSE THE BOOK</span>}
        <PressedFlower className="last-page-flower" />
      </div>
    </section>
  )
}
