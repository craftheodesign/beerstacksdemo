import { IconBell, IconSparkles } from '../../icons'
import { Button } from '../ui/Button'

interface Props {
  search: string
  isLoggedIn: boolean
  onSearch: (v: string) => void
  placeholder?: string
  onLogin: () => void
  onTweaks: () => void
  onNotifications: () => void
}

export function Topbar({ search, isLoggedIn, onSearch, placeholder = '상품명, 판매사, 제조사로 검색', onLogin, onTweaks, onNotifications }: Props) {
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
            <button type="button" className="icon-btn" title="알림" onClick={onNotifications}>
              <IconBell size={18} />
              <span className="pip" />
            </button>
            <Button variant="outline" size="icon" className="h-9 w-9 bg-white text-black shadow-s2 hover:bg-white" onClick={onTweaks} title="Tweaks">
              <IconSparkles size={16} />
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
