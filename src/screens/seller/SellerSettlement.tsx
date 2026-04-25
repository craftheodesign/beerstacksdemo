import { useState } from 'react'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { IconAlertTriangle, IconCheck, IconClose, IconDollar, IconReceipt, IconTag, IconTrash } from '../../icons'
import { SAMPLE_ORDERS, formatWon, type Order } from '../../data'
import { showToast } from '../../components/ui/Toast'

type TaxInvoiceStatus = 'not_issued' | 'pending' | 'issued' | 'failed' | 'canceled'

interface BusinessProfile {
  corpNum: string
  representative: string
  email: string
  businessAddr: string
}

interface TaxInvoicePreview {
  orderId: string
  status: TaxInvoiceStatus
  mgtKey?: string
  popbillState?: string
  failureReason?: string
}

const TAX_INVOICE_PREVIEWS: Record<string, TaxInvoicePreview> = {
  'ORD-2026-04-1842': {
    orderId: 'ORD-2026-04-1842',
    status: 'issued',
    mgtKey: 'TI-20260416-1842',
    popbillState: '발행완료',
  },
  'ORD-2026-04-1839': {
    orderId: 'ORD-2026-04-1839',
    status: 'pending',
    mgtKey: 'TI-20260416-1839',
    popbillState: '발행대기',
  },
  'ORD-2026-04-1835': {
    orderId: 'ORD-2026-04-1835',
    status: 'failed',
    mgtKey: 'TI-20260415-1835',
    popbillState: '발행실패',
    failureReason: '공급받는자 사업자등록번호 확인 필요',
  },
}

const TAX_INVOICE_STATUS_META: Record<TaxInvoiceStatus, {
  label: string
  badge: 'neutral' | 'brand' | 'info' | 'positive' | 'warning' | 'critical'
  action: string
  description: string
}> = {
  not_issued: {
    label: '미발행',
    badge: 'neutral',
    action: '세금계산서 발행',
    description: '백엔드 발행 API 연동 후 요청할 수 있습니다.',
  },
  pending: {
    label: '발행대기',
    badge: 'warning',
    action: '상태 확인',
    description: '팝빌 발행 요청 또는 상태 동기화가 진행 중입니다.',
  },
  issued: {
    label: '발행완료',
    badge: 'positive',
    action: '상세 보기',
    description: '팝빌 발행이 완료된 세금계산서입니다.',
  },
  failed: {
    label: '발행실패',
    badge: 'critical',
    action: '재시도 정보',
    description: '실패 사유 확인 후 백엔드 재시도 API로 처리합니다.',
  },
  canceled: {
    label: '발행취소',
    badge: 'neutral',
    action: '취소 상세',
    description: '팝빌 발행취소 처리된 세금계산서입니다.',
  },
}

const SELLER_BUSINESS_PROFILE: BusinessProfile = {
  corpNum: '123-81-45678',
  representative: '김젠니',
  email: 'tax@zennihon-liquor.kr',
  businessAddr: '서울특별시 중구 세종대로 110, 12층',
}

const BUYER_BUSINESS_PROFILES: Record<string, BusinessProfile> = {
  '신촌 이자카야 (소매점)': {
    corpNum: '214-32-90871',
    representative: '박신촌',
    email: 'tax@sinchon-izakaya.kr',
    businessAddr: '서울특별시 서대문구 연세로 14, 2층 본사',
  },
  '홍대주류도매 (도매점)': {
    corpNum: '105-87-44210',
    representative: '최홍대',
    email: 'invoice@hongdae-liquor.kr',
    businessAddr: '서울특별시 마포구 양화로 128, 4층',
  },
  '판교 사케바 (소매점)': {
    corpNum: '129-45-66123',
    representative: '이판교',
    email: 'tax@pangyo-sakebar.kr',
    businessAddr: '경기도 성남시 분당구 판교역로 166, 1층',
  },
  '강남주류유통 (도매점)': {
    corpNum: '220-88-73451',
    representative: '정강남',
    email: 'settlement@gn-liquor.kr',
    businessAddr: '서울특별시 강남구 테헤란로 142, 8층',
  },
}

const FALLBACK_BUYER_PROFILE: BusinessProfile = {
  corpNum: '000-00-00000',
  representative: '담당자',
  email: 'tax@example.kr',
  businessAddr: '사업자 등록 주소 확인 필요',
}

function buildTaxInvoicePreview(order: Order): TaxInvoicePreview {
  return TAX_INVOICE_PREVIEWS[order.id] ?? {
    orderId: order.id,
    status: 'not_issued',
  }
}

function taxAmounts(total: number) {
  const supply = Math.round(total / 1.1)
  const vat = total - supply

  return { supply, vat, total }
}

function itemSummary(order: Order) {
  const firstItem = order.items[0]
  if (!firstItem) return '품목 없음'

  return `${firstItem.name}${order.items.length > 1 ? ` 외 ${order.items.length - 1}건` : ''}`
}

function fallbackMgtKey(orderId: string) {
  return `TI-${orderId.replace('ORD-', '').replace(/-/g, '')}`
}

function DetailRow({ label, value, highlight }: { label: string; value: React.ReactNode; highlight?: boolean }) {
  return (
    <div className="summary-row">
      <span className="muted">{label}</span>
      <span className="v" style={highlight ? { color: 'var(--carrot-700)' } : undefined}>{value}</span>
    </div>
  )
}

export function SellerSettlement() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const orders = SAMPLE_ORDERS.slice(0, 4)
  const totalOrder = orders.reduce((s, o) => s + o.total, 0)
  const totalFee = totalOrder * 0.08
  const totalSettle = totalOrder - totalFee
  const selectedPreview = selectedOrder ? buildTaxInvoicePreview(selectedOrder) : null

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">정산</div>
          <div className="page-sub">정산 예정 금액과 내역을 확인하세요.</div>
        </div>
      </div>

      <div className="stat-row settlement-stat-row" style={{ marginBottom: 20 }}>
        <div className="stat">
          <span className="stat-label"><IconReceipt size={14} /> 주문 금액 합계</span>
          <span className="stat-value">{formatWon(totalOrder)}</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconTag size={14} /> 플랫폼 수수료 (8%)</span>
          <span className="stat-value" style={{ color: 'var(--red-700)' }}>-{formatWon(totalFee)}</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconDollar size={14} /> 정산 예정</span>
          <span className="stat-value" style={{ color: 'var(--carrot-700)' }}>{formatWon(totalSettle)}</span>
          <span className="stat-delta">예정일 2026.05.01 (수)</span>
        </div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              {['주문번호', '구매사', '주문일', '주문 금액', '수수료 (8%)', '정산 예정', '주문 상태', '세금계산서', ''].map((h, i) => (
                <th key={i} style={i >= 3 && i <= 5 ? { textAlign: 'right' } : undefined}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              const preview = buildTaxInvoicePreview(o)
              const taxMeta = TAX_INVOICE_STATUS_META[preview.status]

              return (
                <tr key={o.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{o.id}</td>
                  <td className="cell-strong">{o.buyer}</td>
                  <td className="cell-muted">{o.date.split(' ')[0]}</td>
                  <td className="cell-num">{formatWon(o.total)}</td>
                  <td className="cell-num" style={{ color: 'var(--red-700)' }}>-{formatWon(o.total * 0.08)}</td>
                  <td className="cell-num cell-strong" style={{ color: 'var(--carrot-700)' }}>{formatWon(o.total * 0.92)}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td><Badge variant={taxMeta.badge} dot>{taxMeta.label}</Badge></td>
                  <td style={{ textAlign: 'right' }}>
                    <Button variant={preview.status === 'not_issued' || preview.status === 'failed' ? 'primary' : 'outline'} size="sm" onClick={() => setSelectedOrder(o)}>
                      {taxMeta.action}
                    </Button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="m-settlement-list">
        {orders.map(o => {
          const preview = buildTaxInvoicePreview(o)
          const taxMeta = TAX_INVOICE_STATUS_META[preview.status]

          return (
            <article key={o.id} className="m-settlement-card">
              <div className="m-settlement-card-head">
                <div>
                  <div className="m-settlement-order">{o.id}</div>
                  <div className="m-settlement-buyer">{o.buyer}</div>
                  <div className="m-settlement-date">{o.date.split(' ')[0]}</div>
                </div>
              </div>

              <div className="m-settlement-amounts">
                <div className="m-settlement-amount-col">
                  <DetailRow label="주문 금액" value={formatWon(o.total)} />
                  <DetailRow label="수수료 (8%)" value={`-${formatWon(o.total * 0.08)}`} />
                  <DetailRow label="정산 예정" value={formatWon(o.total * 0.92)} highlight />
                </div>
                <div className="m-settlement-status-col">
                  <DetailRow label="주문 상태" value={<StatusBadge status={o.status} />} />
                  <DetailRow label="세금계산서" value={<Badge variant={taxMeta.badge} dot>{taxMeta.label}</Badge>} />
                  <DetailRow label="" value="" />
                </div>
              </div>

              <div className="m-settlement-card-foot">
                <Button variant={preview.status === 'not_issued' || preview.status === 'failed' ? 'primary' : 'outline'} size="sm" onClick={() => setSelectedOrder(o)}>
                  {taxMeta.action}
                </Button>
              </div>
            </article>
          )
        })}
      </div>

      <TaxInvoiceSheet
        order={selectedOrder}
        preview={selectedPreview}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  )
}

function TaxInvoiceSheet({ order, preview, onClose }: { order: Order | null; preview: TaxInvoicePreview | null; onClose: () => void }) {
  const [confirmCancel, setConfirmCancel] = useState(false)

  if (!order || !preview) return null

  const amounts = taxAmounts(order.total)
  const taxMeta = TAX_INVOICE_STATUS_META[preview.status]
  const settlementFee = order.total * 0.08
  const settlementAmount = order.total - settlementFee
  const buyerProfile = BUYER_BUSINESS_PROFILES[order.buyer] ?? FALLBACK_BUYER_PROFILE
  const isRequestReady = preview.status === 'not_issued'
  const isRetryReady = preview.status === 'failed'
  const canCancelIssue = preview.status === 'issued'
  const handleClose = () => {
    setConfirmCancel(false)
    onClose()
  }

  return (
    <>
      <div className="sheet-overlay open" onClick={handleClose} />
      <aside className="sheet open" aria-label="세금계산서 발행 정보 확인">
        <div className="sheet-header">
          <div style={{ flex: 1 }}>
            <div className="sheet-title">세금계산서 발행 정보</div>
            <div className="sheet-sub">{order.buyer} · {order.date.split(' ')[0]}</div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <IconClose size={18} />
          </Button>
        </div>

        <div className="sheet-body">
          <div style={{ display: 'grid', gap: 16 }}>
            <section className="card card-pad">
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div className="section-title" style={{ margin: 0 }}>
                    <IconReceipt size={14} /> 발행 상태
                  </div>
                  <div className="muted" style={{ marginTop: 4, fontSize: 12 }}>{taxMeta.description}</div>
                </div>
                <Badge variant={taxMeta.badge} dot>{taxMeta.label}</Badge>
              </div>

              <div style={{ marginTop: 12 }}>
                <DetailRow label="팝빌 문서번호" value={preview.mgtKey ?? fallbackMgtKey(order.id)} />
                <DetailRow label="팝빌 상태" value={preview.popbillState ?? taxMeta.label} />
                <DetailRow label="국세청 전송" value={canCancelIssue ? '전송 전 · 발행취소 가능' : '상태 조회 API로 확인'} />
                {preview.failureReason && (
                  <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: 'var(--surface-danger)', color: 'var(--text-danger)', display: 'flex', gap: 8, fontSize: 12, fontWeight: 600 }}>
                    <IconAlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{preview.failureReason}</span>
                  </div>
                )}
              </div>
            </section>

            <section className="card card-pad">
              <div className="section-title" style={{ marginTop: 0 }}>
                <IconTag size={14} /> 공급자
              </div>
              <DetailRow label="상호" value={order.seller} />
              <DetailRow label="사업자등록번호" value={SELLER_BUSINESS_PROFILE.corpNum} />
              <DetailRow label="대표자명" value={SELLER_BUSINESS_PROFILE.representative} />
              <DetailRow label="담당자 이메일" value={SELLER_BUSINESS_PROFILE.email} />
              <DetailRow label="사업자 주소" value={SELLER_BUSINESS_PROFILE.businessAddr} />
            </section>

            <section className="card card-pad">
              <div className="section-title" style={{ marginTop: 0 }}>
                <IconTag size={14} /> 공급받는자
              </div>
              <DetailRow label="상호" value={order.buyer} />
              <DetailRow label="사업자등록번호" value={buyerProfile.corpNum} />
              <DetailRow label="대표자명" value={buyerProfile.representative} />
              <DetailRow label="담당자 이메일" value={buyerProfile.email} />
              <DetailRow label="사업자 주소" value={order.businessAddr ?? buyerProfile.businessAddr} />
            </section>

            <section className="card card-pad">
              <div className="section-title" style={{ marginTop: 0 }}>
                <IconReceipt size={14} /> 주문 및 품목
              </div>
              <DetailRow label="주문번호" value={order.id} />
              <DetailRow label="주문일" value={order.date.split(' ')[0]} />
              <DetailRow label="품목 요약" value={itemSummary(order)} />
              <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
                {order.items.map(item => (
                  <div key={`${order.id}-${item.code}`} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, padding: 10, borderRadius: 8, background: 'var(--gray-50)', fontSize: 12 }}>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--fg)' }}>{item.name}</div>
                      <div className="muted" style={{ marginTop: 2 }}>{item.code} · {item.qty}{item.unit}</div>
                    </div>
                    <div style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{formatWon(item.price * item.qty)}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card card-pad">
              <div className="section-title" style={{ marginTop: 0 }}>
                <IconDollar size={14} /> 발행 금액
              </div>
              <DetailRow label="공급가액" value={formatWon(amounts.supply)} />
              <DetailRow label="부가세" value={formatWon(amounts.vat)} />
              <DetailRow label="합계금액" value={formatWon(amounts.total)} highlight />
              <div style={{ height: 1, background: 'var(--stroke-subtle)', margin: '12px 0' }} />
              <DetailRow label="플랫폼 수수료 참고" value={`-${formatWon(settlementFee)}`} />
              <DetailRow label="정산 예정액 참고" value={formatWon(settlementAmount)} />
            </section>

            {confirmCancel && (
              <section className="card card-pad" style={{ borderColor: 'var(--stroke-danger)', background: 'var(--surface-danger)' }}>
                <div className="section-title" style={{ marginTop: 0, color: 'var(--text-danger)' }}>
                  <IconTrash size={14} /> 발행 취소 확인
                </div>
                <div className="type-muted-copy" style={{ color: 'var(--text-danger)' }}>
                  팝빌 CancelIssue는 국세청 전송 이전의 발행완료 세금계산서를 신고 대상에서 제외하는 기능입니다.
                </div>
                <div style={{ marginTop: 12 }}>
                  <DetailRow label="취소 대상" value={preview.mgtKey ?? fallbackMgtKey(order.id)} />
                  <DetailRow label="문서 유형" value="SELL · 매출 세금계산서" />
                  <DetailRow label="취소 메모" value="판매사 정산 화면에서 발행 취소 요청" />
                </div>
              </section>
            )}
          </div>
        </div>

        <div className="sheet-footer">
          <Button variant="outline" size="lg" onClick={handleClose}>
            닫기
          </Button>
          {confirmCancel ? (
            <>
              <Button variant="outline" size="lg" onClick={() => setConfirmCancel(false)}>
                취소 안함
              </Button>
              <Button variant="critical" size="lg" className="flex-1" onClick={() => { setConfirmCancel(false); showToast('세금계산서 발행 취소를 요청했습니다.') }}>
                <IconTrash size={16} />
                발행 취소
              </Button>
            </>
          ) : (
            <>
              {canCancelIssue && (
                <Button variant="critical" size="lg" onClick={() => setConfirmCancel(true)}>
                  발행 취소
                </Button>
              )}
              <Button variant={isRetryReady ? 'critical' : 'primary'} size="lg" className="flex-1" disabled={!isRequestReady && !isRetryReady} onClick={() => showToast(isRetryReady ? '세금계산서 재발행을 요청했습니다.' : isRequestReady ? '세금계산서 발행을 요청했습니다.' : '상태 조회를 요청했습니다.', 'info')}>
                <IconCheck size={16} />
                {isRetryReady ? '세금계산서 재발행' : isRequestReady ? '세금계산서 발행' : '상태 조회'}
              </Button>
            </>
          )}
        </div>
      </aside>
    </>
  )
}
