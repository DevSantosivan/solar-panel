import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { PHOTOS, PACKAGES, MAINTENANCE, CORE_ITEMS } from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

export default function Packages() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
    },
    { scope: root },
  )

  const offerings = [...PACKAGES, MAINTENANCE]

  return (
    <div ref={root}>
      <PageHero
        eyebrow="Products & Services"
        title={
          <>
            Priced upfront, <em className="accent-italic">backed by paperwork</em>.
          </>
        }
        lede="Every package below matches Section V, Section XI.F, and Appendix B of the SOLARA Business Plan (Q4 2026 benchmarks in Philippine pesos). Turnkey means hardware, installation labor, and overhead in one published figure."
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Products & Services"
        sample
        image={PHOTOS.farmRows}
        imageAlt="Rows of solar panels seen from the side"
      />

      {/* Turnkey packages + maintenance */}
      <section className="section">
        <div className="container">
          <span className="kicker" data-reveal>
            Turnkey catalog
          </span>
          <h2 className="display-md" data-reveal style={{ marginBottom: 46 }}>
            Four ways to <em className="accent-italic">buy</em>.
          </h2>

          <div className="pgrid">
            {offerings.map((pkg, i) => (
              <div
                className={`pgrid__item${i % 2 === 1 ? ' pgrid__item--tall' : ''}`}
                key={pkg.code}
                data-reveal
                data-reveal-delay={i * 0.05}
              >
                <ProductCard
                  slug={pkg.code}
                  name={`${pkg.code} — ${pkg.name}`}
                  img={pkg.img}
                  series={pkg.price}
                  category={pkg.size}
                  summary={pkg.benefit}
                  to={`/packages/${pkg.code}`}
                />
              </div>
            ))}
          </div>

          <p className="small-note" style={{ marginTop: 28 }}>
            Prices are turnkey figures from the Business Plan, published for
            academic evaluation. A site survey confirms final sizing.
          </p>
        </div>
      </section>

      {/* Core products & services list */}
      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>
            Core products &amp; services
          </span>
          <h2 className="display-lg" data-reveal style={{ marginBottom: 40 }}>
            Three hardware lines, <em className="accent-italic">four services</em>.
          </h2>

          <div>
            {CORE_ITEMS.map((item, i) => (
              <article
                className="contact-list__row"
                key={item.name}
                data-reveal
                data-reveal-delay={i * 0.04}
                style={{ alignItems: 'baseline' }}
              >
                <span
                  className="pcard__series"
                  style={{ minWidth: 120 }}
                >
                  {item.type === 'Product' ? 'Product' : 'Service'} · {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="display-sm" style={{ fontSize: 'clamp(18px, 1.7vw, 22px)', margin: 0 }}>
                    {item.name}
                  </h3>
                  <p className="lede" style={{ fontSize: 15, maxWidth: '64ch', marginTop: 8 }}>
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="btn-row" data-reveal style={{ marginTop: 44 }}>
            <Link to="/quote" className="btn btn--solid">
              Get a Free Load &amp; Bill Assessment
            </Link>
            <Link to="/features" className="link-arrow">
              Try the Payback Estimator <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.rooftopSky} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <h2 className="display-lg" data-reveal>
            Compare, then <em className="accent-italic">book the survey</em>.
          </h2>
          <div className="btn-row" data-reveal>
            <Link to="/quote" className="btn btn--solid">
              Start the Simulated Inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
