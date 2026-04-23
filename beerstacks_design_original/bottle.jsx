// Placeholder beer bottle illustration (SVG). Not meant to be photoreal —
// a labeled geometric shape that signals "bottle" while the real product shot
// is dropped in later.
const BeerBottle = ({ style = 'amber', size = 160 }) => {
  const palette = window.BEER_STYLES[style] || window.BEER_STYLES.amber;
  return (
    <svg viewBox="0 0 200 260" width={size} height={size * 1.3} style={{ maxHeight: '85%', maxWidth: '55%' }}>
      <defs>
        <linearGradient id={`bot-${style}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={palette.body} stopOpacity="1" />
          <stop offset="0.35" stopColor={palette.body} stopOpacity="0.85" />
          <stop offset="0.55" stopColor={palette.accent || palette.body} stopOpacity="1" />
          <stop offset="1" stopColor={palette.body} stopOpacity="1" />
        </linearGradient>
      </defs>
      {/* cap */}
      <rect x="80" y="8" width="40" height="18" rx="2" fill="#1a1c20" />
      <rect x="80" y="8" width="40" height="4" rx="2" fill="#3a3d42" />
      {/* neck */}
      <path d="M 85 26 L 85 70 Q 85 82 78 96 L 78 110 L 122 110 L 122 96 Q 115 82 115 70 L 115 26 Z" fill={`url(#bot-${style})`} />
      {/* body */}
      <rect x="58" y="108" width="84" height="138" rx="10" fill={`url(#bot-${style})`} />
      {/* highlight */}
      <rect x="64" y="115" width="6" height="120" rx="3" fill="rgba(255,255,255,0.35)" />
      {/* label */}
      <rect x="64" y="140" width="72" height="80" rx="3" fill={palette.foam} />
      <rect x="64" y="148" width="72" height="2" fill={palette.accent} opacity="0.6" />
      <rect x="64" y="210" width="72" height="2" fill={palette.accent} opacity="0.6" />
      <text x="100" y="175" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="700" fill={palette.label}>
        BEER
      </text>
      <text x="100" y="192" textAnchor="middle" fontFamily="monospace" fontSize="8" fill={palette.label} opacity="0.7">
        PLACEHOLDER
      </text>
      {/* bottom shadow */}
      <ellipse cx="100" cy="248" rx="42" ry="4" fill="rgba(0,0,0,0.12)" />
    </svg>
  );
};

// Stacked row for a "box" look
const BeerBox = ({ style = 'amber' }) => {
  const p = window.BEER_STYLES[style] || window.BEER_STYLES.amber;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
      <BeerBottle style={style} size={140} />
    </div>
  );
};

window.BeerBottle = BeerBottle;
window.BeerBox = BeerBox;
