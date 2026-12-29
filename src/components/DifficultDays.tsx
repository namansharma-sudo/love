import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

export default function DifficultDays() {
  return (
    <section className="difficult-section section-pad" id="difficult-days">
      <div className="difficult-inner">
        <span className="overline"><span className="overline-rule" /> THE DIFFICULT DAYS</span>
        <h2><HandwritingText>We weren’t perfect. That was never the point.</HandwritingText></h2>
        <p className="difficult-lede"><HandwritingText>{loveConfig.difficultDays.introduction}</HandwritingText></p>
        <div className="difficult-list">
          {loveConfig.difficultDays.moments.map((part, index) => (
            <div className="difficult-item" key={part}><span>0{index + 1}</span><p><HandwritingText delay={index * 250}>{part}</HandwritingText></p></div>
          ))}
        </div>
      </div>
    </section>
  )
}
