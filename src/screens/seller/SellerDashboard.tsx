import { StatusBadge } from '../../components/ui/Badge'
import { IconReceipt, IconTruck, IconDollar, IconAlertTriangle, IconTrendingUp, IconPackage, IconChevronRight, IconBox } from '../../icons'
import { SAMPLE_ORDERS, formatWon, type Order } from '../../data'
import { Button } from '../../components/ui/Button'
import { showToast } from '../../components/ui/Toast'

interface Props {
  onRoleSwitch: () => void
  onOpenOrder: (o: Order) => void
}

export function SellerDashboard({ onRoleSwitch, onOpenOrder }: Props) {
  const newOrders = SAMPLE_ORDERS.filter(o => o.statusIdx <= 1)
  const processing = SAMPLE_ORDERS.filter(o => o.statusIdx >= 2 && o.statusIdx <= 3)
  const settlement = SAMPLE_ORDERS.reduce((s, o) => s + o.total * 0.92, 0)

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 10, marginBottom: 6 }}>
            <span className="role-pill" style={{ background: '#e7f0fe', color: 'var(--blue-700)' }}>
              <IconBox size={12} strokeWidth={2.2} /> 판매사 계정
            </span>
            <span className="muted" style={{ fontSize: 12 }}>한강맥주 · 사업자 987-65-43210</span>
          </div>
          <div className="page-title">판매사 대시보드</div>
          <div className="page-sub">오늘의 신규 주문과 정산 예정 금액을 확인하세요.</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <Button variant="outline" onClick={onRoleSwitch}>구매사 화면으로 전환</Button>
          <Button variant="primary" onClick={() => showToast('재고 추가 입력을 준비했습니다.', 'info')}><IconPackage size={16} /> 재고 추가</Button>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat">
          <span className="stat-label"><IconReceipt size={14} /> 신규 주문</span>
          <span className="stat-value" style={{ color: 'var(--carrot-700)' }}>{newOrders.length}건</span>
          <span className="stat-delta up"><IconTrendingUp size={12} /> 확인 대기 {newOrders.filter(o => o.statusIdx === 0).length}</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconTruck size={14} /> 출고/배송중</span>
          <span className="stat-value">{processing.length}건</span>
          <span className="stat-delta">오늘 출고 대기 2건</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconDollar size={14} /> 정산 예정 금액</span>
          <span className="stat-value">{formatWon(settlement)}</span>
          <span className="stat-delta">수수료 8% 차감 기준</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconAlertTriangle size={14} /> 재고 알림</span>
          <span className="stat-value" style={{ color: 'var(--red-700)' }}>2 SKU</span>
          <span className="stat-delta">품절 임박 상품</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-4">
        <div className="card">
          <div className="row" style={{ gap: 10, padding: '16px 20px', borderBottom: '1px solid var(--stroke-subtle)' }}>
            <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-0.02em' }}>신규 · 처리중 주문</div>
            <span className="badge brand">{SAMPLE_ORDERS.length}</span>
            <span className="spacer" />
            <Button size="sm" variant="ghost" onClick={() => showToast('주문 처리 화면에서 전체 주문을 확인할 수 있습니다.', 'info')}>
              전체 보기 <IconChevronRight size={14} />
            </Button>
          </div>
          {SAMPLE_ORDERS.slice(0, 4).map(o => (
            <div
              key={o.id}
              className="grid cursor-pointer grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 hover:bg-[var(--gray-50)]"
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--stroke-subtle)',
              }}
              onClick={() => onOpenOrder(o)}
            >
              <div className="min-w-0">
                <div className="truncate text-[14px] font-semibold">{o.items[0].name}{o.items.length > 1 ? ` 외 ${o.items.length - 1}건` : ''}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-subtle)', marginTop: 2 }}>{o.id}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{o.buyer}</div>
              </div>
              <div className="justify-self-end">
                <StatusBadge status={o.status} />
              </div>
              <div className="self-end text-[17px] font-bold [font-variant-numeric:tabular-nums]">{formatWon(o.total)}</div>
              <div className="row justify-self-end self-end" style={{ gap: 6 }}>
                {o.statusIdx === 0 && <Button size="xs" variant="primary" onClick={event => { event.stopPropagation(); showToast(`${o.id} 주문을 확인했습니다.`) }}>주문 확인</Button>}
                {o.statusIdx === 1 && <Button size="xs" variant="primary" onClick={event => { event.stopPropagation(); showToast(`${o.id} 출고 처리를 시작했습니다.`) }}>출고 처리</Button>}
                {o.statusIdx === 2 && <Button size="xs" variant="outline" onClick={event => { event.stopPropagation(); showToast('배송 상태 입력은 주문 상세에서 저장할 수 있습니다.', 'info') }}>배송 상태 입력</Button>}
                {o.statusIdx >= 3 && <Button size="xs" variant="outline" onClick={event => { event.stopPropagation(); onOpenOrder(o) }}>상세</Button>}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <div className="card card-pad">
            <div className="section-title"><IconPackage size={14} /> 재고 현황</div>
            {[
              { n: '한강 페일 에일 330ml', sku: 'BS-10031', st: 412, cap: 600 },
              { n: '한강 IPA 500ml', sku: 'BS-10032', st: 248, cap: 400 },
              { n: '한강 둔치 스타우트 500ml', sku: 'BS-10038', st: 36, cap: 200, low: true },
            ].map((r, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--stroke-subtle)' : 'none' }}>
                <div className="flex justify-between" style={{ marginBottom: 6 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{r.n}</div>
                    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-subtle)' }}>{r.sku}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', fontSize: 14, color: r.low ? 'var(--red-700)' : 'var(--fg)' }}>{r.st}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>/ {r.cap} 박스</div>
                  </div>
                </div>
                <div style={{ height: 4, background: 'var(--gray-200)', borderRadius: 2, overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${(r.st / r.cap) * 100}%`,
                      background: r.low ? 'var(--red-700)' : 'var(--carrot-400)',
                      borderRadius: 2,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="card card-pad">
            <div className="section-title"><IconDollar size={14} /> 이달 정산 내역</div>
            <div className="kv-grid">
              <span className="k">주문 금액 합계</span><span className="v" style={{ textAlign: 'right' }}>{formatWon(settlement / 0.92)}</span>
              <span className="k">플랫폼 수수료 (8%)</span><span className="v" style={{ textAlign: 'right', color: 'var(--red-700)' }}>-{formatWon(settlement / 0.92 * 0.08)}</span>
              <span className="k">정산 예정 금액</span><span className="v" style={{ textAlign: 'right', color: 'var(--carrot-700)', fontWeight: 700 }}>{formatWon(settlement)}</span>
              <span className="k">정산 예정일</span><span className="v" style={{ textAlign: 'right' }}>2026.05.01 (수)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
