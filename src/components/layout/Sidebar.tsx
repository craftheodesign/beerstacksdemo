import { type ReactNode } from 'react'
import { cn } from '../ui/cn'
import {
  IconHome, IconReceipt, IconCart, IconHeart, IconUsers, IconUser, IconPackage,
  IconBox, IconDollar, IconSettings, IconLogOut, IconChevronDown, IconAlertTriangle,
} from '../../icons'

type Role = 'buyer_retail' | 'buyer_wholesale' | 'seller' | 'admin'
type View = string

interface NavItemProps {
  icon: ReactNode
  label: string
  badge?: number
  active?: boolean
  onClick?: () => void
}

function NavItem({ icon, label, badge, active, onClick }: NavItemProps) {
  return (
    <button type="button" aria-current={active ? 'page' : undefined} className={cn('nav-item w-full text-left', active && 'active')} onClick={onClick}>
      {icon}
      <span>{label}</span>
      {badge != null && badge > 0 && (
        <span className="badge-dot">
          {badge}
        </span>
      )}
    </button>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="type-nav-section px-3 pt-3.5 pb-1.5">{children}</div>
}

interface Props {
  role: Role
  isLoggedIn: boolean
  view: View
  onNavigate: (v: View) => void
  onCartOpen: () => void
  onRequireLogin: () => void
  onLogout: () => void
  cartCount: number
  pendingReceiptCount: number
}

export function Sidebar({ role, isLoggedIn, view, onNavigate, onCartOpen, onRequireLogin, onLogout, cartCount, pendingReceiptCount }: Props) {
  const isAdmin = role === 'admin'
  const isSeller = role === 'seller'
  const isBuyer = !isSeller && !isAdmin

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-name">beerstacks</div>
      </div>

      {isBuyer && (
        <>
          <div className="nav-group-label">구매사</div>
          <NavItem icon={<IconHome size={18} />} label="상품 탐색" active={view === 'catalog'} onClick={() => onNavigate('catalog')} />
          <NavItem icon={<IconReceipt size={18} />} label="주문 내역" badge={isLoggedIn ? pendingReceiptCount : 0} active={view === 'orders' || view === 'orderDetail'} onClick={() => (isLoggedIn ? onNavigate('orders') : onRequireLogin())} />
          <button type="button" className="nav-item w-full text-left" onClick={() => (isLoggedIn ? onCartOpen() : onRequireLogin())}>
            <IconCart size={18} />
            <span>장바구니</span>
            {isLoggedIn && cartCount > 0 && <span className="badge-dot">{cartCount}</span>}
          </button>
          <NavItem icon={<IconHeart size={18} />} label="관심 상품" active={view === 'favorites'} onClick={() => (isLoggedIn ? onNavigate('favorites') : onRequireLogin())} />
          <NavItem icon={<IconUsers size={18} />} label="거래 판매사" active={view === 'suppliers'} onClick={() => (isLoggedIn ? onNavigate('suppliers') : onRequireLogin())} />
        </>
      )}

      {isSeller && (
        <>
          <div className="nav-group-label">판매사</div>
          <NavItem icon={<IconHome size={18} />} label="대시보드" active={view === 'seller'} onClick={() => onNavigate('seller')} />
          <NavItem icon={<IconPackage size={18} />} label="내 상품" active={view === 'sellerProducts'} onClick={() => onNavigate('sellerProducts')} />
          <NavItem icon={<IconBox size={18} />} label="재고 현황" active={view === 'sellerInventory'} onClick={() => onNavigate('sellerInventory')} />
          <NavItem icon={<IconReceipt size={18} />} label="주문 처리" badge={3} active={view === 'sellerOrderDetail'} onClick={() => onNavigate('sellerOrderDetail')} />
          <NavItem icon={<IconDollar size={18} />} label="정산" active={view === 'sellerSettlement'} onClick={() => onNavigate('sellerSettlement')} />
        </>
      )}

      {isAdmin && (
        <>
          <div className="nav-group-label">관리자</div>
          <NavItem icon={<IconUsers size={18} />} label="회원 관리" active={view === 'adminUsers'} onClick={() => onNavigate('adminUsers')} />
          <NavItem icon={<IconBox size={18} />} label="상품 벌크 업로드" active={view === 'adminBulkUpload'} onClick={() => onNavigate('adminBulkUpload')} />
          <NavItem icon={<IconAlertTriangle size={18} />} label="연동 모니터링" active={view === 'adminMonitor'} onClick={() => onNavigate('adminMonitor')} />
        </>
      )}

      <div className="nav-group-label">계정</div>
      {isLoggedIn ? (
        <>
          <NavItem icon={<IconSettings size={18} />} label="설정" active={view === 'settings'} onClick={() => onNavigate('settings')} />
          <NavItem icon={<IconLogOut size={18} />} label="로그아웃" onClick={onLogout} />
        </>
      ) : (
        <NavItem icon={<IconUser size={18} />} label="로그인" onClick={onRequireLogin} />
      )}

      <div className="sidebar-footer">
        <button type="button" className="user-chip w-full text-left" onClick={isLoggedIn ? () => onNavigate('account') : onRequireLogin}>
          <div className="user-avatar">
            {isLoggedIn ? (isSeller ? '한' : '신') : '게'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="user-name">{isLoggedIn ? (isSeller ? '한강맥주' : '신촌마트') : '게스트 모드'}</div>
          </div>
          <IconChevronDown size={14} />
        </button>
      </div>
    </aside>
  )
}
