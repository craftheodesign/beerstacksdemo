import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { IconChevronRight } from '../../icons'

interface Props {
  onSelect: (role: 'buyer' | 'seller' | 'login') => void
}

export function OnboardingScreen({ onSelect }: Props) {
  const roles = [
    { id: 'buyer' as const, label: '구매사', desc: '상품 조회, 주문, 결제, 수령 확인', sub: ['도매점', '소매점'] },
    { id: 'seller' as const, label: '판매사', desc: '주문 확인, 재고 조회, 정산 확인', sub: [] },
  ]

  return (
    <div className="surface-page-fill min-h-screen flex flex-col items-center justify-center px-4 py-6">
      <div className="mb-8 text-center">
        <div className="type-auth-brand">beerstacks</div>
      </div>
      <Card padding="lg" className="w-full max-w-[420px] rounded-lg px-7 py-8">
        <div className="mb-6">
          <div className="type-auth-title">어떤 역할로 시작하시나요?</div>
          <div className="type-auth-subtitle mt-1.5">
            구매사는 모바일 우선, 판매사/관리자는 데스크톱 우선 흐름으로 이동합니다.
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {roles.map(r => (
            <button
              type="button"
              key={r.id}
              className="flex items-center gap-4 rounded-md border border-stroke-default bg-surface-panel px-5 py-[18px] text-left transition-colors cursor-pointer hover:border-stroke-brand hover:bg-surface-brand"
              onClick={() => onSelect(r.id)}
            >
              <div className="flex-1 min-w-0">
                <div className="type-auth-role-title">
                  {r.label}
                  {r.sub.length > 0 && (
                    <span className="type-auth-role-sub ml-2">{r.sub.join(' / ')}</span>
                  )}
                </div>
                <div className="type-secondary-copy mt-[3px]">{r.desc}</div>
              </div>
              <IconChevronRight size={18} className="text-text-subtle flex-shrink-0" />
            </button>
          ))}
        </div>
        <div className="type-footnote mt-6 text-center">
          이미 계정이 있으신가요?{' '}
          <Button
            variant="link"
            size="inline"
            onClick={() => onSelect('login')}
          >
            로그인
          </Button>
        </div>
      </Card>
    </div>
  )
}
