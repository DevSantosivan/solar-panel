import { Link } from 'react-router-dom'

interface ProductCardProps {
  slug: string
  name: string
  img: string
  series: string
  category: string
  summary: string
  index?: number
  /** Base link target; defaults to /products/<slug>. */
  to?: string
}

/** Editorial product card: photo-first, hairline frame, gold category tag. */
export default function ProductCard({
  slug,
  name,
  img,
  series,
  category,
  summary,
  index,
  to,
}: ProductCardProps) {
  const href = to ?? `/products/${slug}`
  return (
    <article className="pcard">
      <Link to={href} className="pcard__media" tabIndex={-1} aria-hidden="true">
        <img src={img} alt="" loading="lazy" />
        <span className="pcard__cat">{category}</span>
      </Link>
      <div className="pcard__body">
        {index !== undefined && (
          <span className="pcard__series">
            {series} · {String(index + 1).padStart(2, '0')}
          </span>
        )}
        {index === undefined && <span className="pcard__series">{series}</span>}
        <h3 className="pcard__title">
          <Link to={href}>{name}</Link>
        </h3>
        <p className="pcard__text">{summary}</p>
        <div className="pcard__foot">
          <span className="pcard__spec">{series}</span>
          <Link to={href} className="link-arrow">
            View <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
