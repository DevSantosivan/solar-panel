import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTopImmediate } from '../lib/lenis'

/** Resets scroll position on every route change (Lenis-aware). */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    scrollToTopImmediate()
  }, [pathname])
  return null
}
