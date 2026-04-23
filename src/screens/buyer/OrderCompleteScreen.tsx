import { IconCheck } from '../../icons'
import { formatWon } from '../../data'
import { Button } from '../../components/ui/Button'

interface Props {
  orderId?: string
  total?: number
  onViewOrders: () => void
  onContinue: () => void
}

export function OrderCompleteScreen({ orderId, total, onViewOrders, onContinue }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 20px',
        textAlign: 'center',
        minHeight: '70vh',
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: 'var(--carrot-100)',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--carrot-600)',
          marginBottom: 24,
        }}
      >
        <IconCheck size={34} strokeWidth={2.5} />
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 8 }}>
        주문이 접수되었습니다
      </div>
      <div style={{ fontSize: 15, color: 'var(--fg-subtle)', lineHeight: 1.6, marginBottom: 28 }}>
        판매사에 알림톡이 발송되었습니다.<br />
        주문 상태는 주문 내역에서 확인하세요.
      </div>

      <div className="card" style={{ width: '100%', maxWidth: 400, padding: '20px 24px', marginBottom: 28 }}>
        <div className="kv-grid" style={{ textAlign: 'left' }}>
          <span className="k">주문번호</span>
          <span className="v" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            {orderId || 'ORD-2026-04-1860'}
          </span>
          <span className="k">결제금액</span>
          <span className="v" style={{ fontSize: 16, color: 'var(--carrot-700)' }}>
            {formatWon(total || 0)}
          </span>
          <span className="k">예상 도착일</span>
          <span className="v">4월 22일 (수)</span>
          <span className="k">결제수단</span>
          <span className="v">NICE 에스크로 / 계좌이체</span>
        </div>
      </div>

      <div
        style={{
          padding: '12px 16px',
          background: 'var(--gray-50)',
          borderRadius: 'var(--r)',
          fontSize: 13,
          color: 'var(--fg-muted)',
          lineHeight: 1.6,
          maxWidth: 400,
          width: '100%',
          marginBottom: 24,
          border: '1px solid var(--stroke-subtle)',
        }}
      >
        주문 완료·입금 안내·배송 시작은 알림톡으로 안내됩니다.
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <Button variant="outline" size="lg" onClick={onContinue}>
          계속 쇼핑
        </Button>
        <Button variant="primary" size="lg" onClick={onViewOrders}>
          주문 내역 보기
        </Button>
      </div>
    </div>
  )
}
