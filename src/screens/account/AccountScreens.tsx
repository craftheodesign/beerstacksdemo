import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { IconBell, IconBox, IconCart, IconCheck, IconDollar, IconHeart, IconPackage, IconSettings, IconTruck, IconUser, IconUsers } from '../../icons'
import {
  BEER_PRODUCTS,
  SAMPLE_ORDERS,
  formatWon,
  orderUnitPrice,
  salesUnitName,
  type BeerProduct,
  type Role,
} from '../../data'

const roleLabel: Record<Role, string> = {
  buyer_retail: '소매 구매사',
  buyer_wholesale: '도매 구매사',
  seller: '판매사',
  admin: '관리자',
}

function businessName(role: Role) {
  if (role === 'seller') return '한강맥주'
  if (role === 'admin') return 'beerstacks 운영팀'
  return '신촌마트'
}

function accountRows(role: Role) {
  if (role === 'seller') {
    return [
      ['사업자등록번호', '987-65-43210'],
      ['대표 담당자', '이서준 · 010-2200-7788'],
      ['사업자 주소', '서울특별시 마포구 독막로 15, 2층'],
      ['정산 계좌', '국민은행 456-78-90123'],
    ]
  }

  if (role === 'admin') {
    return [
      ['조직', '플랫폼 운영'],
      ['권한', '회원 관리 · 연동 모니터링'],
      ['담당자', '운영 관리자 · ops@beerstacks.kr'],
      ['최근 접속', '2026.04.24 19:10'],
    ]
  }

  return [
    ['사업자등록번호', '123-45-67890'],
    ['대표 담당자', '김민준 · 010-1234-5678'],
    ['사업자 주소', '서울특별시 서대문구 연세로 14, 2층 본사'],
    ['기본 배송지', '신촌마트 1층 매장 입구'],
  ]
}

function KvRows({ rows }: { rows: string[][] }) {
  return (
    <div className="kv-grid">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <span className="k">{label}</span>
          <span className="v">{value}</span>
        </div>
      ))}
    </div>
  )
}

export function AccountScreen({ role, onSettings }: { role: Role; onSettings: () => void }) {
  return (
    <div>
      <PageHeader
        title="계정"
        description="사업자 정보, 담당자, 가격 정책 적용 상태를 확인합니다."
        meta={<Badge variant="positive" dot>승인 완료</Badge>}
        actions={<Button variant="outline" onClick={onSettings}><IconSettings size={16} /> 설정</Button>}
      />

      <div className="detail-grid">
        <Card padding="md">
          <div className="section-title"><IconUser size={14} /> 기본 정보</div>
          <div className="row" style={{ gap: 12, marginBottom: 16 }}>
            <div className="user-avatar">{businessName(role).slice(0, 1)}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{businessName(role)}</div>
              <div className="muted" style={{ fontSize: 12 }}>{roleLabel[role]} · beerstacks 계정</div>
            </div>
          </div>
          <KvRows rows={accountRows(role)} />
        </Card>

        <div className="col">
          <Card padding="md">
            <div className="section-title"><IconDollar size={14} /> 가격 정책</div>
            <KvRows rows={[
              ['현재 계정 유형', roleLabel[role]],
              ['가격 노출', role === 'buyer_retail' ? '도매 단가 + 소매 가산율' : role === 'buyer_wholesale' ? '판매사 도매 단가' : '운영/판매 기준가'],
              ['부가세', '결제 단계에서 10% 별도 계산'],
            ]} />
          </Card>
          <Card padding="md">
            <div className="section-title"><IconTruck size={14} /> 운영 기본값</div>
            <KvRows rows={[
              ['주문 알림', '카카오 알림톡 + 이메일'],
              ['하역 안내', role === 'seller' ? '물류 API 송장 자동 생성' : '후문 하역 가능'],
              ['정산/세금계산서', role === 'seller' ? '월 1회 정산 · Popbill 연동' : '주문별 세금계산서 요청'],
            ]} />
          </Card>
        </div>
      </div>
    </div>
  )
}

export function SettingsScreen({ role, density }: { role: Role; density: 'cozy' | 'compact' }) {
  return (
    <div>
      <PageHeader
        title="설정"
        description="알림, 보안, 사업자 기본값과 화면 표시 옵션을 관리합니다."
        meta={<Badge variant="neutral">{roleLabel[role]}</Badge>}
      />

      <div className="detail-grid">
        <Card padding="md">
          <div className="section-title"><IconBell size={14} /> 알림 채널</div>
          <KvRows rows={[
            ['주문 상태', '알림톡 · 이메일 · 앱 배지'],
            ['정산/세금계산서', role === 'seller' ? '발행 실패 즉시 알림' : '발행 완료 이메일'],
            ['재고 경고', role === 'seller' ? '20박스 미만 알림' : '관심 상품 품절 임박 알림'],
          ]} />
        </Card>
        <Card padding="md">
          <div className="section-title"><IconSettings size={14} /> 보안 및 표시</div>
          <KvRows rows={[
            ['비밀번호', '최근 변경 2026.04.01'],
            ['2단계 인증', '담당자 휴대폰 인증 사용'],
            ['표시 밀도', density === 'compact' ? '컴팩트' : '기본'],
          ]} />
        </Card>
      </div>
    </div>
  )
}

export function FavoritesScreen({
  saved,
  role,
  onOpenProduct,
  onAddToCart,
}: {
  saved: Set<string>
  role: Role
  onOpenProduct: (product: BeerProduct) => void
  onAddToCart: (product: BeerProduct) => void
}) {
  const products = BEER_PRODUCTS.filter(product => saved.has(product.id))

  return (
    <div>
      <PageHeader
        title="관심 상품"
        description="저장한 상품의 가격, 재고, 판매 단위를 빠르게 확인합니다."
        meta={<Badge variant="brand">{products.length}개 저장</Badge>}
      />

      <div className="data-table hidden lg:block">
        <table>
          <thead>
            <tr>
              {['상품', '판매사', '판매 단위', '재고', '주문 단가', ''].map((h, i) => (
                <th key={h} style={i === 3 || i === 4 ? { textAlign: 'right' } : undefined}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="row-click" onClick={() => onOpenProduct(product)}>
                <td className="cell-strong">{product.name}</td>
                <td>{product.seller}</td>
                <td>{salesUnitName(product)}</td>
                <td className="cell-num">{product.stock}</td>
                <td className="cell-num cell-strong">{formatWon(orderUnitPrice(product, role))}</td>
                <td onClick={event => event.stopPropagation()}>
                  <Button size="xs" variant="primary" onClick={() => onAddToCart(product)}>
                    <IconCart size={13} /> 담기
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="m-seller-products">
        {products.map(product => (
          <article key={product.id} className="m-responsive-card" onClick={() => onOpenProduct(product)}>
            <div className="m-responsive-card-head">
              <div>
                <div className="m-responsive-title">{product.name}</div>
                <div className="m-responsive-sub">{product.seller} · {salesUnitName(product)}</div>
              </div>
              <Badge variant={product.stock < 60 ? 'warning' : 'positive'}>재고 {product.stock}</Badge>
            </div>
            <div className="m-responsive-actions" onClick={event => event.stopPropagation()}>
              <Button size="sm" variant="primary" onClick={() => onAddToCart(product)}>담기</Button>
            </div>
          </article>
        ))}
      </div>

      {products.length === 0 && (
        <Card padding="md">
          <div className="section-title"><IconHeart size={14} /> 저장된 상품이 없습니다</div>
          <div className="type-muted-copy">상품 카드의 하트 버튼을 눌러 관심 상품을 모아보세요.</div>
        </Card>
      )}
    </div>
  )
}

export function SuppliersScreen() {
  const suppliers = [
    { name: '한강맥주', status: '거래중', manager: '이서준', recent: SAMPLE_ORDERS[0]?.date ?? '2026-04-18', orders: 8 },
    { name: '제주브루펍', status: '승인대기', manager: '문하늘', recent: '2026-04-16', orders: 2 },
    { name: '부산크래프트', status: '휴면', manager: '박도윤', recent: '2026-03-29', orders: 0 },
  ]

  return (
    <div>
      <PageHeader
        title="거래 판매사"
        description="승인 상태, 담당자, 최근 주문 이력을 확인합니다."
        meta={<Badge variant="brand">{suppliers.filter(s => s.status === '거래중').length}개 거래중</Badge>}
      />
      <div className="card">
        {suppliers.map((supplier, index) => (
          <div key={supplier.name} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, padding: '16px 20px', borderBottom: index < suppliers.length - 1 ? '1px solid var(--stroke-subtle)' : 'none' }}>
            <div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <strong>{supplier.name}</strong>
                <Badge variant={supplier.status === '거래중' ? 'positive' : supplier.status === '승인대기' ? 'warning' : 'neutral'} dot>{supplier.status}</Badge>
              </div>
              <div className="muted" style={{ marginTop: 4, fontSize: 12 }}>담당자 {supplier.manager} · 최근 주문 {supplier.recent}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{supplier.orders}건</div>
              <div className="muted" style={{ fontSize: 11 }}>최근 30일 주문</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function NotificationsScreen({ role }: { role: Role }) {
  const items = [
    { icon: <IconPackage size={14} />, title: '한강 IPA 재고가 60박스 아래로 내려갔습니다', meta: '관심 상품 · 오늘 14:21', tone: 'warning' as const },
    { icon: <IconCheck size={14} />, title: 'ORD-2026-04-1841 수령 확인이 필요합니다', meta: '주문 내역 · 오늘 11:08', tone: 'brand' as const },
    { icon: <IconUsers size={14} />, title: role === 'seller' ? '신규 구매사 거래 요청이 도착했습니다' : '제주브루펍 거래 승인 대기중입니다', meta: '거래 판매사 · 어제', tone: 'neutral' as const },
    { icon: <IconDollar size={14} />, title: '세금계산서 발행 상태가 업데이트되었습니다', meta: '정산 · 2026.04.22', tone: 'positive' as const },
  ]

  return (
    <div>
      <PageHeader
        title="알림"
        description="주문, 재고, 정산, 거래 승인 알림을 확인합니다."
        meta={<Badge variant="warning" dot>읽지 않음 2</Badge>}
      />
      <div className="card">
        {items.map((item, index) => (
          <div key={item.title} style={{ display: 'grid', gridTemplateColumns: '32px 1fr auto', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: index < items.length - 1 ? '1px solid var(--stroke-subtle)' : 'none' }}>
            <span className="icon-btn" style={{ pointerEvents: 'none' }}>{item.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{item.title}</div>
              <div className="muted" style={{ marginTop: 3, fontSize: 12 }}>{item.meta}</div>
            </div>
            <Badge variant={item.tone}>확인</Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
