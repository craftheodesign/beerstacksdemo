import { BeerBox } from './BeerBottle'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { cn } from '../ui/cn'
import { PriceMask } from '../ui/PriceMask'
import { IconPlus, IconHeart, IconHeartFilled } from '../../icons'
import { formatWon, orderUnitPrice, priceFor, salesUnitName, unitSpecLabel, type BeerProduct, type Role } from '../../data'

interface Props {
  product: BeerProduct
  role: Role
  isLoggedIn: boolean
  saved: boolean
  onOpen: (product: BeerProduct) => void
  onAddToCart: (product: BeerProduct) => void
  onRequireLogin: () => void
  onToggleSave: (id: string) => void
}

function tagVariant(tag: string): 'brand' | 'info' | 'critical' | 'neutral' {
  if (tag === '베스트셀러') return 'brand'
  if (tag === '신상') return 'info'
  if (tag === '품절임박') return 'critical'
  return 'neutral'
}

export function ProductCard({ product, role, isLoggedIn, saved, onOpen, onAddToCart, onRequireLogin, onToggleSave }: Props) {
  const price = priceFor(product, role)
  const unitName = salesUnitName(product)
  const orderPrice = orderUnitPrice(product, role)
  const stockLow = product.stock < 60

  return (
    <Card
      className="product-card"
      onClick={() => onOpen(product)}
    >
      <div className="product-thumb">
        {product.image ? (
          <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <BeerBox style={product.style} />
        )}
        <div className="product-stock-tag">
          {product.tags?.[0] ? (
            <Badge variant={tagVariant(product.tags[0])}>{product.tags[0]}</Badge>
          ) : stockLow ? (
            <Badge variant="warning">재고 {product.stock}</Badge>
          ) : null}
        </div>
        <button
          type="button"
          className={cn('product-save', saved && 'saved')}
          onClick={event => {
            event.stopPropagation()
            onToggleSave(product.id)
          }}
        >
          {saved ? <IconHeartFilled size={15} /> : <IconHeart size={15} />}
        </button>
        <div className="product-pkg-tag">
          {unitSpecLabel(product)}
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span>{product.seller}</span>
          <span className="dot" />
          <span>{product.origin}</span>
        </div>
        <div className="product-name">
          {product.name}
        </div>
        <div className="product-specs">
          <span className="spec">{product.cat}</span>
          <span className="spec">{product.abv}%</span>
        </div>
        <div className="product-price-block items-stretch gap-2">
          <div className="price-col flex-1">
            {isLoggedIn ? (
              <>
                <span className="price-main">{formatWon(orderPrice)}<span className="price-unit">/{unitName}</span></span>
                <div className="mt-1 text-[12px] font-medium text-[var(--fg-subtle)]">
                  {product.pkg || unitName}당 {formatWon(price)}
                </div>
              </>
            ) : (
              <PriceMask className="h-full w-full" onUnlock={onRequireLogin}>
                <div>
                  <span className="price-main">{formatWon(orderPrice)}<span className="price-unit">/{unitName}</span></span>
                  <div className="mt-1 text-[12px] font-medium text-[var(--fg-subtle)]">
                    {product.pkg || unitName}당 {formatWon(price)}
                  </div>
                </div>
              </PriceMask>
            )}
          </div>
          <Button
            variant="neutral"
            size="sm"
            className="shrink-0 self-stretch !h-auto min-h-[40px] px-3"
            onClick={event => {
              event.stopPropagation()
              if (!isLoggedIn) {
                onRequireLogin()
                return
              }
              onAddToCart(product)
            }}
          >
            <IconPlus size={13} /> {isLoggedIn ? '담기' : '로그인'}
          </Button>
        </div>
      </div>
    </Card>
  )
}
