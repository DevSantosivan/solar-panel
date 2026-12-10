import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP, gsap, parallaxScope, maskReveals, prefersReducedMotion } from '../lib/anim'

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  lede?: string
  crumbs?: { label: string; to?: string }[]
  current?: string
  sample?: boolean
  /** Full-bleed photo background (URL). */
  image?: string
  imageAlt?: string
}

/**
 * Shared cinematic hero for inner pages: breadcrumb line, masked serif
 * display title, lede, and a GSAP-scrubbed background parallax.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  current,
  sample,
  image,
  imageAlt,
}: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      parallaxScope({ current: ref.current } as React.RefObject<HTMLElement>)
      if (prefersReducedMotion()) return
      gsap.from('[data-phero-fade]', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
        delay: 0.1,
      })
      maskReveals({ current: ref.current } as React.RefObject<HTMLElement>)
    },
    { scope: ref },
  )

  return (
    <header className="phero" ref={ref}>
      {image && (
        <div className="phero__bg">
          <img src={image} alt={imageAlt ?? ''} data-parallax="12" />
        </div>
      )}
      <div className="phero__scrim" aria-hidden="true" />

      <div className="phero__inner">
        <nav className="phero__crumbs" data-phero-fade aria-label="Breadcrumb">
          {crumbs?.map((crumb) => (
            <span key={crumb.label}>
              {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
              <span className="sep" aria-hidden="true">
                {' '}
                ✦{' '}
              </span>
            </span>
          ))}
          <span aria-current="page">{current ?? eyebrow}</span>
        </nav>

        <span className="kicker" data-phero-fade>
          {eyebrow}
        </span>

        <h1 className="display-lg phero__title" data-mask data-mask-delay="0.1">
          <span className="accent-italic" data-mask-line>
            {title}
          </span>
        </h1>

        {lede && (
          <p className="lede phero__lede" data-phero-fade>
            {lede}
          </p>
        )}

        {sample && (
          <div className="phero__meta" data-phero-fade>
            <span className="sample-tag">Simulated academic concept</span>
          </div>
        )}
      </div>
    </header>
  )
}
