import { useMemo, useState, type FormEvent } from 'react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PlanFigure from '../components/PlanFigure'
import {
  PHOTOS,
  PACKAGES,
  PAYBACK,
  FAQS,
  PLAN_VISUALS,
  BOOKING_SLOTS,
} from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

const peso = (n: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(n)

export default function Features() {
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
        eyebrow="Simulated Features"
        title={
          <>
            Try the numbers <em className="accent-italic">safely</em>.
          </>
        }
        lede="Interactive tools below are clearly labeled simulations for this academic project. Nothing is stored, sent, or charged — every figure traces back to the SOLARA Business Plan."
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Simulated Features"
        sample
        image={PHOTOS.circuitBoard}
        imageAlt="Close-up of power electronics"
      />

      <Estimator />
      <Booking />
      <Gallery />
      <Faq />

      <section className="cta-band">
        <div className="cta-band__bg" aria-hidden="true">
          <img src={PHOTOS.nightHouse} alt="" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <h2 className="display-lg" data-reveal>
            From simulation to <em className="accent-italic">survey</em>.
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

/* ------------------------------------------------------------------ */
/* 1. PAYBACK ESTIMATOR                                                */
/* ------------------------------------------------------------------ */
function Estimator() {
  const [code, setCode] = useState(PACKAGES[0].code)
  const [bill, setBill] = useState('')

  const result = useMemo(() => {
    const pkg = PACKAGES.find((p) => p.code === code)
    if (!pkg) return null
    const lo = pkg.priceNum / (PAYBACK.max * 12)
    const hi = pkg.priceNum / (PAYBACK.min * 12)
    const n = Number(bill.replace(/[^0-9.]/g, ''))
    const coverage = n > 0 ? (hi / n) * 100 : null
    return { pkg, lo, hi, coverage }
  }, [code, bill])

  return (
    <section className="section" id="estimator">
      <div className="container">
        <span className="kicker" data-reveal>
          Simulation 01
        </span>
        <h2 className="display-lg" data-reveal style={{ marginBottom: 20 }}>
          Package &amp; payback <em className="accent-italic">estimator</em>.
        </h2>
        <p className="lede" data-reveal style={{ maxWidth: '62ch', marginBottom: 44 }}>
          Pick a turnkey package and enter a sample monthly bill. The tool
          derives an illustrative savings range from the Business
          Plan&rsquo;s published payback window of {PAYBACK.min} to {PAYBACK.max}{' '}
          years. It is a simulation, not a quotation.
        </p>

        <div className="estimator" data-reveal>
          <div className="estimator__controls">
            <div className="field">
              <label htmlFor="est-pkg">Turnkey package</label>
              <select
                id="est-pkg"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              >
                {PACKAGES.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.code} — {p.size} ({p.price})
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="est-bill">Sample monthly bill (₱)</label>
              <input
                id="est-bill"
                type="number"
                min="0"
                step="100"
                inputMode="numeric"
                placeholder="e.g. 12000"
                value={bill}
                onChange={(e) => setBill(e.target.value)}
              />
            </div>
          </div>

          {result && (
            <dl className="quote-summary">
              <div className="quote-summary__row">
                <dt>Package</dt>
                <dd>
                  {result.pkg.code} · {result.pkg.price}
                </dd>
              </div>
              <div className="quote-summary__row">
                <dt>Plan payback window</dt>
                <dd>
                  {PAYBACK.min} to {PAYBACK.max} years (published)
                </dd>
              </div>
              <div className="quote-summary__row">
                <dt>Implied monthly savings</dt>
                <dd>
                  {peso(Math.round(result.lo))} to {peso(Math.round(result.hi))}
                </dd>
              </div>
              {result.coverage !== null && (
                <div className="quote-summary__row">
                  <dt>Coverage of your sample bill</dt>
                  <dd>
                    up to {Math.min(Math.round(result.coverage), 100)}% of{' '}
                    {peso(Number(bill.replace(/[^0-9.]/g, '')) || 0)}
                  </dd>
                </div>
              )}
            </dl>
          )}

          <p className="small-note">
            SIMULATED TOOL — academic demonstration only. Savings are derived
            by dividing the package price by the published payback range;
            actual results require a site assessment. No data is stored.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 2. SITE INSPECTION BOOKING                                          */
/* ------------------------------------------------------------------ */
function Booking() {
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState<string>(BOOKING_SLOTS[0])
  const [error, setError] = useState('')
  const [booked, setBooked] = useState<{ date: string; slot: string } | null>(null)

  const minDate = new Date().toISOString().slice(0, 10)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!date) {
      setError('Pick a preferred date to continue.')
      return
    }
    const d = new Date(`${date}T00:00:00`)
    if (d.getDay() === 0) {
      setError('Site inspections run Monday to Saturday. Please pick another day.')
      return
    }
    setError('')
    setBooked({ date, slot })
  }

  const prettyDate = booked
    ? new Date(`${booked.date}T00:00:00`).toLocaleDateString('en-PH', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <section className="section section--hairline-top" id="booking">
      <div className="container">
        <span className="kicker" data-reveal>
          Simulation 02
        </span>
        <h2 className="display-lg" data-reveal style={{ marginBottom: 20 }}>
          Site inspection <em className="accent-italic">booking</em>.
        </h2>
        <p className="lede" data-reveal style={{ maxWidth: '62ch', marginBottom: 44 }}>
          Select a mock Monday-to-Saturday slot within operating hours
          (8:00 AM to 5:00 PM) and view a simulated confirmation slip. No real
          personal information is collected and no actual visit is scheduled.
        </p>

        {booked ? (
          <div className="booking-slip" role="status" data-reveal>
            <span className="kicker" style={{ margin: 0 }}>
              Simulated confirmation slip
            </span>
            <p className="display-sm" style={{ margin: '14px 0 6px' }}>
              {prettyDate}
            </p>
            <p className="lede" style={{ fontSize: 15.5 }}>
              Preferred time: {booked.slot} · San Jose, Occidental Mindoro
            </p>
            <p className="small-note" style={{ marginTop: 14 }}>
              This slip is a classroom demonstration. No booking was made and
              nothing was saved or sent.
            </p>
            <button
              type="button"
              className="btn btn--line"
              style={{ marginTop: 20, justifySelf: 'start' }}
              onClick={() => {
                setBooked(null)
                setDate('')
              }}
            >
              Book Another Slot
            </button>
          </div>
        ) : (
          <form className="estimator" onSubmit={handleSubmit} data-reveal>
            <div className="estimator__controls">
              <div className="field">
                <label htmlFor="bk-date">Preferred date (Mon to Sat)</label>
                <input
                  id="bk-date"
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value)
                    setError('')
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor="bk-slot">Preferred time</label>
                <select
                  id="bk-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value as (typeof BOOKING_SLOTS)[number])}
                >
                  {BOOKING_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p className="field__error" role="alert">
                {error}
              </p>
            )}

            <div className="btn-row">
              <button type="submit" className="btn btn--solid">
                View Simulated Confirmation
              </button>
              <span className="small-note">Simulated widget — nothing is booked.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. BUSINESS PLAN VISUAL GALLERY                                     */
/* ------------------------------------------------------------------ */
function Gallery() {
  return (
    <section className="section section--hairline-top" id="gallery">
      <div className="container">
        <span className="kicker" data-reveal>
          Business Plan gallery
        </span>
        <h2 className="display-lg" data-reveal style={{ marginBottom: 20 }}>
          The figures behind the <em className="accent-italic">concept</em>.
        </h2>
        <p className="lede" data-reveal style={{ maxWidth: '62ch', marginBottom: 44 }}>
          Logo, mockups, floor plan, organizational chart, and the Year 1
          revenue trajectory, shown exactly as prepared for the Business Plan.
        </p>

        <div className="gallery">
          {PLAN_VISUALS.map((v) => (
            <PlanFigure key={v.file} visual={v} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 4. FAQ                                                              */
/* ------------------------------------------------------------------ */
function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <span className="kicker" data-reveal>
          FAQs
        </span>
        <h2 className="display-lg" data-reveal style={{ marginBottom: 40 }}>
          Asked, <em className="accent-italic">answered</em>.
        </h2>

        <div>
          {FAQS.map((f, i) => (
            <details className="faq" key={f.q} data-reveal data-reveal-delay={i * 0.04}>
              <summary>{f.q}</summary>
              <p className="lede" style={{ fontSize: 15.5, marginTop: 14 }}>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
