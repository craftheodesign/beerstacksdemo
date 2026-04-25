import { StatusBadge } from '../../components/ui/Badge'
import { IconSliders, IconReceipt, IconDollar, IconTruck, IconAlertTriangle, IconRepeat, IconTrendingUp } from '../../icons'
import { type Order, formatWon } from '../../data'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatCard } from '../../components/ui/StatCard'
import { showToast } from '../../components/ui/Toast'

interface Props {
  orders: Order[]
  onOpen: (o: Order) => void
  onReorder: (o: Order) => void
  onConfirmReceipt: (id: string) => void
}

export function OrdersScreen({ orders, onOpen, onReorder, onConfirmReceipt }: Props) {
  return (
    <div>
      <PageHeader
        title="주문 내역"
        description="배송/수령 상태를 확인하고, 지난 주문을 재주문할 수 있습니다."
        actions={<Button variant="outline" onClick={() => showToast('기간 · 상태 필터는 샘플 데이터 기준으로 준비되었습니다.', 'info')}><IconSliders size={16} /> 기간 · 상태</Button>}
      />

      <div className="stat-row">
        {[
          { label: '이번 달 주문', icon: <IconReceipt size={14} />, value: '12건', delta: '전월 대비 +3', up: true },
          { label: '누적 결제 금액', icon: <IconDollar size={14} />, value: '₩ 8,420,300', delta: '결제 완료분' },
          { label: '배송중', icon: <IconTruck size={14} />, value: '2건', delta: '출고처리 · 판매사확인' },
          { label: '수령 확인 필요', icon: <IconAlertTriangle size={14} />, value: '1건', delta: '미처리시 3일 후 자동 승인', warn: true },
        ].map(s => (
          <StatCard
            key={s.label}
            icon={s.icon}
            label={s.label}
            value={s.value}
            tone={s.warn ? 'brand' : 'default'}
            hint={
              <span className={s.up ? 'stat-delta up' : 'stat-delta'}>
              {s.up && <IconTrendingUp size={12} className="text-text-positive" />}{s.delta}
              </span>
            }
          />
        ))}
      </div>

      <div className="data-table hidden lg:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stroke-subtle bg-surface-page">
              {['주문번호', '주문일시', '판매사', '상품', '결제 금액', '상태', ''].map((h, i) => (
                <th key={i} className={`px-4 py-3 text-left text-label-sm font-semibold text-text-subtle ${i === 4 ? 'text-right' : ''}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-b border-stroke-subtle last:border-0 hover:bg-surface-page cursor-pointer" onClick={() => onOpen(o)}>
                <td className="px-4 py-3.5 font-mono text-body-sm">{o.id}</td>
                <td className="px-4 py-3.5 text-text-subtle">{o.date}</td>
                <td className="px-4 py-3.5 font-semibold">{o.seller}</td>
                <td className="px-4 py-3.5">
                  <div className="font-semibold">{o.items[0].name}</div>
                  {o.items.length > 1 && <div className="type-footnote">외 {o.items.length - 1}건</div>}
                </td>
                <td className="px-4 py-3.5 text-right font-bold tabular-nums">{formatWon(o.total)}</td>
                <td className="px-4 py-3.5"><StatusBadge status={o.status} /></td>
                <td className="px-4 py-3.5" onClick={e => e.stopPropagation()}>
                  <div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}>
                    {o.status === '배송완료' && (
                      <Button size="xs" variant="primary" onClick={() => onConfirmReceipt(o.id)}>수령확인</Button>
                    )}
                    <Button size="xs" variant="outline" onClick={() => onReorder(o)}>
                      <IconRepeat size={13} /> 재주문
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="m-orders">
        {orders.map(o => (
          <div key={o.id} className="m-order-card" onClick={() => onOpen(o)}>
            <div className="row-1">
              <span className="m-onum">{o.id}</span>
              <StatusBadge status={o.status} />
            </div>
            <div className="m-oname">
              {o.items[0].name}{o.items.length > 1 ? ` 외 ${o.items.length - 1}건` : ''}
            </div>
            <div className="m-ometa">{o.seller} · {o.date}</div>
            <div className="m-obottom" onClick={e => e.stopPropagation()}>
              <span className="m-oprice">{formatWon(o.total)}</span>
              <div className="row" style={{ gap: 6 }}>
                {o.status === '배송완료' && (
                  <Button size="xs" variant="primary" onClick={() => onConfirmReceipt(o.id)}>수령확인</Button>
                )}
                <Button size="xs" variant="outline" onClick={() => onReorder(o)}>
                  <IconRepeat size={13} /> 재주문
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
