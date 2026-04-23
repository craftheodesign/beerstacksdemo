import { useEffect, useState } from 'react'
import { BEER_PRODUCTS, type BeerProduct } from '../../data'
import { IconChevronRight } from '../../icons'
import { cn } from '../ui/cn'

interface Props {
  onOpenProduct: (product: BeerProduct) => void
}

interface BannerSlide {
  id: string
  productId: string
  title: string
  description: string
  image: string
  imageAlt: string
  surface: string
}

const AUTO_ADVANCE_MS = 5200

const PROMO_BANNERS: BannerSlide[] = [
  {
    id: 'craft',
    productId: 'BS-70102',
    title: '매대의 첫 인상,\n수제맥주의 회전으로.',
    description: '펍과 바틀샵의 체류 시간과 재구매를 높이는 수제맥주 셀렉션을 제안합니다.',
    image: '/images/banners/craft-seasonal-v2.png',
    imageAlt: '탭룸 바 카운터 위에 수제맥주 캔과 병, 맥주잔, 홉이 배치된 프로모션 이미지',
    surface:
      'radial-gradient(circle at 20% 18%, rgba(255,249,240,0.98) 0%, rgba(255,244,234,0.92) 35%, rgba(244,220,196,0.72) 60%, rgba(198,136,76,0.3) 100%), linear-gradient(135deg, #fff7ef 0%, #fff7f0 52%, #f7dfc6 100%)',
  },
  {
    id: 'nihonshu',
    productId: 'BS-70101',
    title: '일본의 깊은 맛,\n비즈니스의 새로운 가치.',
    description: '프리미엄 니혼슈, 도소매 전문으로 공급합니다.',
    image: '/images/banners/nihonshu-premium-v2.png',
    imageAlt: '차갑게 칠링된 니혼슈 병과 잔이 얼음 위에 진열된 프리미엄 프로모션 이미지',
    surface:
      'radial-gradient(circle at 20% 18%, rgba(255,255,255,0.98) 0%, rgba(248,250,253,0.92) 34%, rgba(231,238,246,0.74) 62%, rgba(199,211,226,0.38) 100%), linear-gradient(135deg, #f4f8fc 0%, #fbfcfe 52%, #e7eef6 100%)',
  },
  {
    id: 'nonal',
    productId: 'BS-70103',
    title: '가볍게 선택하고,\n확실히 다시 찾게.',
    description: '무알콜 맥주로 런치와 패밀리 채널의 새로운 매출 기회를 넓혀보세요.',
    image: '/images/banners/nonal-refresh-v2.png',
    imageAlt: '차갑게 진열된 무알콜 캔과 병, 맥주잔, 라임과 민트가 함께 있는 프로모션 이미지',
    surface:
      'radial-gradient(circle at 19% 18%, rgba(255,255,255,0.98) 0%, rgba(244,251,255,0.92) 34%, rgba(224,242,252,0.76) 60%, rgba(157,216,238,0.32) 100%), linear-gradient(135deg, #f5fbff 0%, #ffffff 54%, #dff2fc 100%)',
  },
]

export function PromoBannerCarousel({ onOpenProduct }: Props) {
  const slides = PROMO_BANNERS.flatMap(slide => {
    const product = BEER_PRODUCTS.find(item => item.id === slide.productId)
    return product ? [{ ...slide, product }] : []
  })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (slides.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const intervalId = window.setInterval(() => {
      setActive(current => (current + 1) % slides.length)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(intervalId)
  }, [paused, slides.length])

  if (!slides.length) return null

  const current = slides[active]
  const goTo = (index: number) => {
    setActive((index + slides.length) % slides.length)
  }
  const goPrev = () => goTo(active - 1)
  const goNext = () => goTo(active + 1)

  return (
    <section
      aria-label="프로모션 배너"
      aria-roledescription="carousel"
      className="mb-5 lg:mb-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="relative h-[220px] overflow-hidden sm:h-[236px] lg:h-[252px]"
        style={{ background: current.surface }}
      >
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={cn(
                'absolute inset-0 h-full w-full object-cover object-right-center transition-opacity duration-500',
                index === active ? 'opacity-100' : 'pointer-events-none opacity-0',
              )}
            />
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(92deg,rgba(249,251,255,0.96)_0%,rgba(249,251,255,0.92)_24%,rgba(249,251,255,0.72)_43%,rgba(249,251,255,0.24)_66%,rgba(249,251,255,0)_100%)] max-md:bg-[linear-gradient(110deg,rgba(249,251,255,0.95)_0%,rgba(249,251,255,0.88)_34%,rgba(249,251,255,0.42)_62%,rgba(249,251,255,0)_100%)]" />
        </div>

        <div
          className="relative flex h-full cursor-pointer items-center px-7 py-7 sm:px-10 sm:py-8 lg:px-14 lg:py-9"
          onClick={() => onOpenProduct(current.product)}
          role="button"
          tabIndex={0}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onOpenProduct(current.product)
            }
          }}
        >
          <div className="max-w-[230px] sm:max-w-[330px] lg:max-w-[460px]">
            <h2 className="whitespace-pre-line text-[24px] font-semibold leading-[1.14] tracking-[-0.05em] text-[#17233f] sm:text-[31px] lg:text-[40px] lg:leading-[1.12]">
              {current.title}
            </h2>
            <span className="mt-4 block h-px w-14 bg-[#b89449] sm:mt-5 sm:w-16" />
            <p className="mt-3 max-w-[28ch] text-[12px] leading-[1.6] text-[#31425f] sm:mt-4 sm:max-w-[30ch] sm:text-[14px] lg:mt-5 lg:max-w-[32ch] lg:text-[15px]">
              {current.description}
            </p>
          </div>

          {slides.length > 1 && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2 sm:bottom-5 sm:right-5 lg:bottom-6 lg:right-6">
              <button
                type="button"
                aria-label="이전 배너 보기"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/18 text-white shadow-[0_12px_32px_rgba(23,35,63,0.18)] backdrop-blur-[6px] transition hover:bg-black/28 sm:h-10 sm:w-10"
                onClick={event => {
                  event.stopPropagation()
                  goPrev()
                }}
              >
                <IconChevronRight size={18} className="rotate-180" />
              </button>
              <button
                type="button"
                aria-label="다음 배너 보기"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/18 text-white shadow-[0_12px_32px_rgba(23,35,63,0.18)] backdrop-blur-[6px] transition hover:bg-black/28 sm:h-10 sm:w-10"
                onClick={event => {
                  event.stopPropagation()
                  goNext()
                }}
              >
                <IconChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
