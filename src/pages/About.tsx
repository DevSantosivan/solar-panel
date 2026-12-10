import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import {
  PHOTOS,
  STORY,
  VISION,
  MISSION,
  VALUES,
  GOALS,
  USP,
  ACADEMIC,
} from '../data/content'
import { useGSAP, revealScope, parallaxScope, clipReveals } from '../lib/anim'

export default function About() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
      clipReveals(root)
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Built around the <em className="accent-italic">grid</em> we actually
            have.
          </>
        }
        lede={STORY.bridge}
        crumbs={[{ label: 'Home', to: '/' }]}
        current="About Us"
        sample
        image={PHOTOS.electrician}
        imageAlt="A SOLARA technician working on a solar installation"
      />

      {/* Story: grid pain vs the bridge */}
      <section className="section">
        <div className="container sol-row" style={{ paddingTop: 0 }}>
          <div className="sol-row__body">
            <span className="kicker" data-reveal>The Problem</span>
            <h2 className="display-md" data-reveal>
              Brownouts, unstable voltage, and <em className="accent-italic">high rates</em>.
            </h2>
            <p className="lede" data-reveal>
              {STORY.grid}
            </p>
          </div>
          <div className="sol-row__body" style={{ borderLeft: '1px solid var(--hairline)', paddingLeft: 'clamp(24px, 4vw, 56px)' }}>
            <span className="kicker" data-reveal>The Bridge</span>
            <h2 className="display-md" data-reveal>
              Distributed solar, <em className="accent-italic">stored locally</em>.
            </h2>
            <p className="lede" data-reveal>
              Rather than incurring heavy manufacturing overhead, SOLARA
              partners with established, DOE-accredited Tier-1 solar equipment
              suppliers in the Philippines as a trusted local distributor,
              turnkey installer, and preventative maintenance provider.
            </p>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>Vision &amp; Mission</span>
          <div className="impact-grid impact-grid--2" style={{ marginTop: 40 }}>
            <div className="impact-cell" data-reveal>
              <span className="pcard__series">Vision</span>
              <p className="manifesto__text" style={{ fontSize: 'clamp(20px, 2.4vw, 30px)', marginTop: 16 }}>
                {VISION}
              </p>
            </div>
            <div className="impact-cell" data-reveal data-reveal-delay={0.08}>
              <span className="pcard__series">Mission</span>
              <p className="manifesto__text" style={{ fontSize: 'clamp(20px, 2.4vw, 30px)', marginTop: 16 }}>
                {MISSION}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <span className="kicker" data-reveal>Core Values</span>
          <h2 className="display-lg" data-reveal style={{ marginBottom: 52 }}>
            Four values, <em className="accent-italic">no exceptions</em>.
          </h2>
          <div className="impact-grid">
            {VALUES.map((v, i) => (
              <div className="impact-cell" key={v.title} data-reveal data-reveal-delay={i * 0.06}>
                <span className="pcard__series">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display-sm" style={{ margin: '14px 0 12px', fontSize: 'clamp(19px, 1.8vw, 24px)' }}>
                  {v.title}
                </h3>
                <p className="lede" style={{ fontSize: 15 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals & Objectives */}
      <section className="section section--hairline-top">
        <div className="container">
          <span className="kicker" data-reveal>Goals &amp; Objectives</span>
          <h2 className="display-lg" data-reveal style={{ marginBottom: 40 }}>
            What success <em className="accent-italic">measures</em>.
          </h2>
          {GOALS.map((g, i) => (
            <article
              key={g.title}
              className="contact-list__row"
              data-reveal
              data-reveal-delay={i * 0.05}
              style={{ alignItems: 'baseline' }}
            >
              <span className="pcard__series" style={{ minWidth: 90 }}>
                {String(i + 1).padStart(2, '0')} · {g.title}
              </span>
              <p className="lede" style={{ fontSize: 15.5, maxWidth: '58ch', margin: 0 }}>
                {g.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* USP & Competitive Advantage */}
      <section className="section">
        <div className="container">
          <span className="kicker" data-reveal>Unique Selling Proposition</span>
          <h2 className="display-lg" data-reveal style={{ marginBottom: 52 }}>
            Why SOLARA <em className="accent-italic">wins locally</em>.
          </h2>
          <div className="impact-grid impact-grid--3">
            {USP.map((u, i) => (
              <div className="impact-cell" key={u.title} data-reveal data-reveal-delay={i * 0.06}>
                <span className="pcard__series">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display-sm" style={{ margin: '14px 0 12px', fontSize: 'clamp(18px, 1.7vw, 22px)' }}>
                  {u.title}
                </h3>
                <p className="lede" style={{ fontSize: 15 }}>{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic notice */}
      <section className="section section--hairline-top">
        <div className="container">
          <p className="small-note" data-reveal style={{ maxWidth: '72ch' }}>
            {ACADEMIC.notice} Proponents: {ACADEMIC.proponents.join(', ')} ·
            Instructor: {ACADEMIC.instructor} · {ACADEMIC.unit}, {ACADEMIC.school}.
          </p>
          <div className="btn-row" data-reveal style={{ marginTop: 34 }}>
            <Link to="/facilities" className="btn btn--line">
              See the Proposed Facility
            </Link>
            <Link to="/team" className="link-arrow">
              Meet the Officers <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.heroFarm} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <h2 className="display-lg" data-reveal>
            Energy independence, <em className="accent-italic">locally delivered</em>.
          </h2>
          <div className="btn-row" data-reveal>
            <Link to="/quote" className="btn btn--solid">
              Get a Free Assessment <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
