import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'

type LoginRole = 'buyer' | 'seller' | 'admin'

interface Props {
  onLogin: (role: LoginRole) => void
  onSignup: () => void
  defaultRole?: LoginRole
}

export function LoginScreen({ onLogin, onSignup, defaultRole = 'buyer' }: Props) {
  const [email, setEmail] = useState('owner@store.kr')
  const [pw, setPw] = useState('••••••••')

  return (
    <div className="surface-page-fill min-h-screen flex flex-col items-center justify-center px-4 py-6">
      <div className="mb-8 text-center">
        <div className="type-auth-brand">beerstacks</div>
      </div>
      <Card padding="lg" className="w-full max-w-[420px] rounded-lg px-7 py-8">
        <Input
          containerClassName="mb-4"
          type="email"
          label="이메일"
          placeholder="owner@store.kr"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <Input
          containerClassName="mb-2"
          type="password"
          label="비밀번호"
          placeholder="비밀번호"
          value={pw}
          onChange={e => setPw(e.target.value)}
        />
        <Button variant="primary" size="lg" full className="mt-2" onClick={() => onLogin(defaultRole)}>
          로그인
        </Button>
        <div className="type-footnote mt-5 text-center">
          계정이 없으신가요?{' '}
          <Button
            variant="link"
            size="inline"
            onClick={onSignup}
          >
            회원가입 신청
          </Button>
        </div>
        <Card tone="brand" padding="sm" className="mt-5 border-transparent">
          <div className="text-body-sm font-bold text-text-brand-strong mb-1">심사중</div>
          <div className="type-footnote text-text-brand-strong leading-relaxed">
            관리자 승인 전에는 상품 조회와 주문 기능이 잠겨 있으며 결과는 이메일/알림톡으로 안내됩니다.
          </div>
        </Card>
      </Card>
    </div>
  )
}
