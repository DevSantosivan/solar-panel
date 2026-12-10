const ITEMS = [
  'Tier-1 PV Suppliers',
  'Hybrid Inverters',
  'LiFePO4 Storage',
  'Wind-Rated to 240 km/h',
  'TESDA-Certified Practices',
  'Zero-Export Ready',
]

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span key={item} className="marquee__item">
          {item} <span className="marquee__star">&#10022;</span>
        </span>
      ))}
    </div>
  )
}

/** Infinite gold trust-marquee strip. Content is illustrative. */
export default function Marquee() {
  return (
    <section className="marquee" aria-label="SOLARA service highlights">
      <div className="marquee__track">
        <Group />
        <Group hidden />
      </div>
    </section>
  )
}
