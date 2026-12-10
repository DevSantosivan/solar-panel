import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * App-lifetime Lenis instance. Native window scroll stays authoritative
 * (framer-motion useScroll and ScrollTrigger both keep working), Lenis
 * only smooths the wheel input. Disabled entirely under reduced motion.
 */
let instance: Lenis | null = null

export function getLenis(): Lenis | null {
  return instance
}

export function initLenis(): Lenis | null {
  if (instance) return instance
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  instance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  })

  instance.on('scroll', ScrollTrigger.update)

  const raf = (time: number) => {
    instance?.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  return instance
}

/** Jump (no smoothing) to an absolute scroll position. Used on route change. */
export function scrollToTopImmediate() {
  const lenis = getLenis()
  if (lenis) {
    lenis.scrollTo(0, { immediate: true })
  }
  window.scrollTo(0, 0)
}
