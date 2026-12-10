import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section nf">
      <div className="container nf__inner">
        <span className="kicker">404</span>
        <h1 className="display-lg">
          This page is in <em className="accent-italic">darkness</em>.
        </h1>
        <p className="lede">
          The address you followed does not exist on this site. The homepage,
          the turnkey package catalog, and the free assessment form are all
          still lit.
        </p>
        <div className="btn-row">
          <Link to="/" className="btn btn--solid">
            Back to Home
          </Link>
          <Link to="/packages" className="btn btn--line">
            Compare Turnkey Packages
          </Link>
          <Link to="/quote" className="link-arrow">
            Get a Free Assessment <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="small-note" style={{ marginTop: 22 }}>
          SOLARA — Academic Business Concept (BSHM – 4D, OMSU). No real
          payments or data collection.
        </p>
      </div>
    </section>
  )
}
