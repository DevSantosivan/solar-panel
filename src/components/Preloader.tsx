import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const WORD = 'SOLARA'.split('')

/** Full-screen brand intro shown once per browser session. */
export default function Preloader() {
  const reduce = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('solara-intro') === '1'
    } catch {
      seen = false
    }
    if (reduce || seen) {
      setGone(true)
      return
    }

    document.body.style.overflow = 'hidden'
    try {
      sessionStorage.setItem('solara-intro', '1')
    } catch {
      /* private mode: intro simply shows each visit */
    }

    const t1 = window.setTimeout(() => setLeaving(true), 1650)
    const t2 = window.setTimeout(() => {
      setGone(true)
      document.body.style.overflow = ''
    }, 2400)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      document.body.style.overflow = ''
    }
  }, [reduce])

  if (gone) return null

  return (
    <div className={`preloader${leaving ? ' preloader--leave' : ''}`} aria-hidden="true">
      <div className="preloader__word">
        {WORD.map((ch, i) => (
          <span key={`${ch}-${i}`} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
            {ch}
          </span>
        ))}
      </div>
      <span className="preloader__line" />
      <span className="preloader__tag">Solar &bull; Power &bull; Innovation</span>
    </div>
  )
}
