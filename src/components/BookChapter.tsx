import type { ReactNode } from 'react'

type BookChapterProps = {
  id: string
  number: string
  label: string
  page: string
  note: string
  total?: number
  last?: boolean
  children: ReactNode
}

export default function BookChapter({ id, number, label, page, note, total = 1, last = false, children }: BookChapterProps) {
  return (
    <section
      className={`book-chapter ${last ? 'book-chapter-last' : ''}`}
      id={id}
      aria-label={`Page ${number}: ${label}`}
    >
      <div className="book-spread">
        <aside className="book-left-page">
          <span className="book-running-title">OUR STORY <span>·</span> 2026</span>
          <span className="book-chapter-number" aria-hidden="true">{number}</span>
          <span className="book-chapter-label">CHAPTER {number} / {String(total).padStart(2, '0')}</span>
          <h2>{label}</h2>
          <p className="book-margin-note">{note}</p>
          <span className="book-page-folio">{page}</span>
        </aside>
        <div className="book-right-page">
          <div className="book-content">{children}</div>
          <span className="book-page-folio book-page-folio-right">{page}</span>
        </div>
      </div>
    </section>
  )
}
