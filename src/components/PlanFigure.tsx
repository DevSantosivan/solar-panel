import { useState } from 'react'
import type { PlanVisual } from '../data/content'

interface PlanFigureProps {
  visual: PlanVisual
  /** Rendered taller (feature display) vs standard gallery cell. */
  large?: boolean
}

/**
 * Business Plan figure frame. Displays the user's saved image from
 * public\images\<file>, and falls back to a labelled placeholder frame
 * (with the exact expected filename) until the file is saved.
 */
export default function PlanFigure({ visual, large }: PlanFigureProps) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`plan-fig${large ? ' plan-fig--large' : ''}`}>
      <span className="plan-fig__kind">{visual.kind}</span>

      {failed ? (
        <div className="plan-fig__missing" role="note">
          <span className="plan-fig__missing-title">Image slot reserved</span>
          <code className="plan-fig__file">public\images\{visual.file}</code>
          <span className="plan-fig__missing-note">
            Save the image here with this exact filename and it will appear
            automatically.
          </span>
        </div>
      ) : (
        <img
          src={`/images/${visual.file}`}
          alt={visual.caption}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}

      <figcaption>{visual.caption}</figcaption>
    </figure>
  )
}
