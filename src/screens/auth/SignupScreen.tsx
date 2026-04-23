import { useState } from 'react'
import { IconArrowLeft, IconCheck } from '../../icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { SegmentedControl } from '../../components/ui/SegmentedControl'

interface Props {
  onSubmit: () => void
  onBack: () => void
}

type BizType = 'wholesale' | 'retail'

export function SignupScreen({ onSubmit, onBack }: Props) {
  const [bizType, setBizType] = useState<BizType>('retail')
  const [step, setStep] = useState<1 | 2>(1)
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  if (step === 2) {
    return (
      <div className="surface-page-fill min-h-screen flex flex-col items-center justify-center px-4 py-6">
        <div className="mb-8 text-center">
          <div className="type-auth-brand">beerstacks</div>
        </div>
        <Card padding="lg" className="w-full max-w-[420px] rounded-lg px-7 py-8 text-center">
          <div className="surface-brand-fill mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full text-text-accent">
            <IconCheck size={28} strokeWidth={2.5} />
          </div>
          <div className="type-auth-section-title mb-2.5">가입 신청 완료</div>
          <div className="type-auth-subtitle mb-6">
            심사중 상태로 이동합니다.<br />
            주문 기능은 승인 이후 열리며 결과는<br />이메일과 알림톡으로 안내됩니다.
          </div>
          <Button variant="primary" size="lg" full onClick={onSubmit}>
            로그인으로
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="surface-page-fill min-h-screen flex flex-col items-center justify-center px-4 py-6">
      <div className="mb-8 text-center">
        <div className="type-auth-brand">beerstacks</div>
      </div>
      <Card padding="lg" className="w-full max-w-[420px] rounded-lg px-7 py-8">
        <div className="flex items-center gap-2.5 mb-6">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onBack}>
            <IconArrowLeft size={18} />
          </Button>
          <div className="type-auth-section-title">회원가입 신청</div>
        </div>

        {/* File upload */}
        <div className="mb-5">
          <div className="text-label-md font-semibold text-text-strong mb-2">사업자 등록증 사본 업로드</div>
          <div
            className={`border-2 border-dashed rounded-md p-7 text-center cursor-pointer transition-colors ${dragging ? 'border-stroke-brand surface-brand-fill' : 'border-stroke-default surface-page-fill'}`}
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); setFile(e.dataTransfer.files[0]) }}
            onClick={() => document.getElementById('biz-file')?.click()}
          >
            <input id="biz-file" type="file" accept=".pdf,.jpg,.png" className="hidden" onChange={e => setFile(e.target.files?.[0] ?? null)} />
            {file ? (
              <div className="text-text-positive font-semibold text-body-md flex items-center justify-center gap-2">
                <IconCheck size={18} />{file.name}
              </div>
            ) : (
              <>
                <div className="text-body-md text-text-muted font-medium mb-1.5">파일을 선택하거나 여기에 끌어오세요</div>
                <div className="type-caption-subtle mb-3">PDF, JPG, PNG · 파일 1개</div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={e => { e.stopPropagation(); document.getElementById('biz-file')?.click() }}
                >
                  파일 선택
                </Button>
              </>
            )}
          </div>
          <div className="type-caption-subtle mt-1.5">심사 시 사업자등록번호와 상호명이 선명하게 보여야 합니다.</div>
        </div>

        {[
          { label: '사업자번호', placeholder: '0000000000' },
          { label: '상호명', placeholder: '성수마트' },
          { label: '담당자명', placeholder: '홍길동' },
          { label: '이메일', placeholder: 'owner@store.kr', type: 'email' },
          { label: '비밀번호', placeholder: '••••••••', type: 'password' },
        ].map(f => (
          <Input
            key={f.label}
            containerClassName="mb-4"
            type={f.type || 'text'}
            label={f.label}
            placeholder={f.placeholder}
          />
        ))}

        <div className="mb-5">
          <div className="text-label-md font-semibold text-text-strong mb-2">계정 유형</div>
          <SegmentedControl
            value={bizType}
            onChange={setBizType}
            options={[
              { value: 'wholesale', label: '도매' },
              { value: 'retail', label: '소매' },
            ]}
          />
        </div>

        <Card tone="default" padding="sm" className="surface-page-fill mb-5">
          <div className="type-footnote text-text-muted leading-relaxed">
            가입 후 심사중 상태로 이동하며 주문 기능은 승인 이후 열립니다.
          </div>
        </Card>

        <Button variant="primary" size="lg" full onClick={() => setStep(2)}>
          가입 신청
        </Button>
      </Card>
    </div>
  )
}
