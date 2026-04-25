import { Badge } from '../../components/ui/Badge'
import { IconRepeat } from '../../icons'
import { Button } from '../../components/ui/Button'
import { showToast } from '../../components/ui/Toast'

const FAILURES = [
  { type: '판매사 API', name: '한강맥주', msg: '재고 조회 실패', retries: 2, time: '14:32', status: 'fail' as const },
  { type: '물류 API', name: 'CJ대한통운', msg: '송장 생성 오류 (500)', retries: 1, time: '13:55', status: 'fail' as const },
  { type: '알림 실패', name: 'BS20260401', msg: '주문 완료 알림톡 미전송', retries: 0, time: '13:41', status: 'warn' as const },
  { type: '판매사 API', name: '제주브루펍', msg: '인증 토큰 만료', retries: 0, time: '11:20', status: 'resolved' as const },
]

const statusMap = { fail: 'critical', warn: 'warning', resolved: 'positive' } as const
const statusLabel = { fail: '실패', warn: '경고', resolved: '해결됨' }

export function AdminIntegrationMonitor() {
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">연동 실패 모니터링</div>
          <div className="page-sub">API 및 알림 연동 실패 이력을 모니터링합니다.</div>
        </div>
        <Button variant="outline" onClick={() => showToast('실패 항목 전체 재시도를 요청했습니다.')}><IconRepeat size={16} /> 전체 재시도</Button>
      </div>

      <div className="stat-row" style={{ marginBottom: 20 }}>
        {[
          { label: '총 실패', v: FAILURES.filter(f => f.status === 'fail').length, color: 'var(--red-700)' },
          { label: '경고', v: FAILURES.filter(f => f.status === 'warn').length, color: 'var(--yellow-700)' },
          { label: '해결됨', v: FAILURES.filter(f => f.status === 'resolved').length, color: 'var(--green-700)' },
        ].map(s => (
          <div key={s.label} className="stat">
            <span className="stat-label">{s.label}</span>
            <span className="stat-value" style={{ color: s.color }}>{s.v}건</span>
          </div>
        ))}
      </div>

      <div className="card">
        {FAILURES.map((f, i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '120px 1fr auto',
              gap: 16,
              alignItems: 'center',
              padding: '16px 20px',
              borderBottom: i < FAILURES.length - 1 ? '1px solid var(--stroke-subtle)' : 'none',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{f.type}</div>
              <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>오늘 {f.time}</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{f.name}</span>
                <Badge variant={statusMap[f.status]} dot>{statusLabel[f.status]}</Badge>
                {f.retries > 0 && <Badge variant="neutral">재시도 {f.retries}회</Badge>}
              </div>
              <div style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{f.msg}</div>
            </div>
            <div className="row" style={{ gap: 6 }}>
              {f.status !== 'resolved' && (
                <Button size="xs" variant="outline" onClick={() => showToast(`${f.name} 재시도를 요청했습니다.`)}>
                  <IconRepeat size={13} /> 재시도
                </Button>
              )}
              <Button size="xs" variant="ghost" onClick={() => showToast(`${f.type} · ${f.msg}`, 'info')}>상세</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
