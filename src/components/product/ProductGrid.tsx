import { useEffect, useRef, useState } from 'react'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { PageHeader } from '../ui/PageHeader'
import { cn } from '../ui/cn'
import { ProductCard } from './ProductCard'
import { PromoBannerCarousel } from './PromoBannerCarousel'
import { IconCheck, IconChevronDown, IconRepeat } from '../../icons'
import { BEER_PRODUCTS, BEER_CATEGORIES, priceFor, type BeerProduct, type Role } from '../../data'
import { showToast } from '../ui/Toast'

interface Props {
  role: Role
  isLoggedIn: boolean
  density?: 'cozy' | 'compact'
  onOpenProduct: (p: BeerProduct) => void
  onAddToCart: (p: BeerProduct) => void
  onRequireLogin: () => void
  saved: Set<string>
  toggleSave: (id: string) => void
  search: string
}

const SORT_OPTIONS = ['추천순', '낮은가격순', '높은가격순', '평점순']

interface SortOptionButtonProps {
  label: string
  active: boolean
  mobile?: boolean
  onSelect: () => void
}

function SortOptionButton({ label, active, mobile, onSelect }: SortOptionButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        mobile ? 'bottom-sheet-item' : 'sort-popover-item',
        active && 'selected',
      )}
      onClick={onSelect}
    >
      <span>{label}</span>
      {active && <IconCheck size={mobile ? 18 : 14} />}
    </button>
  )
}

export function ProductGrid({ role, isLoggedIn, density = 'cozy', onOpenProduct, onAddToCart, onRequireLogin, saved, toggleSave, search }: Props) {
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('추천순')
  const [sortOpen, setSortOpen] = useState(false)
  const chipRowRef = useRef<HTMLDivElement>(null)
  const [chipFade, setChipFade] = useState({ left: false, right: false })

  useEffect(() => {
    const chipRow = chipRowRef.current
    if (!chipRow) return

    const updateChipFade = () => {
      const scrollBuffer = 1
      const hasOverflow = chipRow.scrollWidth > chipRow.clientWidth + scrollBuffer
      const next = {
        left: hasOverflow && chipRow.scrollLeft > scrollBuffer,
        right: hasOverflow && chipRow.scrollLeft + chipRow.clientWidth < chipRow.scrollWidth - scrollBuffer,
      }

      setChipFade(current => (
        current.left === next.left && current.right === next.right ? current : next
      ))
    }

    updateChipFade()
    const frame = window.requestAnimationFrame(updateChipFade)
    chipRow.addEventListener('scroll', updateChipFade, { passive: true })
    window.addEventListener('resize', updateChipFade)

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateChipFade)
      : null
    resizeObserver?.observe(chipRow)

    return () => {
      window.cancelAnimationFrame(frame)
      chipRow.removeEventListener('scroll', updateChipFade)
      window.removeEventListener('resize', updateChipFade)
      resizeObserver?.disconnect()
    }
  }, [])

  let list = BEER_PRODUCTS.filter(p => {
    if (cat !== 'all' && p.category !== cat) return false
    if (search && !(p.name.includes(search) || p.seller.includes(search) || p.maker.includes(search))) return false
    return true
  })
  if (sort === '낮은가격순') list = [...list].sort((a, b) => priceFor(a, role) - priceFor(b, role))
  if (sort === '높은가격순') list = [...list].sort((a, b) => priceFor(b, role) - priceFor(a, role))
  if (sort === '평점순') list = [...list].sort((a, b) => b.rating - a.rating)

  return (
    <div>
      <div className="-mx-7 -mt-7 mb-5 lg:mb-6">
        <PromoBannerCarousel onOpenProduct={onOpenProduct} />
      </div>

      <PageHeader
        title="전체 상품"
        actions={(
          <Button variant="outline" size="sm" onClick={isLoggedIn ? () => showToast('최근 주문 상품을 기준으로 재주문 후보를 준비했습니다.', 'info') : onRequireLogin}>
            <IconRepeat size={14} />
            지난 주문 재주문
          </Button>
        )}
      />

      <div className="filter-bar">
        <div className={cn('chip-scroll', chipFade.left && 'has-left-fade', chipFade.right && 'has-right-fade')}>
          <div ref={chipRowRef} className="chip-row">
            {BEER_CATEGORIES.map(c => (
              <Chip key={c.id} selected={cat === c.id} onClick={() => setCat(c.id)}>
                {c.label}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="meta-strip">
        <span><strong>{list.length}</strong>개 상품</span>
        <span className="meta-spacer" />
        <div className="sort-wrap">
          <button
            type="button"
            className="sort-button"
            onClick={() => setSortOpen(v => !v)}
          >
            {sort}<IconChevronDown size={14} />
          </button>
          {sortOpen && (
            <>
              <div className="sort-popover-scrim" onClick={() => setSortOpen(false)} />
              <div className="sort-popover open">
                {SORT_OPTIONS.map(o => (
                  <SortOptionButton
                    key={o}
                    label={o}
                    active={sort === o}
                    onSelect={() => { setSort(o); setSortOpen(false) }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className={`bottom-sheet-backdrop ${sortOpen ? 'open' : ''}`} onClick={() => setSortOpen(false)} />
      <div className={`bottom-sheet ${sortOpen ? 'open' : ''}`}>
        <div className="bottom-sheet-handle" />
        <div className="bottom-sheet-title">정렬</div>
        <div className="bottom-sheet-list">
            {SORT_OPTIONS.map(o => (
              <SortOptionButton
                key={o}
                label={o}
                active={sort === o}
                mobile
                onSelect={() => { setSort(o); setSortOpen(false) }}
              />
            ))}
          </div>
      </div>

      <div className={[
        'product-grid',
        density === 'compact'
          ? 'lg:[grid-template-columns:repeat(auto-fill,minmax(180px,1fr))] lg:gap-[10px]'
          : '',
      ].join(' ')}>
        {list.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            role={role}
            isLoggedIn={isLoggedIn}
            saved={saved.has(product.id)}
            onOpen={onOpenProduct}
            onAddToCart={onAddToCart}
            onRequireLogin={onRequireLogin}
            onToggleSave={toggleSave}
          />
        ))}
      </div>
    </div>
  )
}
