import { IconBell } from '../../icons'
import { Button } from '../ui/Button'

interface Props {
  search: string
  isLoggedIn: boolean
  onSearch: (v: string) => void
  placeholder?: string
  onLogin: () => void
  onTweaks: () => void
}

export function Topbar({ search, isLoggedIn, onSearch, placeholder = '상품명, 판매사, 제조사로 검색', onLogin, onTweaks }: Props) {
  return (
    <div className="topbar">
      <div className="search">
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </span>
        <input placeholder={placeholder} value={search} onChange={event => onSearch(event.target.value)} />
      </div>
      <span className="spacer" />
      <div className="topbar-actions">
        {isLoggedIn ? (
          <>
            <button type="button" className="icon-btn" title="알림">
              <IconBell size={18} />
              <span className="pip" />
            </button>
            <Button variant="outline" size="sm" onClick={onTweaks}>
              ✦ Tweaks
            </Button>
          </>
        ) : (
          <Button variant="primary" size="sm" onClick={onLogin}>
            로그인
          </Button>
        )}
      </div>
    </div>
  )
}
