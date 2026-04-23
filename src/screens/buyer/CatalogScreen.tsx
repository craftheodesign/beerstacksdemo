import { ProductGrid } from '../../components/product/ProductGrid'
import { type BeerProduct, type Role } from '../../data'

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

export function CatalogScreen(props: Props) {
  return <ProductGrid {...props} />
}
