import { useState, useEffect } from 'react'
import { BeerBox } from './BeerBottle'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { QtyStepper } from '../ui/QtyStepper'
import { cn } from '../ui/cn'
import { PriceMask } from '../ui/PriceMask'
import { IconArrowLeft, IconClose, IconStar, IconHeart } from '../../icons'
import { type BeerProduct, type BeerStyle, type Role, formatWon, priceFor } from '../../data'

const THUMB_STYLES: BeerStyle[] = ['gold', 'amber', 'wheat', 'dark']

interface Props {
  open: boolean
  product: BeerProduct | null
  isLoggedIn: boolean
  onClose: () => void
  onAddToCart: (p: BeerProduct, qty: number) => void
  onRequireLogin: () => void
  role: Role
}

export function ProductSheet({ open, product, isLoggedIn, onClose, onAddToCart, onRequireLogin, role }: Props) {
  const [qty, setQty] = useState(1)
  const [thumbIdx, setThumbIdx] = useState(0)
  useEffect(() => { setQty(1); setThumbIdx(0) }, [product?.id])

  if (!product) return null
  const price = priceFor(product, role)
  const tierLabel = role === 'buyer_retail' ? '소매 단가' : '도매 단가'
  const boxPrice = price * product.boxUnit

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
          <Button variant="ghost" size="icon" className="-ml-2" onClick={onClose}>
            <IconArrowLeft size={18} />
          </Button>
          <div style={{ flex: 1 }}>
            <div className="sheet-title">상품 상세</div>
            <div className="sheet-sub">코드 {product.code} · 판매사 {product.seller}</div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <IconClose size={18} />
          </Button>
        </div>

        <div className="sheet-body">
          <div className="detail-hero">
            <div className="absolute inset-0 flex items-center justify-center">
              <BeerBox style={[product.style, ...THUMB_STYLES].filter((v, i, a) => a.indexOf(v) === i)[thumbIdx] ?? product.style} />
            </div>
            <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
              <Badge variant="brand">{product.cat}</Badge>
              {product.tags?.map(t => <Badge key={t} variant="neutral">{t}</Badge>)}
            </div>
          </div>

          <div className="detail-thumbrow">
            {[product.style, ...THUMB_STYLES].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setThumbIdx(i)}
                className={cn('t', thumbIdx === i && 'sel')}
              >
                <BeerBox style={s} />
              </button>
            ))}
          </div>

          <div className="detail-info">
            <div className="muted" style={{ fontSize: 12, fontWeight: 500, marginTop: 16 }}>
              {product.maker} · {product.origin}
            </div>
            <h1>{product.name}</h1>
            <div className="row" style={{ gap: 8, fontSize: 13, color: 'var(--fg-subtle)' }}>
              <span className="flex items-center gap-1 text-text-accent">
                <IconStar size={14} /><strong className="text-text-strong">{product.rating}</strong>
              </span>
              <span>리뷰 {product.reviews}</span>
              <span>·</span>
              <span>박스당 {product.boxUnit}병 · 재고 <strong className={product.stock < 100 ? 'text-text-danger' : 'text-text-strong'}>{product.stock}</strong> 박스</span>
            </div>

            <div className="price-hero">
              <div className="min-w-0">
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--fg-subtle)' }}>
                  {tierLabel}
                </div>
                {isLoggedIn ? (
                  <>
                    <div className="row" style={{ alignItems: 'baseline', gap: 6 }}>
                      <span className="main">{formatWon(price)}</span>
                      <span className="per">/ 병</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 2 }}>
                      박스({product.boxUnit}병) <strong className="text-text-strong">{formatWon(boxPrice)}</strong>
                    </div>
                  </>
                ) : (
                  <PriceMask className="mt-1 w-fit min-w-[220px]" onUnlock={onRequireLogin}>
                    <div>
                      <div className="row" style={{ alignItems: 'baseline', gap: 6 }}>
                        <span className="main">{formatWon(price)}</span>
                        <span className="per">/ 병</span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 2 }}>
                        박스({product.boxUnit}병) <strong className="text-text-strong">{formatWon(boxPrice)}</strong>
                      </div>
                    </div>
                  </PriceMask>
                )}
              </div>
            </div>

            <div className="spec-grid">
              {[
                ['카테고리', product.cat],
                ['도수', `${product.abv}%`],
                ['용량', `${product.vol}ml`],
                ['박스 입수량', `${product.boxUnit}병`],
                ['제조/수입사', product.maker],
                ['원산지', product.origin],
                ['상품코드', product.code],
                ['판매사 코드', product.sellerCode],
              ].map(([k, v]) => (
                <div key={k} className="spec-item">
                  <span className="sl">{k}</span>
                  <span className={cn('sv', ['상품코드', '판매사 코드'].includes(k) && 'font-mono text-[12px]')}>
                    {v}
                  </span>
                </div>
              ))}
            </div>

            {product.desc && (
              <div style={{ marginTop: 20, padding: 14, background: 'var(--gray-50)', borderRadius: 12, fontSize: 13, lineHeight: 1.6, color: 'var(--fg-muted)' }}>
                {product.desc}
              </div>
            )}
          </div>
        </div>

        <div className="sheet-footer">
          <QtyStepper value={qty} onChange={setQty} min={1} size="lg" />
          <Button variant="outline" size="lg">
            <IconHeart size={16} /> 관심
          </Button>
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            onClick={() => {
              if (!isLoggedIn) {
                onClose()
                onRequireLogin()
                return
              }
              onAddToCart(product, qty)
              onClose()
            }}
          >
            {isLoggedIn ? `${formatWon(boxPrice * qty)} · 장바구니 담기` : '로그인 후 주문 가능'}
          </Button>
        </div>
      </aside>
    </>
  )
}
