import { useState } from 'react'
import { IconArrowLeft, IconTruck, IconDollar, IconReceipt, IconSparkles } from '../../icons'
import { type CartItem } from '../../components/cart/CartDrawer'
import { type Role, formatWon, priceFor } from '../../data'
import { Button } from '../../components/ui/Button'

type PayMethod = '계좌이체' | '가상계좌' | '법인카드'

interface Props {
  cart: CartItem[]
  role: Role
  onBack: () => void
  onComplete: (total: number) => void
}

export function CheckoutScreen({ cart, role, onBack, onComplete }: Props) {
  const [payMethod, setPayMethod] = useState<PayMethod>('계좌이체')
  const priceOf = (p: CartItem) => priceFor(p, role) * p.boxUnit
  const subtotal = cart.reduce((s, i) => s + priceOf(i) * i.qty, 0)
  const vat = Math.round(subtotal * 0.1)
  const total = subtotal + vat

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 8, marginBottom: 6 }}>
            <Button variant="ghost" size="sm" onClick={onBack}>
              <IconArrowLeft size={14} /> 장바구니
            </Button>
          </div>
          <div className="page-title">결제</div>
        </div>
      </div>

      <div className="grid max-w-[900px] gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="col" style={{ gap: 16 }}>
          <div className="card card-pad">
            <div className="section-title">
              <IconTruck size={14} /> 배송지
            </div>
            <div className="kv-grid">
              <span className="k">받는 곳</span>
              <span className="v">신촌마트</span>
              <span className="k">주소</span>
              <span className="v">서울특별시 서대문구 연세로 14, 1층</span>
              <span className="k">요청사항</span>
              <span className="v">영업시간(10–22시) 중 배송</span>
            </div>
            <Button variant="outline" size="sm" className="mt-[14px]">
              주소 변경
            </Button>
          </div>

          <div className="card card-pad">
            <div className="section-title">
              <IconDollar size={14} /> 결제수단
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(['계좌이체', '가상계좌', '법인카드'] as PayMethod[]).map(m => (
                <label
                  key={m}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    cursor: 'pointer',
                    padding: '10px 0',
                    borderBottom: '1px solid var(--stroke-subtle)',
                  }}
                >
                  <input
                    type="radio"
                    name="pay"
                    value={m}
                    checked={payMethod === m}
                    onChange={() => setPayMethod(m)}
                    style={{ accentColor: 'var(--carrot-600)', width: 16, height: 16 }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{m}</div>
                    {m === '계좌이체' && (
                      <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 2 }}>
                        NICE 에스크로 · 국민은행 123-45-67890
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
            <div
              style={{
                marginTop: 14,
                padding: '12px 14px',
                background: 'var(--carrot-100)',
                borderRadius: 'var(--r)',
                fontSize: 12,
                color: 'var(--carrot-800)',
                display: 'flex',
                gap: 8,
              }}
            >
              <IconSparkles size={14} strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>에스크로 결제 · 입금 확인 후 판매사 주문 처리가 시작됩니다.</span>
            </div>
          </div>
        </div>

        <div>
          <div className="card card-pad lg:sticky lg:top-[90px]">
            <div className="section-title">
              <IconReceipt size={14} /> 주문 요약
            </div>
            {cart.map((p, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--stroke-subtle)',
                  fontSize: 13,
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ color: 'var(--fg-subtle)', fontSize: 12, marginTop: 2 }}>
                    {p.qty}박스 · {p.boxUnit}병/박스
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                  {formatWon(priceOf(p) * p.qty)}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <div className="summary-row"><span className="muted">상품 금액</span><span className="v">{formatWon(subtotal)}</span></div>
              <div className="summary-row"><span className="muted">부가세 (10%)</span><span className="v">{formatWon(vat)}</span></div>
              <div className="summary-row"><span className="muted">배송비</span><span className="v">무료</span></div>
              <div className="summary-row total"><span>결제 금액</span><span className="v">{formatWon(total)}</span></div>
            </div>
            <Button
              variant="primary"
              size="lg"
              full
              className="mt-4"
              onClick={() => onComplete(total)}
            >
              주문 확정 · {formatWon(total)}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
