import { loveConfig } from '../config'
import PressedFlower from './PressedFlower'

export default function HardcoverArtwork() {
  return (
    <>
      <span className="book-cover-face book-cover-front">
        <span className="cover-top-rule" />
        <span className="cover-eyebrow">{loveConfig.book.coverSubheading}</span>
        <span className="cover-title">{loveConfig.book.coverTitle}</span>
        <span className="cover-description">{loveConfig.girlfriendName} <span className="cover-cross">×</span> {loveConfig.myName}</span>
        <PressedFlower className="cover-pressed-flower" />
        <span className="cover-bottom-rule" />
        <span className="cover-signature">{loveConfig.myName}</span>
      </span>
      <span className="book-cover-face book-cover-inside" aria-hidden="true" />
    </>
  )
}
