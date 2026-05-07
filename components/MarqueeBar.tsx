export function MarqueeBar() {
  const text = ['MANICURE', 'PEDICURE', 'NAIL ART', 'GEL', 'SEMI-PERMANENTE', 'NAIL DESIGN', 'ACRÍLICO']

  const items = [...text, ...text, ...text, ...text]

  return (
    <div style={{ background: 'var(--dark)', padding: '17px 0', overflow: 'hidden', width: '100%' }}>
      <div style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)' }}>
        <div className="marquee-track">
          {items.map((item, i) => (
            <span key={i} style={{
              fontSize: 12, letterSpacing: '.22em',
              textTransform: 'uppercase', color: '#FAF8F5',
              whiteSpace: 'nowrap', padding: '0 4px',
            }}>
              {item}
              <span style={{ color: 'var(--accent)', margin: '0 16px' }}>·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
