import { useState } from 'react'
import { IconArrowLeft, IconAlertTriangle } from '../../icons'
import { type AdminUser } from './AdminUserMgmt'
import { Button } from '../../components/ui/Button'
import { SegmentedControl } from '../../components/ui/SegmentedControl'
import { showToast } from '../../components/ui/Toast'

type AccountType = 'buyer_retail' | 'buyer_wholesale' | 'seller' | 'admin'
type AccountStatus = '활성' | '비활성' | '정지'

const typeLabel: Record<string, string> = {
  buyer_retail: '소매', buyer_wholesale: '도매', seller: '판매사', admin: '관리자',
}

interface Props {
  user: AdminUser | null
  onBack: () => void
}

export function AdminAccountEditor({ user, onBack }: Props) {
  const [type, setType] = useState<AccountType>((user?.type as AccountType) || 'buyer_retail')
  const [status, setStatus] = useState<AccountStatus>((user?.status as AccountStatus) || '활성')

  return (
    <div className="max-w-[560px]">
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        <Button variant="ghost" size="sm" onClick={onBack}>
          <IconArrowLeft size={14} /> 회원 관리
        </Button>
      </div>
      <div className="page-head">
        <div>
          <div className="page-title">계정 / 권한 수정</div>
          <div className="page-sub">{user?.name || '신촌마트'} · 가입일 {user?.since}</div>
        </div>
      </div>

      <div className="card card-pad">
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>계정</div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>{user?.name || '신촌마트'}</div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>계정 유형</div>
          <SegmentedControl
            value={type}
            onChange={setType}
            options={(['buyer_retail', 'buyer_wholesale', 'seller', 'admin'] as AccountType[]).map(t => ({
              value: t,
              label: typeLabel[t],
            }))}
          />
          {user?.type !== type && (
            <div style={{ fontSize: 12, color: 'var(--carrot-700)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
              <IconAlertTriangle size={12} /> {typeLabel[user?.type || '']} → {typeLabel[type]} 로 변경됩니다.
            </div>
          )}
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>상태</div>
          <SegmentedControl
            value={status}
            onChange={setStatus}
            options={(['활성', '비활성', '정지'] as AccountStatus[]).map(item => ({
              value: item,
              label: item,
            }))}
          />
        </div>

        <div className="divider" />

        <div style={{ display: 'flex', gap: 10 }}>
          <Button size="sm" variant="critical" onClick={() => { setStatus('비활성'); showToast('계정을 비활성 상태로 표시했습니다.', 'info') }}>비활성화</Button>
          <span className="spacer" />
          <Button variant="outline" onClick={onBack}>취소</Button>
          <Button variant="primary" onClick={() => showToast(`${user?.name || '신촌마트'} 계정 변경 사항을 저장했습니다.`)}>변경 저장</Button>
        </div>
      </div>
    </div>
  )
}
