import { type ReactNode } from 'react'
import { cn } from '../ui/cn'
import { IconHome, IconReceipt, IconCart, IconHeart, IconUser, IconPackage, IconBox, IconDollar, IconUsers, IconAlertTriangle } from '../../icons'

type Role = 'buyer_retail' | 'buyer_wholesale' | 'seller' | 'admin'
type View = string

interface Props {
  role: Role
  isLoggedIn: boolean
  view: View
  onNavigate: (v: View) => void
  onCartOpen: () => void
  onRequireLogin: () => void
  cartCount: number
}

interface MobileNavItemProps {
  icon: ReactNode
  label: string
  active?: boolean
  badge?: number
  onClick?: () => void
}

function MobileNavItem({ icon, label, active, badge, onClick }: MobileNavItemProps) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      className={cn('mobile-nav-item', active && 'active')}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
      {badge != null && badge > 0 && (
        <span className="pip">{badge}</span>
      )}
    </button>
  )
}

export function MobileNav({ role, isLoggedIn, view, onNavigate, onCartOpen, onRequireLogin, cartCount }: Props) {
  const isSeller = role === 'seller'
  const isAdmin = role === 'admin'
  const isBuyer = !isSeller && !isAdmin
  const buyerPrimaryView = view === 'orders' || view === 'orderDetail' || view === 'checkout' || view === 'orderComplete'
    ? 'orders'
    : 'catalog'

  return (
    <nav className="mobile-nav">
      <div className={cn('mobile-nav-inner', isAdmin && 'admin-nav')}>
        {isBuyer && (
          <>
            <MobileNavItem icon={<IconHome size={20} />} label="상품" active={buyerPrimaryView === 'catalog'} onClick={() => onNavigate('catalog')} />
            <MobileNavItem icon={<IconReceipt size={20} />} label="주문" active={buyerPrimaryView === 'orders'} onClick={() => (isLoggedIn ? onNavigate('orders') : onRequireLogin())} />
            <MobileNavItem icon={<IconCart size={20} />} label="장바구니" badge={isLoggedIn ? cartCount : 0} onClick={() => (isLoggedIn ? onCartOpen() : onRequireLogin())} />
            <MobileNavItem icon={<IconHeart size={20} />} label="관심" active={view === 'favorites'} onClick={() => (isLoggedIn ? onNavigate('favorites') : onRequireLogin())} />
            <MobileNavItem icon={<IconUser size={20} />} label={isLoggedIn ? '계정' : '로그인'} active={view === 'account'} onClick={isLoggedIn ? () => onNavigate('account') : onRequireLogin} />
          </>
        )}
        {isSeller && (
          <>
            <MobileNavItem icon={<IconHome size={20} />} label="대시보드" active={view === 'seller'} onClick={() => onNavigate('seller')} />
            <MobileNavItem icon={<IconPackage size={20} />} label="내 상품" active={view === 'sellerProducts'} onClick={() => onNavigate('sellerProducts')} />
            <MobileNavItem icon={<IconBox size={20} />} label="재고" active={view === 'sellerInventory'} onClick={() => onNavigate('sellerInventory')} />
            <MobileNavItem icon={<IconDollar size={20} />} label="정산" active={view === 'sellerSettlement'} onClick={() => onNavigate('sellerSettlement')} />
            <MobileNavItem icon={<IconUser size={20} />} label="계정" active={view === 'account'} onClick={() => onNavigate('account')} />
          </>
        )}
        {isAdmin && (
          <>
            <MobileNavItem icon={<IconUsers size={20} />} label="회원" active={view === 'adminUsers'} onClick={() => onNavigate('adminUsers')} />
            <MobileNavItem icon={<IconBox size={20} />} label="업로드" active={view === 'adminBulkUpload'} onClick={() => onNavigate('adminBulkUpload')} />
            <MobileNavItem icon={<IconAlertTriangle size={20} />} label="모니터링" active={view === 'adminMonitor'} onClick={() => onNavigate('adminMonitor')} />
            <MobileNavItem icon={<IconUser size={20} />} label="계정" active={view === 'account'} onClick={() => onNavigate('account')} />
          </>
        )}
      </div>
    </nav>
  )
}
