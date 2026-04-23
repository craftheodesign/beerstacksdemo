import { BEER_STYLES, type BeerStyle } from '../../data'

interface Props {
  style?: BeerStyle
  size?: number
}

export function BeerBottle({ style = 'amber', size = 160 }: Props) {
  const p = BEER_STYLES[style] ?? BEER_STYLES.amber
  const h = size * 1.3
  const id = `bot-${style}`
  return (
    <svg viewBox="0 0 200 260" width={size} height={h} style={{ maxHeight: '85%', maxWidth: '55%' }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.body} stopOpacity="1" />
          <stop offset="0.35" stopColor={p.body} stopOpacity="0.85" />
          <stop offset="0.55" stopColor={p.accent} stopOpacity="1" />
          <stop offset="1" stopColor={p.body} stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect x="80" y="8" width="40" height="18" rx="2" fill="#1a1c20" />
      <rect x="80" y="8" width="40" height="4" rx="2" fill="#3a3d42" />
      <path d="M 85 26 L 85 70 Q 85 82 78 96 L 78 110 L 122 110 L 122 96 Q 115 82 115 70 L 115 26 Z" fill={`url(#${id})`} />
      <rect x="58" y="108" width="84" height="138" rx="10" fill={`url(#${id})`} />
      <rect x="64" y="115" width="6" height="120" rx="3" fill="rgba(255,255,255,0.35)" />
      <rect x="64" y="140" width="72" height="80" rx="3" fill={p.foam} />
      <rect x="64" y="148" width="72" height="2" fill={p.accent} opacity="0.6" />
      <rect x="77" y="156" width="46" height="28" rx="3" fill="rgba(255,255,255,0.18)" />
      <rect x="72" y="191" width="56" height="2" rx="1" fill={p.label} opacity="0.12" />
      <rect x="64" y="210" width="72" height="2" fill={p.accent} opacity="0.6" />
      <ellipse cx="100" cy="248" rx="42" ry="4" fill="rgba(0,0,0,0.12)" />
    </svg>
  )
}

export function BeerBox({ style = 'amber' as BeerStyle }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
      <BeerBottle style={style} size={140} />
    </div>
  )
}
