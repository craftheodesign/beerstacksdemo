import { useState } from 'react'
import { BeerBottle } from '../../components/product/BeerBottle'
import { Badge } from '../../components/ui/Badge'
import { IconArrowLeft, IconTruck, IconRepeat, IconPackage, IconDollar, IconUsers } from '../../icons'
import { BEER_PRODUCTS, type Order, formatWon, ORDER_STATUSES } from '../../data'
import { showToast } from '../../components/ui/Toast'
import { Button } from '../../components/ui/Button'
import { ProgressStepper } from '../../components/ui/ProgressStepper'

interface Props {
  order: Order | null
  onBack: () => void
}

const productStyleByCode = (code: string) =>
  BEER_PRODUCTS.find(product => product.code === code)?.style ?? 'amber'

export function SellerOrderDetail({ order, onBack }: Props) {
  const [statusIdx, setStatusIdx] = useState(order?.statusIdx || 0)
  const [trackingNum, setTrackingNum] = useState('')
  const [manualMode, setManualMode] = useState(false)
  const steps = ORDER_STATUSES

  const advance = () => {
    if (statusIdx < steps.length - 1) {
      setStatusIdx(s => s + 1)
      showToast('상태가 업데이트되었습니다.')
    }
  }

  if (!order) return null

  return (
    <div>
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        <Button variant="ghost" size="sm" onClick={onBack}>
          <IconArrowLeft size={14} /> 주문 목록
        </Button>
        <span className="muted" style={{ fontSize: 12 }}>/ {order.id}</span>
      </div>
      <div className="page-head">
        <div>
          <div className="page-title">{order.items[0].name || '주문 상세'}</div>
          <div className="page-sub">{order.date} · {order.buyer}</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <Button variant="outline" onClick={() => showToast('주문서 출력 파일을 준비했습니다.', 'info')}><IconRepeat size={16} /> 주문서 출력</Button>
          {statusIdx < 4 && (
            <Button variant="primary" onClick={advance}>
              {statusIdx === 0 ? '주문 확인' : statusIdx === 1 ? '출고 처리' : statusIdx === 2 ? '배송 완료 처리' : '완료'}
            </Button>
          )}
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 16 }}>
        <div className="section-title"><IconTruck size={14} /> 처리 상태</div>
        <div style={{ marginBottom: 16 }}>
          <ProgressStepper steps={steps} activeIndex={statusIdx} />
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginTop: 14,
            padding: '12px 14px',
            background: 'var(--gray-50)',
            borderRadius: 'var(--r)',
            flexWrap: 'wrap',
          }}
        >
          <Badge variant="info" dot>API 자동 · 물류 API 연결</Badge>
          <Badge variant="positive" dot>알림톡 발송 완료</Badge>
          {manualMode && <Badge variant="warning" dot>수기 fallback 활성</Badge>}
        </div>
        <div style={{ marginTop: 14 }}>
          <Button variant="outline" size="sm" onClick={() => setManualMode(v => !v)}>
            {manualMode ? '자동 연동으로 전환' : '수기 입력 (연동 실패 시)'}
          </Button>
          {manualMode && (
            <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>송장번호</div>
                <input
                  type="text"
                  placeholder="CJ-0000-0000-0000"
                  value={trackingNum}
                  onChange={e => setTrackingNum(e.target.value)}
                  style={{
                    width: '100%',
                    height: 40,
                    padding: '0 12px',
                    border: '1px solid var(--stroke-neutral)',
                    borderRadius: 'var(--r)',
                    fontSize: 13,
                    fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>
              <Button variant="primary" onClick={() => showToast(trackingNum ? '수기 배송 정보를 저장했습니다.' : '송장번호 없이 수기 상태를 저장했습니다.', 'info')}>저장</Button>
            </div>
          )}
        </div>
      </div>

      <div className="detail-grid">
        <div className="card card-pad">
          <div className="section-title"><IconPackage size={14} /> 주문 상품</div>
          {order.items.map((it, i) => (
            <div key={i} className="cart-line">
              <div className="cart-thumb">
                <BeerBottle style={productStyleByCode(it.code)} size={28} />
              </div>
              <div>
                <div className="cart-name">{it.name}</div>
                <div className="cart-meta">{it.code} · {it.qty}{it.unit} {it.unitSpec ? `· ${it.unitSpec}` : ''}</div>
              </div>
              <div className="cart-price">{formatWon(it.price * it.qty)}</div>
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <div className="summary-row total"><span>결제 금액</span><span className="v">{formatWon(order.total)}</span></div>
          </div>
        </div>
        <div className="col">
          <div className="card card-pad">
            <div className="section-title"><IconUsers size={14} /> 구매사 · 배송지</div>
            <div className="kv-grid">
              <span className="k">구매사</span><span className="v">{order.buyer}</span>
              <span className="k">사업자 주소</span><span className="v">{order.businessAddr ?? '서울특별시 서대문구 연세로 14, 2층 본사'}</span>
              <span className="k">수령처</span><span className="v">{order.deliveryName ?? order.buyer}</span>
              <span className="k">담당자</span><span className="v">{order.recipientName ?? '김민준'} · {order.recipientPhone ?? '010-1234-5678'}</span>
              <span className="k">배송지</span><span className="v">{order.addr}</span>
              <span className="k">하역 안내</span><span className="v">{order.unloadingNote ?? '후문 하역 가능'}</span>
              <span className="k">결제</span><span className="v">{order.pg}</span>
            </div>
          </div>
          <div className="card card-pad">
            <div className="section-title"><IconDollar size={14} /> 정산 예정</div>
            <div className="kv-grid">
              <span className="k">주문 금액</span><span className="v">{formatWon(order.total)}</span>
              <span className="k">플랫폼 수수료</span><span className="v" style={{ color: 'var(--red-700)' }}>-{formatWon(order.total * 0.08)}</span>
              <span className="k">정산 예정</span><span className="v" style={{ color: 'var(--carrot-700)', fontWeight: 700 }}>{formatWon(order.total * 0.92)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
