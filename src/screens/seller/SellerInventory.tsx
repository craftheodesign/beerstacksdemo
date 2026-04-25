import { useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { IconBox, IconTag, IconAlertTriangle, IconPlus } from '../../icons'
import { Button } from '../../components/ui/Button'
import { showToast } from '../../components/ui/Toast'

const ITEMS = [
  { code: 'SKU001', name: '한강 페일 에일 330ml', current: 412, reserved: 24, memo: null as string | null },
  { code: 'SKU002', name: '한강 IPA 500ml', current: 8, reserved: 2, memo: '수기 조정 필요' },
  { code: 'SKU003', name: '한강 둔치 스타우트 500ml', current: 36, reserved: 8, memo: null },
]

export function SellerInventory() {
  const [adjustOpen, setAdjustOpen] = useState<string | null>(null)
  const total = ITEMS.reduce((s, i) => s + i.current, 0)
  const totalReserved = ITEMS.reduce((s, i) => s + i.reserved, 0)
  const needsAdjust = ITEMS.filter(i => i.memo).length

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">재고 현황</div>
          <div className="page-sub">현재 재고와 예약 재고를 확인하고 수기 조정하세요.</div>
        </div>
        <Button variant="primary" onClick={() => showToast('새 재고 입고 등록을 준비했습니다.', 'info')}><IconPlus size={16} /> 재고 추가</Button>
      </div>

      <div className="stat-row" style={{ marginBottom: 20 }}>
        <div className="stat">
          <span className="stat-label"><IconBox size={14} /> 현재 재고</span>
          <span className="stat-value">{total} <span style={{ fontSize: 14, fontWeight: 500 }}>BOX</span></span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconTag size={14} /> 예약 재고</span>
          <span className="stat-value">{totalReserved} <span style={{ fontSize: 14, fontWeight: 500 }}>BOX</span></span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconAlertTriangle size={14} /> 수기 조정 필요</span>
          <span className="stat-value" style={{ color: needsAdjust > 0 ? 'var(--carrot-700)' : 'var(--fg)' }}>{needsAdjust}건</span>
        </div>
      </div>

      <div className="card">
        {ITEMS.map((it, idx) => (
          <div
            key={it.code}
            style={{
              padding: '18px 20px',
              borderBottom: idx < ITEMS.length - 1 ? '1px solid var(--stroke-subtle)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{it.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)' }}>{it.code}</span>
                  {it.memo && <Badge variant="warning" dot>{it.memo}</Badge>}
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                  {[['현재 재고', it.current, it.current < 20], ['예약', it.reserved, false], ['가용', it.current - it.reserved, false]].map(([label, val, low]) => (
                    <div key={String(label)}>
                      <div style={{ fontSize: 11, color: 'var(--fg-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: 4 }}>{label}</div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                          color: low ? 'var(--red-700)' : label === '가용' ? 'var(--green-700)' : label === '예약' ? 'var(--fg-muted)' : 'var(--fg)',
                        }}
                      >
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 10, height: 4, background: 'var(--gray-200)', borderRadius: 2, overflow: 'hidden', maxWidth: 320 }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.min(100, (it.reserved / Math.max(it.current, 1)) * 100)}%`,
                      background: 'var(--carrot-400)',
                      borderRadius: 2,
                    }}
                  />
                </div>
                <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginTop: 4 }}>예약 비율 {Math.round((it.reserved / Math.max(it.current, 1)) * 100)}%</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAdjustOpen(adjustOpen === it.code ? null : it.code)}
              >
                수기 조정
              </Button>
            </div>
            {adjustOpen === it.code && (
              <div style={{ marginTop: 14, padding: '14px 16px', background: 'var(--gray-50)', borderRadius: 'var(--r)', display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>조정 수량 (+ 입고 / - 출고)</div>
                  <input
                    type="number"
                    defaultValue={0}
                    style={{
                      width: '100%',
                      height: 40,
                      padding: '0 12px',
                      border: '1px solid var(--stroke-neutral)',
                      borderRadius: 'var(--r)',
                      fontSize: 14,
                    }}
                  />
                </div>
                <div style={{ flex: 2 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>사유</div>
                  <input
                    type="text"
                    placeholder="재고 실사 후 수정"
                    style={{
                      width: '100%',
                      height: 40,
                      padding: '0 12px',
                      border: '1px solid var(--stroke-neutral)',
                      borderRadius: 'var(--r)',
                      fontSize: 14,
                    }}
                  />
                </div>
                <Button variant="primary" onClick={() => { setAdjustOpen(null); showToast(`${it.name} 재고 조정을 적용했습니다.`) }}>적용</Button>
                <Button variant="ghost" onClick={() => setAdjustOpen(null)}>취소</Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
