interface LogoProps {
  size?: number
  wordmark?: boolean
}

/**
 * Faithful SOLARA mark: radiating sun over a lattice globe on a plinth,
 * with the SOLARA wordmark. Proportions are kept consistent everywhere.
 */
export default function Logo({ size = 40, wordmark = true }: LogoProps) {
  const id = `solara-gold-${size}`
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="SOLARA logo"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8CE8C" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#A8871F" />
          </linearGradient>
        </defs>
        {/* Sun */}
        <circle cx="32" cy="21" r="8.5" fill={`url(#${id})`} />
        <g stroke={`url(#${id})`} strokeWidth="2.2" strokeLinecap="round">
          <line x1="32" y1="5" x2="32" y2="8.5" />
          <line x1="44" y1="9" x2="41.5" y2="11.5" />
          <line x1="47" y1="21" x2="43.5" y2="21" />
          <line x1="20" y1="9" x2="22.5" y2="11.5" />
          <line x1="17" y1="21" x2="20.5" y2="21" />
        </g>
        {/* Lattice globe */}
        <g
          stroke={`url(#${id})`}
          strokeWidth="1.6"
          fill="none"
          opacity="0.9"
        >
          <path d="M15 42 a17 17 0 0 1 34 0" />
          <path d="M19 42 a13 13 0 0 1 26 0" />
          <path d="M24 42 a8 8 0 0 1 16 0" />
          <line x1="15" y1="42" x2="49" y2="42" />
          <line x1="32" y1="27.5" x2="32" y2="42" />
        </g>
        {/* Plinth */}
        <rect
          x="13"
          y="46.5"
          width="38"
          height="3.5"
          rx="1.75"
          fill={`url(#${id})`}
          opacity="0.85"
        />
        <rect x="19" y="53" width="26" height="2.5" rx="1.25" fill={`url(#${id})`} opacity="0.5" />
      </svg>
      {wordmark && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: size * 0.44,
            letterSpacing: '0.22em',
            color: 'var(--paper)',
            fontWeight: 500,
            lineHeight: 1,
          }}
        >
          SOLARA
        </span>
      )}
    </span>
  )
}
