import { StatusBadge } from '../../components/ui/Badge'
import { IconReceipt, IconTag, IconDollar } from '../../icons'
import { SAMPLE_ORDERS, formatWon } from '../../data'

export function SellerSettlement() {
  const orders = SAMPLE_ORDERS.slice(0, 4)
  const totalOrder = orders.reduce((s, o) => s + o.total, 0)
  const totalFee = totalOrder * 0.08
  const totalSettle = totalOrder - totalFee

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">정산</div>
          <div className="page-sub">정산 예정 금액과 내역을 확인하세요.</div>
        </div>
      </div>

      <div className="stat-row" style={{ marginBottom: 20 }}>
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
              {['주문번호', '구매사', '주문일', '주문 금액', '수수료 (8%)', '정산 예정', '상태'].map((h, i) => (
                <th key={i} style={i >= 3 && i <= 5 ? { textAlign: 'right' } : undefined}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{o.id}</td>
                <td className="cell-strong">{o.buyer}</td>
                <td className="cell-muted">{o.date.split(' ')[0]}</td>
                <td className="cell-num">{formatWon(o.total)}</td>
                <td className="cell-num" style={{ color: 'var(--red-700)' }}>-{formatWon(o.total * 0.08)}</td>
                <td className="cell-num cell-strong" style={{ color: 'var(--carrot-700)' }}>{formatWon(o.total * 0.92)}</td>
                <td><StatusBadge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
