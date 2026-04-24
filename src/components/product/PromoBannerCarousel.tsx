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
    id: 'premium-sake',
    productId: 'ZN-264',
    title: '프리미엄 니혼슈,\n상차림의 격을 높이다.',
    description: '월계관 호린, 오쵸코 다이긴죠, 핫카이산 콩고신까지 업장용 고급 사케를 한 번에 제안합니다.',
    image: '/images/banners/zennihon-premium-v3.png',
    imageAlt: '프리미엄 니혼슈 병과 오쵸코 사케, 핫카이산 콩고신이 차갑고 고급스러운 배경에 진열된 배너 이미지',
    surface:
      'radial-gradient(circle at 20% 18%, rgba(255,255,255,0.98) 0%, rgba(246,251,255,0.92) 35%, rgba(222,234,242,0.72) 64%, rgba(181,202,216,0.34) 100%), linear-gradient(135deg, #f5faff 0%, #ffffff 52%, #dfeaf2 100%)',
  },
  {
    id: 'daily-sake',
    productId: 'ZN-115',
    title: '회전 빠른 데일리 사케,\n냉장고를 가볍게 채우다.',
    description: '나마죠죠, 더 컵, 스모팩처럼 테이블 회전과 소량 주문에 맞는 실속형 라인업입니다.',
    image: '/images/banners/zennihon-daily-v3.png',
    imageAlt: '나마죠죠 병, 월계관 더 컵, 스모팩, 유즈슈가 이자카야 카운터 배경에 진열된 배너 이미지',
    surface:
      'radial-gradient(circle at 20% 18%, rgba(255,252,246,0.98) 0%, rgba(255,247,236,0.92) 34%, rgba(238,219,194,0.7) 62%, rgba(201,151,92,0.28) 100%), linear-gradient(135deg, #fff9f1 0%, #fffdf8 52%, #f0dfc9 100%)',
  },
  {
    id: 'wine-cellar',
    productId: 'ZN-4731',
    title: '와인까지 한 번에,\n업장 셀렉션 완성.',
    description: '스파클링과 레드 와인까지 묶어 바틀샵, 다이닝, 호텔 발주 구성을 빠르게 넓힙니다.',
    image: '/images/banners/zennihon-wine-v3.png',
    imageAlt: '스파클링 와인과 레드 와인 병들이 레스토랑 셀러 분위기의 배경에 진열된 배너 이미지',
    surface:
      'radial-gradient(circle at 19% 18%, rgba(255,251,244,0.96) 0%, rgba(248,239,225,0.9) 34%, rgba(200,172,132,0.52) 62%, rgba(81,55,42,0.32) 100%), linear-gradient(135deg, #fff8ed 0%, #fbf5ec 54%, #d7b98d 100%)',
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
