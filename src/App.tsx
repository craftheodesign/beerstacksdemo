import { useState, useEffect } from 'react'
import { AppShell } from './components/layout/AppShell'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { MobileTopbar } from './components/layout/MobileTopbar'
import { MobileSearch } from './components/layout/MobileSearch'
import { MobileNav } from './components/layout/MobileNav'
import { ProductSheet } from './components/product/ProductSheet'
import { CartDrawer, type CartItem } from './components/cart/CartDrawer'
import { Button } from './components/ui/Button'
import { Card } from './components/ui/Card'
import { SegmentedControl } from './components/ui/SegmentedControl'
import { showToast } from './components/ui/Toast'
import { LoginScreen } from './screens/auth/LoginScreen'
import { SignupScreen } from './screens/auth/SignupScreen'
import { CatalogScreen } from './screens/buyer/CatalogScreen'
import { OrdersScreen } from './screens/buyer/OrdersScreen'
import { OrderDetailScreen } from './screens/buyer/OrderDetailScreen'
import { CheckoutScreen } from './screens/buyer/CheckoutScreen'
import { OrderCompleteScreen } from './screens/buyer/OrderCompleteScreen'
import { SellerDashboard } from './screens/seller/SellerDashboard'
import { SellerOrderDetail } from './screens/seller/SellerOrderDetail'
import { SellerProductList } from './screens/seller/SellerProductList'
import { SellerInventory } from './screens/seller/SellerInventory'
import { SellerSettlement } from './screens/seller/SellerSettlement'
import { ADMIN_USERS, AdminUserMgmt, type AdminUser } from './screens/admin/AdminUserMgmt'
import { AdminBulkUpload } from './screens/admin/AdminBulkUpload'
import { AdminIntegrationMonitor } from './screens/admin/AdminIntegrationMonitor'
import { AdminAccountEditor } from './screens/admin/AdminAccountEditor'
import { AccountScreen, FavoritesScreen, NotificationsScreen, SettingsScreen, SuppliersScreen } from './screens/account/AccountScreens'
import { BEER_PRODUCTS, SAMPLE_ORDERS, orderUnitPrice, salesUnitName, unitSpecLabel, type BeerProduct, type Order, type Role } from './data'
import { IconClose, IconSparkles } from './icons'

type View =
  | 'login' | 'signup'
  | 'account' | 'settings' | 'favorites' | 'suppliers' | 'notifications'
  | 'catalog' | 'orders' | 'orderDetail' | 'checkout' | 'orderComplete'
  | 'seller' | 'sellerOrderDetail' | 'sellerProducts' | 'sellerInventory' | 'sellerSettlement'
  | 'adminUsers' | 'adminBulkUpload' | 'adminMonitor' | 'adminAccountEdit'

const PAGE_TITLE: Record<View, string> = {
  login: '로그인', signup: '회원가입',
  account: '계정', settings: '설정', favorites: '관심 상품',
  suppliers: '거래 판매사', notifications: '알림',
  catalog: '상품 탐색', orders: '주문 내역', orderDetail: '주문 상세',
  checkout: '결제', orderComplete: '주문 완료',
  seller: '대시보드', sellerOrderDetail: '주문 처리',
  sellerProducts: '내 상품', sellerInventory: '재고 현황', sellerSettlement: '정산',
  adminUsers: '회원 관리', adminBulkUpload: '벌크 업로드',
  adminMonitor: '연동 모니터링', adminAccountEdit: '계정 수정',
}

const VIEW_VALUES: View[] = [
  'login', 'signup',
  'account', 'settings', 'favorites', 'suppliers', 'notifications',
  'catalog', 'orders', 'orderDetail', 'checkout', 'orderComplete',
  'seller', 'sellerOrderDetail', 'sellerProducts', 'sellerInventory', 'sellerSettlement',
  'adminUsers', 'adminBulkUpload', 'adminMonitor', 'adminAccountEdit',
]

const ROLE_VALUES: Role[] = ['buyer_retail', 'buyer_wholesale', 'seller', 'admin']

interface QaBootstrap {
  isLoggedIn: boolean
  role: Role
  density: 'cozy' | 'compact'
  view: View
  selected: BeerProduct | null
  sheetOpen: boolean
  cartOpen: boolean
  currentOrder: Order | null
  completedOrder: Order | null
  editingUser: AdminUser | null
  search: string
  cart: CartItem[]
}

function readQaBootstrap(): QaBootstrap {
  const isLocalQaHost =
    typeof window !== 'undefined'
    && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')

  if (!isLocalQaHost) {
    return {
      isLoggedIn: false,
      role: 'buyer_retail',
      density: 'cozy',
      view: 'catalog',
      selected: null,
      sheetOpen: false,
      cartOpen: false,
      currentOrder: null,
      completedOrder: null,
      editingUser: null,
      search: '',
      cart: [],
    }
  }

  const params = new URLSearchParams(window.location.search)
  const qaRole = params.get('qaRole')
  const qaView = params.get('qaView')
  const qaDensity = params.get('qaDensity')
  const qaOrderIndex = Number(params.get('qaOrderIndex') ?? '')
  const qaUserIndex = Number(params.get('qaUserIndex') ?? '')
  const qaSelected = params.get('qaSelected')
  const sampleCart: CartItem[] = [{ ...BEER_PRODUCTS[0], qty: 2 }, { ...BEER_PRODUCTS[6], qty: 1 }]
  const selectedOrder = Number.isInteger(qaOrderIndex) && qaOrderIndex >= 0 ? SAMPLE_ORDERS[qaOrderIndex] ?? null : null
  const selectedUser = Number.isInteger(qaUserIndex) && qaUserIndex >= 0 ? ADMIN_USERS[qaUserIndex] ?? null : null
  const selectedProduct = qaSelected
    ? BEER_PRODUCTS.find(product => product.id === qaSelected || product.code === qaSelected) ?? null
    : null
  const view = VIEW_VALUES.includes(qaView as View) ? (qaView as View) : 'catalog'
  const role = ROLE_VALUES.includes(qaRole as Role) ? (qaRole as Role) : 'buyer_retail'
  const density = qaDensity === 'compact' ? 'compact' : 'cozy'
  const isLoggedIn = params.get('qaLogin') === '1' || params.get('qaLogin') === 'true'
  const cart = params.get('qaCart') === 'sample' ? sampleCart : []
  const cartOpen = params.get('qaCartOpen') === '1' || params.get('qaCartOpen') === 'true'
  const sheetOpen = params.get('qaSheetOpen') === '1' || params.get('qaSheetOpen') === 'true'
  const currentOrder = selectedOrder ?? ((view === 'orderDetail' || view === 'sellerOrderDetail') ? SAMPLE_ORDERS[0] : null)
  const completedOrder = view === 'orderComplete' ? selectedOrder ?? SAMPLE_ORDERS[0] : null
  const editingUser = selectedUser ?? (view === 'adminAccountEdit' ? ADMIN_USERS[0] : null)
  const selected = selectedProduct
    ?? ((view === 'catalog' && sheetOpen) ? BEER_PRODUCTS[0] : null)

  return {
    isLoggedIn,
    role,
    density,
    view,
    selected,
    sheetOpen,
    cartOpen,
    currentOrder,
    completedOrder,
    editingUser,
    search: params.get('qaSearch') ?? '',
    cart,
  }
}

export default function App() {
  const qaBootstrap = readQaBootstrap()
  const [isLoggedIn, setIsLoggedIn] = useState(qaBootstrap.isLoggedIn)
  const [role, setRole] = useState<Role>(qaBootstrap.role)
  const [density] = useState<'cozy' | 'compact'>(qaBootstrap.density)
  const [tweaksOpen, setTweaksOpen] = useState(false)
  const [view, setView] = useState<View>(qaBootstrap.view)
  const [selected, setSelected] = useState<BeerProduct | null>(qaBootstrap.selected)
  const [sheetOpen, setSheetOpen] = useState(qaBootstrap.sheetOpen)
  const [cartOpen, setCartOpen] = useState(qaBootstrap.cartOpen)
  const [currentOrder, setCurrentOrder] = useState<Order | null>(qaBootstrap.currentOrder)
  const [completedOrder, setCompletedOrder] = useState<Order | null>(qaBootstrap.completedOrder)
  const [editingUser, setEditingUser] = useState<AdminUser | null>(qaBootstrap.editingUser)
  const [search, setSearch] = useState(qaBootstrap.search)
  const [saved, setSaved] = useState<Set<string>>(new Set([BEER_PRODUCTS[0]?.id, BEER_PRODUCTS[6]?.id].filter(Boolean)))
  const [cart, setCart] = useState<CartItem[]>(qaBootstrap.cart)
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS)

  // Role-based auto view switch
  useEffect(() => {
    const sharedViews: View[] = ['account', 'settings', 'favorites', 'suppliers', 'notifications']
    const sellerViews: View[] = ['seller', 'sellerOrderDetail', 'sellerProducts', 'sellerInventory', 'sellerSettlement']
    const adminViews: View[] = ['adminUsers', 'adminBulkUpload', 'adminMonitor', 'adminAccountEdit']
    if (sharedViews.includes(view)) return
    if (role === 'seller' && !sellerViews.includes(view)) setView('seller')
    if (role === 'admin' && !adminViews.includes(view)) setView('adminUsers')
    if (role !== 'seller' && role !== 'admin' && (sellerViews.includes(view) || adminViews.includes(view))) setView('catalog')
  }, [role])

  const toggleSave = (id: string) => {
    setSaved(s => {
      const n = new Set(s)
      if (n.has(id)) { n.delete(id); showToast('관심 상품에서 제거', 'info') }
      else { n.add(id); showToast('관심 상품에 추가') }
      return n
    })
  }

  const requireLogin = () => {
    setSheetOpen(false)
    setCartOpen(false)
    setView('login')
    showToast('로그인 후 가격과 주문 기능을 이용할 수 있어요', 'info')
  }

  const addToCart = (product: BeerProduct, qty = 1) => {
    if (!isLoggedIn) {
      requireLogin()
      return
    }
    setCart(c => {
      const i = c.findIndex(x => x.id === product.id)
      if (i >= 0) { const n = [...c]; n[i] = { ...n[i], qty: n[i].qty + qty }; return n }
      return [...c, { ...product, qty }]
    })
    showToast(`${product.name} ${qty}박스 담았어요`)
  }

  const inc = (id: string) => setCart(c => c.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x))
  const dec = (id: string) => setCart(c => c.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
  const remove = (id: string) => setCart(c => c.filter(x => x.id !== id))

  const openProduct = (p: BeerProduct) => { setSelected(p); setSheetOpen(true) }

  const checkout = () => {
    if (!isLoggedIn) {
      requireLogin()
      return
    }
    const newOrder: Order = {
      id: `ORD-2026-04-${1850 + Math.floor(Math.random() * 99)}`,
      date: '2026-04-18 ' + new Date().toTimeString().slice(0, 5),
      buyer: '신촌마트 (소매점)',
      seller: cart[0]?.seller || '—',
      items: cart.map(c => ({
        code: c.code,
        name: c.name,
        qty: c.qty,
        unit: salesUnitName(c),
        unitSpec: unitSpecLabel(c),
        price: orderUnitPrice(c, role),
      })),
      total: cart.reduce((s, c) => s + orderUnitPrice(c, role) * c.qty, 0) * 1.1,
      status: '결제완료',
      statusIdx: 0,
      addr: '서울특별시 서대문구 연세로 14, 1층 매장 입구',
      businessAddr: '서울특별시 서대문구 연세로 14, 2층 본사',
      deliveryName: '신촌마트 1층 매장',
      recipientName: '김민준',
      recipientPhone: '010-1234-5678',
      deliveryRequest: '영업시간(10-22시) 중 배송',
      unloadingNote: '후문 하역 가능',
      pg: 'NICE 에스크로 / 계좌이체',
    }
    setOrders(o => [newOrder, ...o])
    setCompletedOrder(newOrder)
    setCart([])
    setCartOpen(false)
    setView('orderComplete')
    showToast('결제 완료 · 판매사에 알림톡이 발송되었습니다')
  }

  const onOpenOrder = (o: Order) => { setCurrentOrder(o); setView('orderDetail') }
  const confirmReceipt = (id: string) => {
    setOrders(os => os.map(o => o.id === id ? { ...o, status: '수령완료', statusIdx: 4 } : o))
    setCurrentOrder(o => o && o.id === id ? { ...o, status: '수령완료', statusIdx: 4 } : o)
    showToast('수령 확인이 완료되었습니다. 정산이 진행됩니다.')
  }

  const reorder = (o: Order) => {
    if (!isLoggedIn) {
      requireLogin()
      return
    }
    const toAdd = o.items.map(it => {
      const full = BEER_PRODUCTS.find(p => p.code === it.code) || BEER_PRODUCTS[0]
      return { ...full, qty: it.qty }
    })
    setCart(c => {
      const m = new Map(c.map(x => [x.id, { ...x }]))
      toAdd.forEach(x => {
        const existing = m.get(x.id)
        if (existing) existing.qty += x.qty
        else m.set(x.id, x)
      })
      return Array.from(m.values())
    })
    setCartOpen(true)
    showToast(`${o.items.length}개 상품을 장바구니에 담았습니다`)
  }

  const cartCount = cart.reduce((s, c) => s + c.qty, 0)
  const pendingReceiptCount = orders.filter(o => o.statusIdx === 3).length
  const isAuth = ['login', 'signup'].includes(view)
  const isSearchable = role === 'seller' ? '주문번호, 상품코드로 검색' : '상품명, 판매사, 제조사로 검색'

  if (isAuth) {
    return (
      <>
        {view === 'login' && (
          <LoginScreen onLogin={r => {
            setIsLoggedIn(true)
            setRole(r === 'seller' ? 'seller' : r === 'admin' ? 'admin' : 'buyer_retail')
            setView(r === 'seller' ? 'seller' : r === 'admin' ? 'adminUsers' : 'catalog')
          }} onSignup={() => setView('signup')} defaultRole={role === 'seller' ? 'seller' : role === 'admin' ? 'admin' : 'buyer'} />
        )}
        {view === 'signup' && (
          <SignupScreen onSubmit={() => setView('login')} onBack={() => setView('login')} />
        )}
        <div id="toast" className="toast" />
      </>
    )
  }

  const pageTitle = PAGE_TITLE[view] || 'beerstacks'
  const roleOptions: Array<{ value: Role; label: string }> = [
    { value: 'buyer_retail', label: '소매' },
    { value: 'buyer_wholesale', label: '도매' },
    { value: 'seller', label: '판매사' },
    { value: 'admin', label: '관리자' },
  ]
  return (
    <>
      <AppShell
        sidebar={
          <Sidebar
            role={role}
            isLoggedIn={isLoggedIn}
            view={view}
            onNavigate={setView as (v: string) => void}
            onCartOpen={() => setCartOpen(true)}
            onRequireLogin={requireLogin}
            onLogout={() => {
              setIsLoggedIn(false)
              setRole('buyer_retail')
              setView('catalog')
              setCart([])
              setCartOpen(false)
              setSheetOpen(false)
            }}
            cartCount={cartCount}
            pendingReceiptCount={pendingReceiptCount}
          />
        }
        topbar={
          <Topbar
            search={search}
            isLoggedIn={isLoggedIn}
            onSearch={setSearch}
            placeholder={isSearchable}
            onLogin={requireLogin}
            onTweaks={() => setTweaksOpen(v => !v)}
            onNotifications={() => setView('notifications')}
          />
        }
        mobileTopbar={
          <MobileTopbar
            title={pageTitle}
            showBack={view === 'orderDetail' || view === 'sellerOrderDetail'}
            onBack={() => {
              if (view === 'orderDetail') setView('orders')
              if (view === 'sellerOrderDetail') setView('seller')
            }}
            actions={isLoggedIn ? undefined : (
              <Button variant="secondary" size="sm" className="h-8 px-3" onClick={requireLogin}>
                로그인
              </Button>
            )}
            onNotifications={() => setView('notifications')}
          />
        }
        mobileSearch={
          <MobileSearch value={search} onChange={setSearch} placeholder={isSearchable} />
        }
        mobileNav={
          <MobileNav
            role={role}
            isLoggedIn={isLoggedIn}
            view={view}
            onNavigate={setView as (v: string) => void}
            onCartOpen={() => setCartOpen(true)}
            onRequireLogin={requireLogin}
            cartCount={cartCount}
          />
        }
      >
        {view === 'catalog' && (
          <CatalogScreen role={role} isLoggedIn={isLoggedIn} density={density} onOpenProduct={openProduct} onAddToCart={p => addToCart(p)} onRequireLogin={requireLogin} saved={saved} toggleSave={toggleSave} search={search} />
        )}
        {view === 'orders' && (
          <OrdersScreen orders={orders} onOpen={onOpenOrder} onReorder={reorder} onConfirmReceipt={confirmReceipt} />
        )}
        {view === 'orderDetail' && (
          <OrderDetailScreen order={currentOrder} onBack={() => setView('orders')} onConfirmReceipt={confirmReceipt} role={role} />
        )}
        {view === 'checkout' && (
          <CheckoutScreen cart={cart} role={role} onBack={() => setCartOpen(true)} onComplete={() => checkout()} />
        )}
        {view === 'orderComplete' && (
          <OrderCompleteScreen orderId={completedOrder?.id} total={completedOrder?.total} onViewOrders={() => { setCurrentOrder(completedOrder); setView('orders') }} onContinue={() => setView('catalog')} />
        )}
        {view === 'account' && (
          <AccountScreen role={role} onSettings={() => setView('settings')} />
        )}
        {view === 'settings' && (
          <SettingsScreen role={role} density={density} />
        )}
        {view === 'favorites' && (
          <FavoritesScreen saved={saved} role={role} onOpenProduct={openProduct} onAddToCart={p => addToCart(p)} />
        )}
        {view === 'suppliers' && <SuppliersScreen />}
        {view === 'notifications' && <NotificationsScreen role={role} />}
        {view === 'seller' && (
          <SellerDashboard onRoleSwitch={() => setRole('buyer_retail')} onOpenOrder={o => { setCurrentOrder(o); setView('sellerOrderDetail') }} />
        )}
        {view === 'sellerOrderDetail' && (
          <SellerOrderDetail order={currentOrder} onBack={() => setView('seller')} />
        )}
        {view === 'sellerProducts' && <SellerProductList />}
        {view === 'sellerInventory' && <SellerInventory />}
        {view === 'sellerSettlement' && <SellerSettlement />}
        {view === 'adminUsers' && (
          <AdminUserMgmt onEditUser={u => { setEditingUser(u); setView('adminAccountEdit') }} />
        )}
        {view === 'adminBulkUpload' && <AdminBulkUpload />}
        {view === 'adminMonitor' && <AdminIntegrationMonitor />}
        {view === 'adminAccountEdit' && (
          <AdminAccountEditor user={editingUser} onBack={() => setView('adminUsers')} />
        )}
      </AppShell>

      <ProductSheet open={sheetOpen} product={selected} isLoggedIn={isLoggedIn} onClose={() => setSheetOpen(false)} onAddToCart={addToCart} onRequireLogin={requireLogin} role={role} saved={selected ? saved.has(selected.id) : false} onToggleSave={toggleSave} />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        onCheckout={checkout}
        role={role}
      />

      {isLoggedIn && (
        <Button
          variant="outline"
          size="icon"
          className="fixed left-4 top-1/2 z-30 h-12 w-12 -translate-y-1/2 rounded-full bg-white text-black shadow-s3 hover:bg-white lg:hidden"
          onClick={() => setTweaksOpen(v => !v)}
          title="Tweaks"
        >
          <IconSparkles size={18} />
        </Button>
      )}

      {/* Tweaks panel */}
      <div className={`surface-panel-fill fixed left-4 right-4 top-1/2 z-50 flex max-h-[72vh] -translate-y-1/2 flex-col overflow-hidden rounded-[8px] border border-stroke-subtle shadow-s3 transition-all duration-200 sm:left-[248px] sm:right-auto sm:w-[320px] lg:left-[272px] ${tweaksOpen ? 'pointer-events-auto translate-x-0 opacity-100 scale-100' : 'pointer-events-none -translate-x-3 opacity-0 scale-[0.98]'}`}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-stroke-subtle">
          <h4 className="font-bold text-title-md text-text-strong">Tweaks</h4>
          <Button variant="ghost" size="icon" className="w-7 h-7" onClick={() => setTweaksOpen(false)}>
            <IconClose size={14} />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          <Card tone="muted" padding="sm">
            <div className="text-label-md font-semibold text-text-strong mb-2">계정 유형 (가격 정책)</div>
            <SegmentedControl value={role} onChange={setRole} options={roleOptions} size="sm" />
            <div className="text-body-sm text-text-subtle mt-1.5 leading-relaxed">
              {role === 'buyer_retail' && '도매 단가 + 15% 가산율이 적용된 소매 가격이 노출됩니다.'}
              {role === 'buyer_wholesale' && '판매사가 입력한 도매 단가가 그대로 노출됩니다.'}
              {role === 'seller' && '주문 처리 · 재고 · 정산 중심의 판매사 화면입니다.'}
              {role === 'admin' && '회원 관리 · 상품 업로드 · 연동 모니터링 중심의 관리자 화면입니다.'}
            </div>
          </Card>

          <Card tone="muted" padding="sm">
            <div className="text-label-md font-semibold text-text-strong mb-2">빠른 이동</div>
            <div className="flex flex-col gap-1.5">
              {([
                ['로그인', () => setView('login')],
                ['회원가입', () => setView('signup')],
                ['계정', () => setView('account')],
                ['설정', () => setView('settings')],
                ['알림', () => setView('notifications')],
                ['상품 탐색', () => setView('catalog')],
                ['관심 상품', () => setView('favorites')],
                ['거래 판매사', () => setView('suppliers')],
                ['주문 내역', () => setView('orders')],
                ['결제 화면', () => { setCart([{ ...BEER_PRODUCTS[0], qty: 2 }, { ...BEER_PRODUCTS[6], qty: 1 }]); setView('checkout') }],
                ['주문 상세', () => { setCurrentOrder(orders[0]); setView('orderDetail') }],
                ['판매사 주문처리', () => { setRole('seller'); setCurrentOrder(orders[0]); setView('sellerOrderDetail') }],
                ['판매사 상품목록', () => { setRole('seller'); setView('sellerProducts') }],
                ['재고 현황', () => { setRole('seller'); setView('sellerInventory') }],
                ['관리자 회원관리', () => { setRole('admin'); setView('adminUsers') }],
                ['벌크 업로드', () => { setRole('admin'); setView('adminBulkUpload') }],
                ['연동 모니터링', () => { setRole('admin'); setView('adminMonitor') }],
              ] as [string, () => void][]).map(([label, fn]) => (
                <Button
                  key={label}
                  variant="outline"
                  size="sm"
                  full
                  className="justify-start h-9"
                  onClick={() => { fn(); setTweaksOpen(false) }}
                >
                  {label}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
      {tweaksOpen && <div className="fixed inset-0 z-40" onClick={() => setTweaksOpen(false)} />}

      <div id="toast" className="toast" />
    </>
  )
}
