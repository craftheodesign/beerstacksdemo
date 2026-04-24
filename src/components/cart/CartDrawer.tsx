import { BeerBox } from '../product/BeerBottle'
import { Button } from '../ui/Button'
import { QtyStepper } from '../ui/QtyStepper'
import { IconClose, IconCart, IconTrash, IconSparkles } from '../../icons'
import { type BeerProduct, type Role, formatWon, orderUnitPrice, salesUnitName, unitSpecLabel } from '../../data'

export type CartItem = BeerProduct & { qty: number }

interface Props {
  open: boolean
  cart: CartItem[]
  onClose: () => void
  onInc: (id: string) => void
  onDec: (id: string) => void
  onRemove: (id: string) => void
  onCheckout: () => void
  role: Role
}

export function CartDrawer({ open, cart, onClose, onInc, onDec, onRemove, onCheckout, role }: Props) {
  const priceOf = (p: CartItem) => orderUnitPrice(p, role)
  const subtotal = cart.reduce((s, i) => s + priceOf(i) * i.qty, 0)
  const vat = Math.round(subtotal * 0.1)
  const total = subtotal + vat

  return (
    <>
      <div
        className={`sheet-overlay ${open ? 'open' : ''}`}
        onClick={onClose}
      />
      <aside
        className={`sheet ${open ? 'open' : ''}`}
        aria-hidden={!open}
      >
        <div className="sheet-header">
          <div style={{ flex: 1 }}>
            <div className="sheet-title">장바구니</div>
            <div className="sheet-sub">{cart.length}개 품목 · 박스/케그 단위 주문</div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <IconClose size={18} />
          </Button>
        </div>

        <div className="sheet-body">
          {cart.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'var(--fg-subtle)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <IconCart size={40} style={{ display: 'block' }} />
              <div style={{ marginTop: 12, fontWeight: 600, color: 'var(--fg)' }}>장바구니가 비어있습니다</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>담고싶은 상품을 둘러보세요</div>
            </div>
          ) : (
            <>
              {cart.map(p => (
                <div key={p.id} className="cart-line">
                  <div className="cart-thumb">
                    <BeerBox style={p.style} />
                  </div>
                  <div>
                    <div className="cart-name">{p.name}</div>
                    <div className="cart-meta">{p.seller} · {unitSpecLabel(p)}</div>
                    <div className="mt-1 text-[12px] font-semibold text-[var(--fg-muted)]">
                      수량 {p.qty}{salesUnitName(p)}
                    </div>
                    <div className="row" style={{ marginTop: 8, gap: 8 }}>
                      <QtyStepper value={p.qty} onChange={v => v < p.qty ? onDec(p.id) : onInc(p.id)} min={1} />
                      <Button variant="ghost" size="icon" className="w-7 h-7 text-text-subtle hover:text-text-danger" onClick={() => onRemove(p.id)}>
                        <IconTrash size={14} />
                      </Button>
                    </div>
                  </div>
                  <div className="cart-price">{formatWon(priceOf(p) * p.qty)}</div>
                </div>
              ))}

              <div style={{ marginTop: 20 }}>
                <div className="summary-row"><span className="muted">상품 금액</span><span className="v">{formatWon(subtotal)}</span></div>
                <div className="summary-row"><span className="muted">부가세 (10%)</span><span className="v">{formatWon(vat)}</span></div>
                <div className="summary-row"><span className="muted">배송비</span><span className="v">무료</span></div>
                <div className="summary-row total"><span>결제 예정 금액</span><span className="v">{formatWon(total)}</span></div>
              </div>

              <div style={{ marginTop: 12, padding: 12, background: 'var(--carrot-100)', borderRadius: 12, fontSize: 12, color: 'var(--carrot-800)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <IconSparkles size={14} className="flex-shrink-0 mt-0.5" />
                <span>주문 수량은 박스/케그 기준입니다. NICE 에스크로 결제 완료시 판매사에 카카오 알림톡이 자동 발송됩니다.</span>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="sheet-footer">
            <Button variant="outline" size="lg" onClick={onClose}>
              계속 쇼핑
            </Button>
            <Button variant="primary" size="lg" className="flex-1" onClick={onCheckout}>
              결제하기 · {formatWon(total)}
            </Button>
          </div>
        )}
      </aside>
    </>
  )
}
