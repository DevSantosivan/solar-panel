import { useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import { PHOTOS, SEGMENTS, INTEREST_OPTIONS, PACKAGES } from '../data/content'
import { useGSAP, revealScope, parallaxScope } from '../lib/anim'

const STEP_LABELS = ['Segment', 'Interest', 'Details']

interface InquiryData {
  segment: string
  interest: string
  name: string
  location: string
  notes: string
}

const EMPTY: InquiryData = {
  segment: '',
  interest: '',
  name: '',
  location: '',
  notes: '',
}

export default function Quote() {
  const root = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [data, setData] = useState<InquiryData>(EMPTY)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  useGSAP(
    () => {
      revealScope(root)
      parallaxScope(root)
    },
    { scope: root },
  )

  const set = (key: keyof InquiryData, value: string) => {
    setData((d) => ({ ...d, [key]: value }))
    setError('')
  }

  const next = () => {
    if (step === 0 && !data.segment) return setError('Choose a client segment to continue.')
    if (step === 1 && !data.interest) return setError('Choose a package or service to continue.')
    setError('')
    setStep((s) => Math.min(s + 1, 2))
  }

  const back = () => {
    setError('')
    setStep((s) => Math.max(s - 1, 0))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!data.name.trim()) return setError('Please enter a name or organization.')
    setError('')
    setSent(true)
  }

  const pkgCode = data.interest.split(' ')[0]

  return (
    <div ref={root}>
      <PageHero
        eyebrow="Get a Free Assessment"
        title={
          <>
            Three steps, then a <em className="accent-italic">simulated visit</em>.
          </>
        }
        lede="The free load and bill assessment starts here: pick your segment, choose the package or service you are eyeing, then leave contact details for the simulated follow-up. Nothing is stored or sent."
        crumbs={[{ label: 'Home', to: '/' }]}
        current="Free Assessment"
        sample
        image={PHOTOS.heroField}
        imageAlt="A solar array under bright sun"
      />

      <section className="section">
        <div className="container">
          <div className="wizard">
            {/* Step indicator */}
            <div className="wizard__steps" aria-label={`Step ${step + 1} of ${STEP_LABELS.length}`}>
              {STEP_LABELS.map((label, i) => (
                <div
                  key={label}
                  className={`wstep${i === step ? ' is-active' : ''}${i < step ? ' is-done' : ''}`}
                  aria-current={i === step ? 'step' : undefined}
                >
                  <span className="wstep__num">{i < step ? '✓' : `0${i + 1}`}</span>
                  <span className="wstep__label">{label}</span>
                </div>
              ))}
            </div>

            {sent ? (
              <div className="success-panel" role="status" data-reveal>
                <span className="success-panel__icon" aria-hidden="true">
                  ✓
                </span>
                <span className="kicker" style={{ margin: 0 }}>
                  Simulated inquiry received
                </span>
                <h2 className="display-md">
                  Salamat, {data.name.split(' ')[0] || 'friend'}.
                </h2>
                <p className="lede" style={{ fontSize: 15.5 }}>
                  This confirmation is for academic evaluation only — no real
                  data was saved. In a live deployment, the San Jose concept
                  team would schedule the load and bill assessment.
                </p>
                <dl className="quote-summary" style={{ marginTop: 10, width: '100%' }}>
                  <div className="quote-summary__row">
                    <dt>Segment</dt>
                    <dd>{data.segment}</dd>
                  </div>
                  <div className="quote-summary__row">
                    <dt>Interest</dt>
                    <dd>{data.interest}</dd>
                  </div>
                  <div className="quote-summary__row">
                    <dt>Location</dt>
                    <dd>{data.location || 'San Jose, Occidental Mindoro'}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="btn btn--line"
                  onClick={() => {
                    setData(EMPTY)
                    setStep(0)
                    setSent(false)
                  }}
                >
                  Start Another Inquiry
                </button>
              </div>
            ) : (
              <form className="wizard__panel" onSubmit={handleSubmit}>
                {/* STEP 1: segment */}
                {step === 0 && (
                  <fieldset className="wizard__fieldset">
                    <legend className="display-md" data-reveal>
                      Who is <em className="accent-italic">asking</em>?
                    </legend>
                    <div className="choice-grid" data-reveal>
                      {SEGMENTS.map((opt) => (
                        <label
                          key={opt}
                          className={`choice${data.segment === opt ? ' is-on' : ''}`}
                        >
                          <input
                            type="radio"
                            name="segment"
                            value={opt}
                            checked={data.segment === opt}
                            onChange={() => set('segment', opt)}
                          />
                          <span className="choice__title">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {/* STEP 2: interest */}
                {step === 1 && (
                  <fieldset className="wizard__fieldset">
                    <legend className="display-md" data-reveal>
                      What are you <em className="accent-italic">eyeing</em>?
                    </legend>
                    <div className="choice-grid choice-grid--stack" data-reveal>
                      {INTEREST_OPTIONS.map((opt) => (
                        <label
                          key={opt}
                          className={`choice choice--row${data.interest === opt ? ' is-on' : ''}`}
                        >
                          <input
                            type="radio"
                            name="interest"
                            value={opt}
                            checked={data.interest === opt}
                            onChange={() => set('interest', opt)}
                          />
                          <span className="choice__title">{opt}</span>
                          <span className="choice__tick" aria-hidden="true">
                            ✓
                          </span>
                        </label>
                      ))}
                    </div>
                    {pkgCode.startsWith('PKG') && (
                      <p className="small-note" data-reveal style={{ marginTop: 16 }}>
                        {PACKAGES.find((p) => p.code === pkgCode)?.benefit}
                      </p>
                    )}
                  </fieldset>
                )}

                {/* STEP 3: details */}
                {step === 2 && (
                  <div className="wizard__fieldset">
                    <h2 className="display-md" data-reveal>
                      Where do we send the <em className="accent-italic">assessment</em>?
                    </h2>
                    <div className="form-grid" data-reveal>
                      <div className="field field--full">
                        <label htmlFor="q-name">Name / Organization</label>
                        <input
                          id="q-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Sample Residence / Sample Farm"
                          value={data.name}
                          onChange={(e) => set('name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="field field--full">
                        <label htmlFor="q-location">Location (Municipality / Brgy.)</label>
                        <input
                          id="q-location"
                          type="text"
                          autoComplete="address-level2"
                          placeholder="San Jose, Occidental Mindoro"
                          value={data.location}
                          onChange={(e) => set('location', e.target.value)}
                        />
                      </div>
                      <div className="field field--full">
                        <label htmlFor="q-notes">Notes / est. monthly bill</label>
                        <textarea
                          id="q-notes"
                          placeholder="Optional sample electricity bill or load notes."
                          value={data.notes}
                          onChange={(e) => set('notes', e.target.value)}
                        />
                      </div>
                    </div>

                    <dl className="quote-summary" data-reveal>
                      <div className="quote-summary__row">
                        <dt>Segment</dt>
                        <dd>{data.segment || '—'}</dd>
                      </div>
                      <div className="quote-summary__row">
                        <dt>Interest</dt>
                        <dd>{data.interest || '—'}</dd>
                      </div>
                    </dl>
                    <p className="small-note">
                      Simulated inquiry — no data is stored or sent. Final
                      figures follow a real site assessment.
                    </p>
                  </div>
                )}

                {error && (
                  <p className="field__error" role="alert">
                    {error}
                  </p>
                )}

                <div className="wizard__nav">
                  {step > 0 ? (
                    <button type="button" className="btn btn--line" onClick={back}>
                      ← Back
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < 2 ? (
                    <button type="button" className="btn btn--solid" onClick={next}>
                      Continue →
                    </button>
                  ) : (
                    <button type="submit" className="btn btn--solid">
                      Submit Simulated Inquiry
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
