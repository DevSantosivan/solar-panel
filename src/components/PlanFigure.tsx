import { useState } from 'react'
import type { PlanVisual } from '../data/content'

/**
 * Candidate extensions tried in order. A real .png saved by the user always
 * wins over a generated .jpg/.webp or a drawn .svg placeholder figure.
 */
const EXTENSIONS = ['.png', '.jpg', '.webp', '.svg'] as const

interface PlanFigureProps {
  visual: PlanVisual
  /** Rendered taller (feature display) vs standard gallery cell. */
  large?: boolean
}

/**
 * Business Plan figure frame. Tries public\images\<file>{.png,.jpg,.webp,.svg}
 * in order and shows the first that loads; falls back to a labelled placeholder
 * frame (with the exact expected filename) if none exists.
 */
export default function PlanFigure({ visual, large }: PlanFigureProps) {
  const [extIndex, setExtIndex] = useState(0)
  const failed = extIndex >= EXTENSIONS.length

  return (
    <figure className={`plan-fig${large ? ' plan-fig--large' : ''}`}>
      <span className="plan-fig__kind">{visual.kind}</span>

      {failed ? (
        <div className="plan-fig__missing" role="note">
          <span className="plan-fig__missing-title">Image slot reserved</span>
          <code className="plan-fig__file">public\images\{visual.file}.png</code>
          <span className="plan-fig__missing-note">
            Save the image here with this exact filename and it will appear
            automatically (PNG overrides the drawn SVG).
          </span>
        </div>
      ) : (
        <img
          src={`/images/${visual.file}${EXTENSIONS[extIndex]}`}
          alt={visual.caption}
          loading="lazy"
          onError={() => setExtIndex((i) => i + 1)}
        />
      )}

      <figcaption>{visual.caption}</figcaption>
    </figure>
  )
}
