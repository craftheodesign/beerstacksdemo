export type BeerStyle = 'amber' | 'gold' | 'dark' | 'pale' | 'red' | 'green' | 'wheat'
export type Role = 'buyer_retail' | 'buyer_wholesale' | 'seller' | 'admin'

export interface BeerProduct {
  id: string
  code: string
  sellerCode: string
  seller: string
  name: string
  category: string
  cat: string
  maker: string
  origin: string
  abv: number
  vol: number
  boxUnit: number
  pkg: string
  stock: number
  wholesalePrice: number
  style: BeerStyle
  rating: number
  reviews: number
  tags?: string[]
  desc?: string
}

export interface OrderItem {
  code: string
  name: string
  qty: number
  unit: string
  price: number
}

export interface Order {
  id: string
  date: string
  buyer: string
  seller: string
  items: OrderItem[]
  total: number
  status: string
  statusIdx: number
  addr: string
  pg: string
}

export const BEER_CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'lager', label: '라거' },
  { id: 'ipa', label: 'IPA' },
  { id: 'stout', label: '스타우트' },
  { id: 'wheat', label: '밀맥주' },
  { id: 'ale', label: '에일' },
  { id: 'import', label: '수입맥주' },
  { id: 'craft', label: '수제맥주' },
  { id: 'zero', label: '무알콜' },
]

export type BottleColorKey = 'body' | 'foam' | 'label' | 'accent'
export type BeerStyleColors = Record<BottleColorKey, string>

export const BEER_STYLES: Record<BeerStyle, BeerStyleColors> = {
  amber: { body: '#c77a2a', foam: '#f3dcb0', label: '#1a1c20', accent: '#f9c674' },
  gold:  { body: '#e2a63b', foam: '#f8e6b8', label: '#1a1c20', accent: '#ffd779' },
  dark:  { body: '#3e2a1c', foam: '#e8d5b0', label: '#f4c35a', accent: '#7a4e2a' },
  pale:  { body: '#f0c870', foam: '#fff1c8', label: '#1a1c20', accent: '#e2a63b' },
  red:   { body: '#a33121', foam: '#f0d5b8', label: '#f5e2b5', accent: '#d75a3e' },
  green: { body: '#2d5a3a', foam: '#e8e0bb', label: '#fff', accent: '#6ea880' },
  wheat: { body: '#eccf85', foam: '#fff6d6', label: '#1a1c20', accent: '#c89a44' },
}

export const BEER_PRODUCTS: BeerProduct[] = [
  {
    id: 'BS-10031', code: 'BS-10031', sellerCode: 'SE-012',
    seller: '한강맥주', name: '한강 페일 에일 330ml',
    category: 'ale', cat: '에일',
    maker: '한강브루잉', origin: '대한민국',
    abv: 5.0, vol: 330, boxUnit: 24, pkg: '병',
    stock: 412, wholesalePrice: 2800, style: 'amber',
    rating: 4.6, reviews: 182, tags: ['베스트셀러'],
    desc: '서울 성수동 브루어리에서 생산. 시트러스 홉 향과 깔끔한 피니시가 특징.',
  },
  {
    id: 'BS-10032', code: 'BS-10032', sellerCode: 'SE-012',
    seller: '한강맥주', name: '한강 IPA 500ml',
    category: 'ipa', cat: 'IPA',
    maker: '한강브루잉', origin: '대한민국',
    abv: 6.5, vol: 500, boxUnit: 20, pkg: '병',
    stock: 248, wholesalePrice: 3400, style: 'gold',
    rating: 4.8, reviews: 241, tags: ['신상'],
  },
  {
    id: 'BS-20114', code: 'BS-20114', sellerCode: 'SE-004',
    seller: '바바리아수입', name: '바이스비어 헤페 500ml',
    category: 'wheat', cat: '밀맥주',
    maker: 'Weihenstephan', origin: '독일',
    abv: 5.4, vol: 500, boxUnit: 20, pkg: '병',
    stock: 88, wholesalePrice: 4200, style: 'wheat',
    rating: 4.7, reviews: 96,
  },
  {
    id: 'BS-20118', code: 'BS-20118', sellerCode: 'SE-004',
    seller: '바바리아수입', name: '필스너 우르켈 330ml',
    category: 'lager', cat: '라거',
    maker: 'Plzeňský Prazdroj', origin: '체코',
    abv: 4.4, vol: 330, boxUnit: 24, pkg: '병',
    stock: 320, wholesalePrice: 2600, style: 'gold',
    rating: 4.5, reviews: 312,
  },
  {
    id: 'BS-30091', code: 'BS-30091', sellerCode: 'SE-021',
    seller: '제주브루펍', name: '제주 위트 에일 355ml',
    category: 'wheat', cat: '밀맥주',
    maker: '제주맥주', origin: '대한민국',
    abv: 5.3, vol: 355, boxUnit: 24, pkg: '캔',
    stock: 560, wholesalePrice: 2500, style: 'pale',
    rating: 4.4, reviews: 420, tags: ['국산'],
  },
  {
    id: 'BS-30092', code: 'BS-30092', sellerCode: 'SE-021',
    seller: '제주브루펍', name: '제주 펠롱 에일 355ml',
    category: 'ale', cat: '에일',
    maker: '제주맥주', origin: '대한민국',
    abv: 5.2, vol: 355, boxUnit: 24, pkg: '캔',
    stock: 180, wholesalePrice: 2700, style: 'amber',
    rating: 4.3, reviews: 188,
  },
  {
    id: 'BS-40205', code: 'BS-40205', sellerCode: 'SE-007',
    seller: '아일랜드트레이드', name: '기네스 드래프트 440ml',
    category: 'stout', cat: '스타우트',
    maker: 'Guinness', origin: '아일랜드',
    abv: 4.2, vol: 440, boxUnit: 24, pkg: '케그',
    stock: 156, wholesalePrice: 3800, style: 'dark',
    rating: 4.9, reviews: 540, tags: ['베스트셀러'],
  },
  {
    id: 'BS-40208', code: 'BS-40208', sellerCode: 'SE-007',
    seller: '아일랜드트레이드', name: '맥파이 포터 500ml',
    category: 'stout', cat: '스타우트',
    maker: 'Magpie Brewing', origin: '대한민국',
    abv: 5.6, vol: 500, boxUnit: 20, pkg: '병',
    stock: 42, wholesalePrice: 3600, style: 'dark',
    rating: 4.6, reviews: 124, tags: ['품절임박'],
  },
  {
    id: 'BS-50311', code: 'BS-50311', sellerCode: 'SE-033',
    seller: '벨지안임포터', name: '스텔라 아르투아 330ml',
    category: 'lager', cat: '라거',
    maker: 'AB InBev', origin: '벨기에',
    abv: 5.0, vol: 330, boxUnit: 24, pkg: '병',
    stock: 780, wholesalePrice: 2400, style: 'gold',
    rating: 4.2, reviews: 890,
  },
  {
    id: 'BS-50317', code: 'BS-50317', sellerCode: 'SE-033',
    seller: '벨지안임포터', name: '호가든 화이트 330ml',
    category: 'wheat', cat: '밀맥주',
    maker: 'AB InBev', origin: '벨기에',
    abv: 4.9, vol: 330, boxUnit: 24, pkg: '병',
    stock: 612, wholesalePrice: 2550, style: 'pale',
    rating: 4.4, reviews: 702,
  },
  {
    id: 'BS-60402', code: 'BS-60402', sellerCode: 'SE-019',
    seller: '플래티넘크래프트', name: '플래티넘 블루 웨일 IPA 500ml',
    category: 'ipa', cat: 'IPA',
    maker: '플래티넘크래프트', origin: '대한민국',
    abv: 7.0, vol: 500, boxUnit: 20, pkg: '병',
    stock: 96, wholesalePrice: 3900, style: 'amber',
    rating: 4.7, reviews: 86, tags: ['한정'],
  },
  {
    id: 'BS-60403', code: 'BS-60403', sellerCode: 'SE-019',
    seller: '플래티넘크래프트', name: '플래티넘 레드 에일 500ml',
    category: 'ale', cat: '에일',
    maker: '플래티넘크래프트', origin: '대한민국',
    abv: 5.8, vol: 500, boxUnit: 20, pkg: '병',
    stock: 74, wholesalePrice: 3500, style: 'red',
    rating: 4.5, reviews: 62,
  },
  {
    id: 'BS-70101', code: 'BS-70101', sellerCode: 'SE-051',
    seller: '도쿄셀렉트', name: '유즈 준마이 니혼슈 720ml',
    category: 'import', cat: '니혼슈',
    maker: 'Tohoku Craft Sake', origin: '일본',
    abv: 13.0, vol: 720, boxUnit: 12, pkg: '병',
    stock: 128, wholesalePrice: 15800, style: 'green',
    rating: 4.8, reviews: 41, tags: ['신규입점'],
    desc: '일식당, 사케바, 프리미엄 주점 채널에 적합한 준마이 타입. 유자 껍질 향과 드라이한 피니시가 특징.',
  },
  {
    id: 'BS-70102', code: 'BS-70102', sellerCode: 'SE-052',
    seller: '브루랩컬렉티브', name: '시티홉 세션 IPA 355ml',
    category: 'craft', cat: '수제맥주',
    maker: '브루랩컬렉티브', origin: '대한민국',
    abv: 4.8, vol: 355, boxUnit: 24, pkg: '캔',
    stock: 214, wholesalePrice: 2950, style: 'amber',
    rating: 4.7, reviews: 58, tags: ['프로모션'],
    desc: '펍과 바틀샵 회전이 빠른 세션 IPA. 부담 없는 도수와 시트러스 홉 향으로 테이크아웃 판매에 유리합니다.',
  },
  {
    id: 'BS-70103', code: 'BS-70103', sellerCode: 'SE-053',
    seller: '클리어몰트', name: '제로 골든 라거 330ml',
    category: 'zero', cat: '무알콜',
    maker: '클리어몰트', origin: '대한민국',
    abv: 0.0, vol: 330, boxUnit: 24, pkg: '캔',
    stock: 336, wholesalePrice: 2100, style: 'pale',
    rating: 4.5, reviews: 33, tags: ['신상'],
    desc: '오피스 런치, 패밀리 다이닝, 편의형 채널에서 반응이 빠른 무알콜 라거. 깔끔한 청량감이 강점입니다.',
  },
]

export const SAMPLE_ORDERS: Order[] = [
  {
    id: 'ORD-2026-04-1842', date: '2026-04-16 14:22',
    buyer: '신촌마트 (소매점)', seller: '한강맥주',
    items: [
      { code: 'BS-10031', name: '한강 페일 에일 330ml', qty: 4, unit: '박스', price: 2800 * 1.15 * 24 },
      { code: 'BS-10032', name: '한강 IPA 500ml', qty: 2, unit: '박스', price: 3400 * 1.15 * 20 },
    ],
    total: 2800 * 1.15 * 24 * 4 + 3400 * 1.15 * 20 * 2,
    status: '배송완료', statusIdx: 3,
    addr: '서울특별시 서대문구 연세로 14, 1층 신촌마트',
    pg: 'NICE 에스크로 / 계좌이체',
  },
  {
    id: 'ORD-2026-04-1839', date: '2026-04-16 11:08',
    buyer: '홍대주류도매 (도매점)', seller: '바바리아수입',
    items: [
      { code: 'BS-20114', name: '바이스비어 헤페 500ml', qty: 8, unit: '박스', price: 4200 * 20 },
    ],
    total: 4200 * 20 * 8,
    status: '출고처리', statusIdx: 2,
    addr: '서울특별시 마포구 양화로 128',
    pg: 'NICE 에스크로',
  },
  {
    id: 'ORD-2026-04-1835', date: '2026-04-15 17:41',
    buyer: '판교보틀샵 (소매점)', seller: '플래티넘크래프트',
    items: [
      { code: 'BS-60402', name: '플래티넘 블루 웨일 IPA 500ml', qty: 3, unit: '박스', price: 3900 * 1.15 * 20 },
      { code: 'BS-60403', name: '플래티넘 레드 에일 500ml', qty: 2, unit: '박스', price: 3500 * 1.15 * 20 },
    ],
    total: 3900 * 1.15 * 20 * 3 + 3500 * 1.15 * 20 * 2,
    status: '수령완료', statusIdx: 4,
    addr: '경기도 성남시 분당구 판교역로 166',
    pg: 'NICE 에스크로',
  },
  {
    id: 'ORD-2026-04-1830', date: '2026-04-15 10:16',
    buyer: '강남주류유통 (도매점)', seller: '아일랜드트레이드',
    items: [
      { code: 'BS-40205', name: '기네스 드래프트 440ml', qty: 12, unit: '박스', price: 3800 * 24 },
    ],
    total: 3800 * 24 * 12,
    status: '판매사확인', statusIdx: 1,
    addr: '서울특별시 강남구 테헤란로 142',
    pg: 'NICE 에스크로',
  },
  {
    id: 'ORD-2026-04-1826', date: '2026-04-14 20:33',
    buyer: '부산맥주마켓 (소매점)', seller: '제주브루펍',
    items: [
      { code: 'BS-30091', name: '제주 위트 에일 355ml', qty: 6, unit: '박스', price: 2500 * 1.15 * 24 },
    ],
    total: 2500 * 1.15 * 24 * 6,
    status: '결제완료', statusIdx: 0,
    addr: '부산광역시 해운대구 마린시티로 33',
    pg: 'NICE 에스크로',
  },
]

export const ORDER_STATUSES = ['결제완료', '판매사확인', '출고처리', '배송완료', '수령완료']

export function formatWon(n: number): string {
  return '₩' + Math.round(n).toLocaleString('ko-KR')
}

export function priceFor(p: BeerProduct, role: Role | string): number {
  return role === 'buyer_retail' ? p.wholesalePrice * 1.15 : p.wholesalePrice
}
