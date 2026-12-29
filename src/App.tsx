import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import ThreadExperience from './components/ThreadExperience'
import { loveConfig } from './config'
import './App.css'
import './BookExperience.css'
import './ThreadExperience.css'

export default function App() {
  useEffect(() => {
    document.title = `A Year of Us — ${loveConfig.girlfriendName}`
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    description?.setAttribute('content', 'A year of memories, mistakes, and love, told one page at a time.')
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ThreadExperience />
    </MotionConfig>
  )
}
