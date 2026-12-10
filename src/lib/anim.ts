import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

/* ------------------------------------------------------------------ */
/* Shared motion vocabulary. Everything reads from prefers-reduced-    */
/* motion; when reduced, animations resolve to their end state.        */
/* ------------------------------------------------------------------ */

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const EASE = 'power3.out'
export const EASE_EXPO = 'expo.out'

interface RevealOptions {
  y?: number
  x?: number
  duration?: number
  delay?: number
  stagger?: number
  start?: string
}

/**
 * Fade-and-rise reveal for every [data-reveal] inside `scope`.
 * Children with [data-reveal-child] stagger inside their parent group.
 */
export function revealScope(scope: RefObject<HTMLElement>, opts: RevealOptions = {}) {
  const { y = 34, duration = 1, start = 'top 85%' } = opts
  if (prefersReducedMotion()) return

  const targets = scope.current?.querySelectorAll<HTMLElement>('[data-reveal]')
  targets?.forEach((el) => {
    const delay = parseFloat(el.dataset.revealDelay ?? '0')
    gsap.from(el, {
      y,
      opacity: 0,
      duration,
      delay,
      ease: EASE,
      scrollTrigger: { trigger: el, start, once: true },
    })
  })
}

/** Masked line reveal: parent [data-mask] clips a child [data-mask-line]. */
export function maskReveals(scope: RefObject<HTMLElement>, opts: RevealOptions = {}) {
  const { duration = 1.1, start = 'top 85%' } = opts
  if (prefersReducedMotion()) return

  scope.current?.querySelectorAll<HTMLElement>('[data-mask]').forEach((mask) => {
    const line = mask.querySelector('[data-mask-line]')
    if (!line) return
    const delay = parseFloat(mask.dataset.maskDelay ?? '0')
    gsap.from(line, {
      yPercent: 115,
      duration,
      delay,
      ease: EASE_EXPO,
      scrollTrigger: { trigger: mask, start, once: true },
    })
  })
}

/** Staggered word rise for a heading. Splits on spaces, keeps <em> HTML. */
export function wordRise(el: HTMLElement, opts: { delay?: number; stagger?: number } = {}) {
  const { delay = 0, stagger = 0.045 } = opts
  if (prefersReducedMotion()) return

  const words: HTMLElement[] = []
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent ?? '').split(/(\s+)/)
      const frag = document.createDocumentFragment()
      parts.forEach((part) => {
        if (!part) return
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(' '))
        } else {
          const span = document.createElement('span')
          span.className = 'word-rise'
          span.textContent = part
          words.push(span)
          frag.appendChild(span)
        }
      })
      node.parentNode?.replaceChild(frag, node)
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk)
    }
  }
  Array.from(el.childNodes).forEach(walk)

  gsap.from(words, {
    yPercent: 120,
    opacity: 0,
    duration: 0.9,
    delay,
    stagger,
    ease: EASE_EXPO,
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  })
}

/** Slow parallax drift for [data-parallax] images inside `scope`. */
export function parallaxScope(scope: RefObject<HTMLElement>) {
  if (prefersReducedMotion()) return
  scope.current?.querySelectorAll<HTMLElement>('[data-parallax]').forEach((img) => {
    const amount = parseFloat(img.dataset.parallax ?? '12')
    gsap.fromTo(
      img,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })
}

/** Image clip-path wipe reveal for [data-clip] wrappers. */
export function clipReveals(scope: RefObject<HTMLElement>) {
  if (prefersReducedMotion()) return
  scope.current?.querySelectorAll<HTMLElement>('[data-clip]').forEach((wrap) => {
    gsap.from(wrap, {
      clipPath: 'inset(12% 6% 12% 6% round 4px)',
      opacity: 0.4,
      scale: 1.04,
      duration: 1.4,
      ease: EASE_EXPO,
      scrollTrigger: { trigger: wrap, start: 'top 82%', once: true },
    })
  })
}

/** Animated numeral counter for [data-count] elements. Runs once. */
export function counters(scope: RefObject<HTMLElement>) {
  scope.current?.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count ?? '0')
    const decimals = parseInt(el.dataset.countDecimals ?? '0', 10)
    const state = { val: 0 }
    const format = (v: number) =>
      decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-US')

    if (prefersReducedMotion()) {
      el.textContent = format(target)
      return
    }

    el.textContent = format(0)
    gsap.to(state, {
      val: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => {
        el.textContent = format(state.val)
      },
    })
  })
}

/**
 * Horizontal pinned showcase. Desktop only (min-width 901px): the track
 * translates horizontally while the section pins. Below that, CSS turns
 * the track into a native swipe row, so nothing is scroll-hijacked.
 */
export function horizontalPin(
  section: RefObject<HTMLElement>,
  track: RefObject<HTMLElement>,
  progress?: RefObject<HTMLElement>,
) {
  const mm = gsap.matchMedia()
  mm.add('(min-width: 901px)', () => {
    if (prefersReducedMotion()) return
    const el = track.current
    const sec = section.current
    if (!el || !sec) return

    const distance = () => el.scrollWidth - window.innerWidth
    const tween = gsap.to(el, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: sec,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (progress?.current) {
            progress.current.style.transform = `scaleX(${self.progress})`
          }
        },
      },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
      gsap.set(el, { clearProps: 'x' })
    }
  })
  return () => mm.revert()
}

/** Hero entrance timeline (scoped selectors). */
export function heroIntro() {
  if (prefersReducedMotion()) return
  const tl = gsap.timeline({ defaults: { ease: EASE_EXPO } })
  tl.from('[data-hero-kicker]', { y: 18, opacity: 0, duration: 0.8 }, 0.15)
    .from('[data-hero-word]', { yPercent: 120, duration: 1.1, stagger: 0.07 }, 0.25)
    .from('[data-hero-lede]', { y: 22, opacity: 0, duration: 0.9 }, 0.75)
    .from('[data-hero-cta]', { y: 18, opacity: 0, duration: 0.8 }, 0.9)
    .from('[data-hero-chip]', { y: 26, opacity: 0, scale: 0.94, duration: 1 }, 1)
    .from('[data-hero-cue]', { opacity: 0, duration: 1 }, 1.2)
  return tl
}
