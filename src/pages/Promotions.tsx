import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PlanFigure from '../components/PlanFigure'
import { PHOTOS, PROMOS, PLAN_VISUALS, ACADEMIC } from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

export default function Promotions() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <PageHero
        eyebrow="Promotions"
        title={
          <>
            Campaigns for every <em className="accent-italic">season</em> of the
            grid.
          </>
        }
        lede="Aligned with Section VIII (Marketing Strategy) and Section XI.G (Seasonal Demand) of the Business Plan: dry-summer brownout months, monsoon safety checks, and year-end commercial readiness. All campaigns are simulated academic concepts."
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Promotions"
        sample
        image={PHOTOS.rooftopSky}
        imageAlt="A rooftop solar array against the sky"
      />

      {/* Campaign banner figure */}
      <section className="section">
        <div className="container">
          <PlanFigure
            visual={PLAN_VISUALS.find((v) => v.file === 'promo-banner.png')!}
            large
          />
        </div>
      </section>

      <section className="section section--hairline-top">
        <div className="container">
          {PROMOS.map((promo, i) => (
            <article
              className={`promo-row${i % 2 === 1 ? ' promo-row--flip' : ''}`}
              key={promo.slug}
            >
              <div className="promo-row__media">
                <img src={promo.img} alt={promo.title} loading={i === 0 ? 'eager' : 'lazy'} />
              </div>

              <div className="promo-row__body">
                <span className="kicker" data-reveal>
                  Campaign 0{i + 1} · {promo.audience}
                </span>
                <h2 className="display-md" data-reveal>
                  {promo.title}
                </h2>
                <p className="lede" data-reveal style={{ fontSize: 15.5 }}>
                  {promo.detail}
                </p>
                <div className="btn-row" data-reveal>
                  <Link to={promo.to} className="btn btn--solid">
                    {promo.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}

          <p className="small-note" style={{ marginTop: 26 }}>
            All offers on this page are simulated promotional concepts for
            academic evaluation — no real transactions are processed.
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.farmRows} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <h2 className="display-lg" data-reveal>
            Start with the <em className="accent-italic">free assessment</em>.
          </h2>
          <p className="lede" data-reveal>
            {ACADEMIC.notice}
          </p>
          <div className="btn-row" data-reveal>
            <Link to="/quote" className="btn btn--solid">
              Get a Free Load &amp; Bill Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
