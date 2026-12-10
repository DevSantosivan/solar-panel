import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PlanFigure from '../components/PlanFigure'
import { PHOTOS, EXECUTIVES, ACADEMIC, PLAN_VISUALS } from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

export default function Team() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
    },
    { scope: root },
  )

  const ceo = EXECUTIVES[0]
  const rest = EXECUTIVES.slice(1)

  return (
    <div ref={root}>
      <PageHero
        eyebrow="Executive Team"
        title={
          <>
            Five officers, <em className="accent-italic">one org chart</em>.
          </>
        }
        lede="SOLARA is led by five BSHM – 4D officers whose roles match Section X and Appendix D of the Business Plan. Officer photographs appear only with each member's explicit written consent."
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Executive Team"
        sample
        image={PHOTOS.electricianPortrait}
        imageAlt="A solar technician portrait"
      />

      {/* Org chart figure (user image) */}
      <section className="section">
        <div className="container">
          <PlanFigure
            visual={PLAN_VISUALS.find((v) => v.file === 'orgchart.png')!}
            large
          />
        </div>
      </section>

      {/* CSS org chart */}
      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>
            Structure
          </span>
          <h2 className="display-md" data-reveal style={{ marginBottom: 48 }}>
            Who reports to <em className="accent-italic">whom</em>.
          </h2>

          <div className="orgchart" data-reveal>
            <div className="orgchart__top">
              <OfficerCard exec={ceo} />
            </div>
            <div className="orgchart__stem" aria-hidden="true" />
            <div className="orgchart__row">
              {rest.map((exec) => (
                <OfficerCard exec={exec} key={exec.name} />
              ))}
            </div>
          </div>

          <p className="small-note" style={{ marginTop: 24 }}>
            Photo frames are marked consent-pending. Insert verified photos of
            each officer only after obtaining their explicit written consent.
          </p>
        </div>
      </section>

      {/* Responsibilities list */}
      <section className="section">
        <div className="container">
          <span className="kicker" data-reveal>
            Responsibilities
          </span>
          <h2 className="display-lg" data-reveal style={{ marginBottom: 40 }}>
            What each officer <em className="accent-italic">owns</em>.
          </h2>
          {EXECUTIVES.map((exec, i) => (
            <article
              className="contact-list__row"
              key={exec.name}
              data-reveal
              data-reveal-delay={i * 0.04}
              style={{ alignItems: 'baseline' }}
            >
              <span className="pcard__series" style={{ minWidth: 150 }}>
                {exec.role}
              </span>
              <div>
                <h3 className="display-sm" style={{ fontSize: 'clamp(18px, 1.7vw, 22px)', margin: 0 }}>
                  {exec.name}
                </h3>
                <p className="lede" style={{ fontSize: 15, maxWidth: '64ch', marginTop: 8 }}>
                  {exec.focus}
                </p>
              </div>
            </article>
          ))}
          <p className="small-note" data-reveal style={{ marginTop: 28, maxWidth: '72ch' }}>
            Proponents (BSHM – 4D): {ACADEMIC.proponents.join(', ')}.
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.poolHouse} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <h2 className="display-lg" data-reveal>
            Work with the <em className="accent-italic">team</em>.
          </h2>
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

function OfficerCard({ exec }: { exec: (typeof EXECUTIVES)[number] }) {
  return (
    <div className="ocard">
      <span className="ocard__monogram" aria-hidden="true">
        {exec.initials}
      </span>
      <span className="ocard__consent">Photo consent pending</span>
      <h3 className="ocard__name">{exec.name}</h3>
      <p className="ocard__role">{exec.role}</p>
    </div>
  )
}
