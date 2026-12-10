import { Link, useParams } from 'react-router-dom'
import { useRef } from 'react'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { PACKAGES, MAINTENANCE } from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

const ALL = [...PACKAGES, MAINTENANCE]

export default function PackageDetail() {
  const { code } = useParams()
  const root = useRef<HTMLDivElement>(null)

  const pkg = ALL.find((p) => p.code.toLowerCase() === (code ?? '').toLowerCase())
  const related = ALL.filter((p) => p.code !== pkg?.code).slice(0, 3)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
    },
    { scope: root },
  )

  if (!pkg) {
    return (
      <section className="section nf">
        <div className="container nf__inner">
          <span className="kicker">Not found</span>
          <h1 className="display-md">That package is not in the catalog.</h1>
          <p className="lede">
            The link may be outdated. The full lineup is one click away.
          </p>
          <div className="btn-row">
            <Link to="/packages" className="btn btn--solid">
              Back to Products &amp; Services
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <div ref={root}>
      <PageHero
        eyebrow={pkg.size}
        title={
          <>
            {pkg.code} · <em className="accent-italic">{pkg.name}</em>
          </>
        }
        lede={pkg.benefit}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products & Services', to: '/packages' },
        ]}
        current={pkg.code}
        sample
        image={pkg.img}
        imageAlt={pkg.imgAlt}
      />

      <section className="section">
        <div className="container pdetail__grid">
          <div className="pdetail__media" data-reveal>
            <img src={pkg.img} alt={pkg.imgAlt} />
            <p className="small-note" style={{ marginTop: 12 }}>
              Illustrative photography. Final hardware follows the site survey.
            </p>
          </div>

          <div className="pdetail__body">
            <span className="price-tag" data-reveal style={{ justifySelf: 'start' }}>
              {pkg.price}
            </span>

            <span className="kicker" data-reveal style={{ marginTop: 26, display: 'block' }}>
              Hardware &amp; installation BOM
            </span>
            <table className="spec-table" data-reveal>
              <tbody>
                {pkg.bom.map((item) => (
                  <tr key={item}>
                    <td>{item}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 className="display-sm" data-reveal style={{ marginTop: 34 }}>
              Target &amp; key benefits
            </h2>
            <p className="lede" data-reveal>
              {pkg.target}
            </p>
            <ul className="feature-list" data-reveal>
              {pkg.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="btn-row" data-reveal style={{ marginTop: 36 }}>
              <Link to="/quote" className="btn btn--solid">
                Inquire About {pkg.code}
              </Link>
              <Link to="/contact" className="btn btn--line">
                Ask a Question
              </Link>
            </div>
            <p className="small-note">
              Turnkey price from the SOLARA Business Plan (Appendix B,
              Q4 2026 benchmarks). Academic concept — no real transaction.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>
            Keep comparing
          </span>
          <h2 className="display-md" data-reveal style={{ marginBottom: 46 }}>
            Other <em className="accent-italic">offerings</em>.
          </h2>
          <div className="pgrid" data-reveal>
            {related.map((p, i) => (
              <div className={`pgrid__item${i === 1 ? ' pgrid__item--tall' : ''}`} key={p.code}>
                <ProductCard
                  slug={p.code}
                  name={`${p.code} — ${p.name}`}
                  img={p.img}
                  series={p.price}
                  category={p.size}
                  summary={p.benefit}
                  to={`/packages/${p.code}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
