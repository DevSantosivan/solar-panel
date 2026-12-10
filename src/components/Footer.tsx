import { Link } from 'react-router-dom'
import Logo from './Logo'
import { CONTACT_INFO, NAV_LINKS } from '../data/content'

/** Editorial footer: giant outlined wordmark + link columns. */
export default function Footer() {
  const explore = NAV_LINKS.slice(1)
  return (
    <footer className="footer">
      <div className="footer__word" aria-hidden="true">
        SOLARA
      </div>

      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo size={42} />
            <p className="small-note" style={{ marginTop: 18, maxWidth: '36ch' }}>
              Solar • Power • Innovation. An academic business concept serving
              San Jose, Occidental Mindoro. No real payments or data collection.
            </p>
          </div>

          <div>
            <p className="footer__col-title">Explore</p>
            <div className="footer__links">
              {explore.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="footer__col-title">Start Here</p>
            <div className="footer__links">
              <Link to="/quote">Free Load &amp; Bill Assessment</Link>
              <Link to="/features">Simulated Estimator &amp; Booking</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/promotions">Current Promotions</Link>
            </div>
          </div>

          <div>
            <p className="footer__col-title">Reach Us</p>
            <div className="footer__links">
              {CONTACT_INFO.filter((item) => item.href).map((item) => (
                <a key={item.label} href={item.href}>
                  {item.value}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__base">
          <span className="small-note">
            © {new Date().getFullYear()} SOLARA — Academic Business Concept (BSHM – 4D, OMSU). No real payments, transactions, or personal data collection.
          </span>
          <span className="small-note">Solar • Power • Innovation</span>
        </div>
      </div>
    </footer>
  )
}
