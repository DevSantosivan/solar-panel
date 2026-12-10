import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'
import { NAV_LINKS } from '../data/content'

/**
 * Slim editorial nav bar. Turns solid after 28px of scroll.
 * Mobile: full-screen menu overlay (the one place framer-motion
 * handles transitions, per the design plan).
 */
export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <nav className={`nav ${solid ? 'nav--solid' : ''}`} aria-label="Primary">
        <div className="container nav__inner">
          <Link to="/" className="nav__brand" aria-label="SOLARA home">
            <Logo size={38} />
          </Link>

          <div className="nav__links">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <Link to="/quote" className="nav__cta">
            Free Assessment <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            className={`nav__burger${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mnav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => `mnav__link${isActive ? ' is-active' : ''}`}
                  >
                    <span className="mnav__num">{String(i + 1).padStart(2, '0')}</span>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mnav__foot">
              <Link to="/quote" className="btn btn--solid">
                Free Assessment
              </Link>
              <span className="small-note">
                Academic concept · BSHM – 4D · No data collected
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
