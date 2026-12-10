import { useState, type FormEvent } from 'react'
import PageHero from '../components/PageHero'
import { CONTACT_INFO, PHOTOS, SEGMENTS, INTEREST_OPTIONS } from '../data/content'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Reach the San Jose <em className="accent-italic">concept team</em>.
          </>
        }
        lede="Service area, proposed location, operating hours, and a simulated inquiry interface. Everything below is placeholder content for an academic project — nothing is stored or transmitted."
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Contact Us"
        sample
        image={PHOTOS.nightHouse}
        imageAlt="A house glowing at night, powered by solar and storage"
      />

      <section className="section">
        <div className="container sol-row" style={{ alignItems: 'start' }}>
          {/* Info column */}
          <div>
            <span className="kicker" data-reveal>
              Reach Us
            </span>
            <div className="contact-list" data-reveal>
              {CONTACT_INFO.map((item) => (
                <div className="contact-list__row" key={item.label}>
                  <span className="contact-list__label">{item.label}</span>
                  {item.href ? (
                    <a className="contact-list__value" href={item.href}>
                      {item.value}
                    </a>
                  ) : (
                    <span className="contact-list__value">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
            <p className="small-note" style={{ marginTop: 18 }}>
              Do not publish personal phone numbers, home addresses, or real
              customer data. All details on this page are simulated for the
              BSHM – 4D project only.
            </p>
          </div>

          {/* Form column */}
          <div>
            <span className="sim-banner" data-reveal>
              Simulated Inquiry Form — academic demonstration only; no data
              collected
            </span>

            {sent ? (
              <div className="success-panel" role="status" data-reveal>
                <span className="success-panel__icon" aria-hidden="true">
                  ✓
                </span>
                <span className="kicker" style={{ margin: 0 }}>
                  Simulated inquiry received
                </span>
                <h2 className="display-sm">For academic evaluation only.</h2>
                <p className="lede" style={{ fontSize: 15.5 }}>
                  No real data was saved. In a live deployment this would reach
                  the San Jose concept team for a load and bill assessment.
                </p>
                <button
                  type="button"
                  className="btn btn--line"
                  onClick={() => setSent(false)}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} data-reveal>
                <div className="field field--full">
                  <label htmlFor="ct-name">Name / Organization</label>
                  <input
                    id="ct-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Sample Residence / Sample Farm"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="ct-segment">Client segment</label>
                  <select id="ct-segment" name="segment" defaultValue={SEGMENTS[0]}>
                    {SEGMENTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="ct-location">Location (Municipality / Brgy.)</label>
                  <input
                    id="ct-location"
                    name="location"
                    type="text"
                    placeholder="San Jose, Occidental Mindoro"
                  />
                </div>
                <div className="field field--full">
                  <label htmlFor="ct-interest">Package / service interest</label>
                  <select id="ct-interest" name="interest" defaultValue={INTEREST_OPTIONS[0]}>
                    {INTEREST_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="ct-notes">Notes / est. monthly bill</label>
                  <textarea
                    id="ct-notes"
                    name="notes"
                    placeholder="Optional sample electricity bill or load notes."
                  />
                </div>
                <div className="btn-row field--full">
                  <button type="submit" className="btn btn--solid">
                    Submit Simulated Inquiry
                  </button>
                  <span className="small-note">Simulated form — nothing is sent.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
