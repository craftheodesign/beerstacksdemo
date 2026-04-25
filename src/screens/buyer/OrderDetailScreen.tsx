import { BeerBottle } from '../../components/product/BeerBottle'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { IconArrowLeft, IconTruck, IconCheck, IconRepeat, IconAlertTriangle, IconPackage, IconDollar } from '../../icons'
import { BEER_PRODUCTS, type Order, formatWon, ORDER_STATUSES } from '../../data'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { ProgressStepper } from '../../components/ui/ProgressStepper'
import { showToast } from '../../components/ui/Toast'

interface Props {
  order: Order | null
  onBack: () => void
  onConfirmReceipt: (id: string) => void
  role: string
}

const productStyleByCode = (code: string) =>
  BEER_PRODUCTS.find(product => product.code === code)?.style ?? 'amber'

export function OrderDetailScreen({ order, onBack, onConfirmReceipt }: Props) {
  if (!order) return null
  const steps = ORDER_STATUSES
  const activeIdx = order.statusIdx

  return (
    <div>
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        <Button variant="ghost" size="sm" onClick={onBack}>
          <IconArrowLeft size={14} /> 주문 내역
        </Button>
        <span className="muted" style={{ fontSize: 12 }}>/ {order.id}</span>
      </div>

      <PageHeader
        meta={
          <>
            <StatusBadge status={order.status} />
            <span className="type-code-subtle font-mono">{order.id}</span>
          </>
        }
        title={`${order.seller} · ${order.items[0].name}${order.items.length > 1 ? ` 외 ${order.items.length - 1}건` : ''}`}
        description={`${order.date} 주문 · ${order.buyer}`}
        actions={
          <>
            {order.status === '배송완료' && (
              <Button variant="primary" onClick={() => onConfirmReceipt(order.id)}>
                <IconCheck size={16} /> 수령 완료
              </Button>
            )}
            <Button variant="outline" onClick={() => showToast('주문 내역에서 재주문을 바로 실행할 수 있습니다.', 'info')}>
              <IconRepeat size={16} /> 재주문
            </Button>
          </>
        }
      />

      <Card padding="md" className="mb-4">
        <div className="section-title">
          <IconTruck size={14} /> 주문 진행 상태
        </div>
        <ProgressStepper steps={steps} activeIndex={activeIdx} timestamps={steps.map((_, i) => (i <= activeIdx ? `04.1${5 + i} ${9 + i * 2}:${String((10 + i * 7) % 60).padStart(2, '0')}` : '—'))} />
        {order.status === '배송완료' && (
          <div style={{ marginTop: 14, padding: 12, background: 'var(--carrot-100)', borderRadius: 12, fontSize: 13, color: 'var(--carrot-800)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <IconAlertTriangle size={16} className="flex-shrink-0" />
            <span>상품을 받으셨나요? <strong>수령 완료</strong>를 눌러주세요. 미처리시 <strong>3일 후 자동 승인</strong>됩니다.</span>
          </div>
        )}
      </Card>

      <div className="detail-grid">
        <Card padding="md">
          <div className="section-title">
            <IconPackage size={14} /> 주문 상품 · {order.items.length}건
          </div>
          {order.items.map((it, idx) => (
            <div key={idx} className="cart-line">
              <div className="cart-thumb">
                <BeerBottle style={productStyleByCode(it.code)} size={28} />
              </div>
              <div>
                <div className="cart-name">{it.name}</div>
                <div className="cart-meta" style={{ fontFamily: 'var(--font-mono)' }}>
                  {it.code} · {it.qty}{it.unit} {it.unitSpec ? `· ${it.unitSpec}` : ''}
                </div>
              </div>
              <div className="cart-price">{formatWon(it.price * it.qty)}</div>
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <div className="summary-row"><span className="muted">상품 금액</span><span className="v">{formatWon(order.total / 1.1)}</span></div>
            <div className="summary-row"><span className="muted">부가세 (10%)</span><span className="v">{formatWon(order.total - order.total / 1.1)}</span></div>
            <div className="summary-row total"><span>결제 금액</span><span className="v">{formatWon(order.total)}</span></div>
          </div>
        </Card>

        <div className="col">
          <Card padding="md">
            <div className="section-title">
              <IconTruck size={14} /> 배송 정보
            </div>
            <div className="kv-grid">
              <span className="k">사업자 주소</span><span className="v">{order.businessAddr ?? '서울특별시 서대문구 연세로 14, 2층 본사'}</span>
              <span className="k">수령처</span><span className="v">{order.deliveryName ?? order.buyer}</span>
              <span className="k">담당자</span><span className="v">{order.recipientName ?? '김민준'} · {order.recipientPhone ?? '010-1234-5678'}</span>
              <span className="k">배송지</span><span className="v">{order.addr}</span>
              <span className="k">하역 안내</span><span className="v">{order.unloadingNote ?? '후문 하역 가능'}</span>
              <span className="k">요청사항</span><span className="v">{order.deliveryRequest ?? '영업시간(10-22시) 중 배송'}</span>
              <span className="k">송장번호</span><span className="v" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>CJ-6384-0014-2219</span>
            </div>
          </Card>
          <Card padding="md">
            <div className="section-title">
              <IconDollar size={14} /> 결제 정보
            </div>
            <div className="kv-grid">
              <span className="k">결제 수단</span><span className="v">{order.pg}</span>
              <span className="k">입금 계좌</span><span className="v">국민은행 123-45-67890</span>
              <span className="k">결제 상태</span><span className="v"><Badge variant="positive" dot>승인 완료</Badge></span>
              <span className="k">영수증</span><span className="v" style={{ color: 'var(--blue-700)' }}>세금계산서 요청</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
