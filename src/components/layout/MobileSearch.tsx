interface Props {
  value: string
  onChange: (v: string) => void
  placeholder?: string
}

export function MobileSearch({ value, onChange, placeholder = '상품명, 판매사, 제조사로 검색' }: Props) {
  return (
    <div className="mobile-search">
      <div className="search">
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </span>
        <input placeholder={placeholder} value={value} onChange={event => onChange(event.target.value)} />
      </div>
    </div>
  )
}
