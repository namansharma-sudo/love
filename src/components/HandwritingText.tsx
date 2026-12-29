import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

type HandwritingTextProps = {
  children: string
  className?: string
  delay?: number
  start?: boolean
  startOnView?: boolean
  speed?: number
}

export default function HandwritingText({
  children,
  className,
  delay = 0,
  start = true,
  startOnView = true,
  speed = 19,
}: HandwritingTextProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(elementRef, { once: true, amount: 0.2 })
  const shouldStart = start && (!startOnView || inView)
  const [writing, setWriting] = useState({ text: '', characters: 0 })
  const characters = Array.from(children)
  const visibleText = writing.text === children
    ? characters.slice(0, writing.characters).join('')
    : ''

  useEffect(() => {
    if (!shouldStart) return

    let position = 0
    let intervalId: number | undefined
    const timeoutId = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setWriting({ text: children, characters: characters.length })
        return
      }

      intervalId = window.setInterval(() => {
        position += 1
        setWriting({ text: children, characters: position })
        if (position >= characters.length && intervalId !== undefined) window.clearInterval(intervalId)
      }, speed)
    }, delay)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [children, characters.length, delay, shouldStart, speed])

  return (
    <span ref={elementRef} className={['handwriting-text', className].filter(Boolean).join(' ')} role="text" aria-label={children}>
      <span aria-hidden="true">{shouldStart ? visibleText : ''}</span>
    </span>
  )
}
