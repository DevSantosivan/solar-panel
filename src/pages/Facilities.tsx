import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PlanFigure from '../components/PlanFigure'
import { PHOTOS, FACILITY, FACILITY_ZONES, PLAN_VISUALS } from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

export default function Facilities() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
    },
    { scope: root },
  )

  const maxZone = Math.max(...FACILITY_ZONES.map((z) => z.size))

  return (
    <div ref={root}>
      <PageHero
        eyebrow="Establishment & Facilities"
        title={
          <>
            One 112 sq.m facility, <em className="accent-italic">seven zones</em>.
          </>
        }
        lede={`Operations anchor on a proposed ${FACILITY.total} commercial showroom, consultation office, and warehouse along a ${FACILITY.location.toLowerCase()}, budgeted at ${FACILITY.lease}. Floor plans are proposed academic concept layouts from the Business Plan.`}
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Establishment & Facilities"
        sample
        image={PHOTOS.office}
        imageAlt="A clean commercial office interior"
      />

      {/* Floor plan figure */}
      <section className="section">
        <div className="container">
          <PlanFigure
            visual={PLAN_VISUALS.find((v) => v.file === 'floorplan.png')!}
            large
          />
        </div>
      </section>

      {/* Zones */}
      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>
            Facility zones
          </span>
          <h2 className="display-lg" data-reveal style={{ marginBottom: 48 }}>
            Every square meter, <em className="accent-italic">assigned</em>.
          </h2>

          <div className="zones">
            {FACILITY_ZONES.map((z, i) => (
              <article className="zone-row" key={z.zone} data-reveal data-reveal-delay={i * 0.04}>
                <div className="zone-row__head">
                  <h3 className="zone-row__name">{z.zone}</h3>
                  <span className="zone-row__size">{z.sizeLabel}</span>
                </div>
                <div
                  className="zone-row__bar"
                  aria-hidden="true"
                  style={z.size > 0 ? { ['--zone-w' as string]: `${Math.max((z.size / maxZone) * 100, 6)}%` } : { display: 'none' }}
                />
                <p className="zone-row__role">{z.role}</p>
              </article>
            ))}
          </div>

          <p className="small-note" style={{ marginTop: 24 }}>
            Bar lengths are proportional to each zone&rsquo;s area within the
            112 sq.m layout (Figure A-1, Business Plan).
          </p>
        </div>
      </section>

      {/* Fleet & gear */}
      <section className="section">
        <div className="container sol-row">
          <div className="sol-row__media" data-clip>
            <img src={PHOTOS.electrician} alt="Installation tools and testing equipment" loading="lazy" />
          </div>
          <div className="sol-row__body">
            <span className="kicker" data-reveal>
              Field fleet &amp; testing gear
            </span>
            <h2 className="display-md" data-reveal>
              Equipped for the <em className="accent-italic">whole workflow</em>.
            </h2>
            <p className="lede" data-reveal>
              {FACILITY.fleet}
            </p>
            <p className="lede" data-reveal>
              With a dedicated service vehicle and calibrated instruments on
              hand, assessments, installations, and maintenance calls run on
              one local schedule instead of outsourced timelines.
            </p>
            <Link to="/packages" className="link-arrow" data-reveal>
              See what we install <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.farmGreen} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <h2 className="display-lg" data-reveal>
            Visit the concept <em className="accent-italic">showroom</em>.
          </h2>
          <p className="lede" data-reveal>
            Proposed operating hours: Monday to Saturday, 8:00 AM to 5:00 PM.
          </p>
          <div className="btn-row" data-reveal>
            <Link to="/contact" className="btn btn--solid">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
