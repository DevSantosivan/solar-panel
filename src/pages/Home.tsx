import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Marquee from '../components/Marquee'
import ProductCard from '../components/ProductCard'
import { PHOTOS, PACKAGES, BRAND, ACADEMIC, PLAN_STATS } from '../data/content'
import {
  useGSAP,
  wordRise,
  revealScope,
  parallaxScope,
  clipReveals,
  counters,
  horizontalPin,
  heroIntro,
} from '../lib/anim'

const SHOWCASE_MEDIA = [PHOTOS.whiteHouse, PHOTOS.farmGreen, PHOTOS.rooftopAngle]

const SEGMENTS = [
  {
    title: 'Households',
    text: 'Lower monthly bills and keep essential appliances running through outages with the Residential Hybrid (PKG-RES5).',
  },
  {
    title: 'Farms',
    text: 'Dependable power for irrigation, water pumping, milling, and cold storage with the Agricultural package (PKG-AGR8).',
  },
  {
    title: 'Businesses',
    text: 'Continuous power for restaurants, hotels, resorts, retail, and offices with the Commercial Hybrid (PKG-COM15).',
  },
]

export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  const showcaseRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const manifestoRef = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      heroIntro()
      revealScope(root)
      parallaxScope(root)
      clipReveals(root)
      counters(root)
      if (manifestoRef.current) wordRise(manifestoRef.current, { delay: 0.15 })
      const cleanupPin = horizontalPin(showcaseRef, trackRef, progressRef)
      return () => cleanupPin()
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero__bg">
          <img src={PHOTOS.heroFarm} alt="A solar farm under a wide Mindoro sky" />
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__inner">
          <span className="hero__kicker" data-hero-kicker>
            {ACADEMIC.badge}
          </span>

          <h1 className="display-xl hero__title">
            <span className="hero__mask">
              <span className="hero__word" data-hero-word>
                Reliable hybrid
              </span>
            </span>
            <span className="hero__mask">
              <span className="hero__word" data-hero-word>
                solar &amp; <em className="accent-italic">storage</em>
              </span>
            </span>
            <span className="hero__mask">
              <span className="hero__word" data-hero-word>
                for San Jose.
              </span>
            </span>
          </h1>

          <p className="lede hero__lede" data-hero-lede>
            Turn sunlight into dependable day-and-night electricity. SOLARA
            supplies, installs, and maintains Tier-1 solar PV systems, smart
            hybrid inverters, and LiFePO4 battery storage for homes, farms,
            and local enterprises.
          </p>

          <div className="hero__cta-row" data-hero-cta>
            <Link to="/quote" className="btn btn--solid">
              Get a Free Load &amp; Bill Assessment
            </Link>
            <Link to="/packages" className="btn btn--line">
              Compare Turnkey Packages
            </Link>
          </div>

          <div className="hero__bottom">
            <div className="hero__chips">
              <span className="hero__chip" data-hero-chip>DOE-accredited Tier-1 suppliers</span>
              <span className="hero__chip" data-hero-chip>Wind-rated to 240 km/h</span>
              <span className="hero__chip" data-hero-chip>Zero-export ready</span>
            </div>
            <span className="hero__cue" data-hero-cue>
              Scroll
            </span>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------------- MANIFESTO ---------------- */}
      <section className="section">
        <div className="container">
          <span className="kicker" data-reveal>
            The enterprise
          </span>
          <p className="manifesto__text manifesto" ref={manifestoRef}>
            Turn sunlight into <em>dependable electricity</em> — supplied,
            installed, and maintained by <span className="dim">one local team
            in San Jose, Occidental Mindoro.</span>
          </p>
          <p className="lede" data-reveal style={{ maxWidth: '62ch', marginTop: 30 }}>
            {BRAND.intro}
          </p>
        </div>
      </section>

      {/* ---------------- PINNED HORIZONTAL SHOWCASE ---------------- */}
      <section className="showcase" ref={showcaseRef}>
        <div className="container showcase__head">
          <div className="showcase__head-row">
            <div>
              <span className="kicker">Turnkey packages</span>
              <h2 className="display-md">
                Three buildings, <em className="accent-italic">three systems</em>.
              </h2>
            </div>
            <div className="showcase__progress" aria-hidden="true">
              <span ref={progressRef} />
            </div>
          </div>
        </div>

        <div className="showcase__viewport">
          <div className="showcase__track" ref={trackRef}>
            {PACKAGES.map((pkg, i) => (
              <article className={`spanel${i % 2 === 1 ? ' spanel--flip' : ''}`} key={pkg.code}>
                <div className="spanel__media">
                  <span className="spanel__index">0{i + 1}</span>
                  <img
                    src={SHOWCASE_MEDIA[i]}
                    alt={pkg.imgAlt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </div>
                <div className="spanel__body">
                  <span className="kicker">{pkg.code} · {pkg.size}</span>
                  <p className="display-sm">{pkg.benefit}</p>
                  <ul className="spanel__list">
                    {pkg.bom.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link to={`/packages/${pkg.code}`} className="link-arrow">
                    See {pkg.code} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PACKAGES TEASER ---------------- */}
      <section className="section">
        <div className="container">
          <div className="showcase__head-row" style={{ marginBottom: 46 }}>
            <div>
              <span className="kicker" data-reveal>
                Catalog
              </span>
              <h2 className="display-md" data-reveal>
                Packages, <em className="accent-italic">honestly priced</em>.
              </h2>
            </div>
            <Link to="/packages" className="link-arrow" data-reveal>
              All products &amp; services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="pgrid" data-reveal>
            {PACKAGES.map((pkg, i) => (
              <div className={`pgrid__item${i === 1 ? ' pgrid__item--tall' : ''}`} key={pkg.code}>
                <ProductCard
                  slug={pkg.code}
                  name={pkg.name}
                  img={pkg.img}
                  series={`${pkg.code} · ${pkg.price}`}
                  category={pkg.size}
                  summary={pkg.benefit}
                  index={i}
                  to={`/packages/${pkg.code}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PLAN STATS ---------------- */}
      <section className="section--tight section">
        <div className="container">
          <div className="stats" data-reveal>
            {PLAN_STATS.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat__num">
                  {s.count ? (
                    <span data-count={Number(s.num)} data-count-decimals={0}>
                      0
                    </span>
                  ) : (
                    <span>{s.num}</span>
                  )}
                  <span className="suffix">{s.suffix}</span>
                </span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
          <p className="small-note" style={{ marginTop: 14 }}>
            Figures from the SOLARA Business Plan (Q4 2026 benchmarks) — not
            market claims.
          </p>
        </div>
      </section>

      {/* ---------------- SEGMENTS ---------------- */}
      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>
            Who we serve
          </span>
          <h2 className="display-md" data-reveal style={{ marginBottom: 46 }}>
            Homes, farms, and <em className="accent-italic">enterprises</em>.
          </h2>
          <div className="impact-grid impact-grid--3" data-reveal>
            {SEGMENTS.map((seg) => (
              <div className="impact-cell" key={seg.title}>
                <span className="pcard__series">{seg.title}</span>
                <p className="lede" style={{ fontSize: 15, marginTop: 12 }}>
                  {seg.text}
                </p>
              </div>
            ))}
          </div>
          <div className="btn-row" data-reveal style={{ marginTop: 44 }}>
            <Link to="/features" className="btn btn--line">
              Try the Simulated Estimator <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.luxHouse} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <span className="kicker" data-reveal>Begin here</span>
          <h2 className="display-lg" data-reveal>
            Ready when the <em className="accent-italic">sun</em> is.
          </h2>
          <p className="lede" data-reveal>
            A free load and bill assessment starts with three short questions.
            No obligation, no real data collected — this is an academic concept.
          </p>
          <div className="btn-row" data-reveal>
            <Link to="/quote" className="btn btn--solid">
              Book a Simulated Site Visit
            </Link>
            <Link to="/contact" className="btn btn--line">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
