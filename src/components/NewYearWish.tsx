import { Snowflake, Sparkles } from 'lucide-react'
import { loveConfig } from '../config'
import HandwritingText from './HandwritingText'

export default function NewYearWish() {
  return (
    <section className="new-year-section section-pad" aria-labelledby="new-year-heading">
      <article className="new-year-card">
        <div className="new-year-overline">
          <Snowflake size={15} strokeWidth={1.4} aria-hidden="true" />
          <span>A WISH FOR THE YEAR AHEAD · {loveConfig.newYear.year}</span>
          <Snowflake size={15} strokeWidth={1.4} aria-hidden="true" />
        </div>
        <span className="new-year-to">For {loveConfig.girlfriendName}, with love</span>
        <h2 id="new-year-heading">Happy New Year,<br /><em>{loveConfig.girlfriendName}!</em></h2>
        <p className="new-year-message">{loveConfig.newYear.message}</p>
        <p className="new-year-handwriting"><Sparkles size={15} strokeWidth={1.4} aria-hidden="true" /><HandwritingText>{loveConfig.newYear.note}</HandwritingText></p>
        <span className="new-year-seal" aria-hidden="true">{loveConfig.newYear.year}</span>
      </article>
    </section>
  )
}
