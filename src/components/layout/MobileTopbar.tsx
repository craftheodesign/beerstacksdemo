import { type ReactNode } from 'react'
import { IconArrowLeft, IconBell } from '../../icons'
import { Button } from '../ui/Button'

interface Props {
  title: string
  showBack?: boolean
  onBack?: () => void
  actions?: ReactNode
  onNotifications?: () => void
}

export function MobileTopbar({ title, showBack, onBack, actions, onNotifications }: Props) {
  const isCatalog = title === '상품 탐색'

  return (
    <div className="mobile-topbar">
      {showBack ? (
        <button type="button" className="icon-btn mb-back" onClick={onBack} title="뒤로">
          <IconArrowLeft size={20} />
        </button>
      ) : (
        <span className="mb-side-spacer" />
      )}
      <div className={isCatalog ? 'mb-title mb-brand-logo' : 'mb-title'}>
        {isCatalog ? 'beerstacks' : title}
      </div>
      <div className="mb-actions">
        {actions ?? (
          <button type="button" className="icon-btn" title="알림" onClick={onNotifications}>
            <IconBell size={18} />
            <span className="pip" />
          </button>
        )}
      </div>
    </div>
  )
}
