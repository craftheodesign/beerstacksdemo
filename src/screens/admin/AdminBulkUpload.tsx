import { useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { IconCheck, IconWand } from '../../icons'
import { Button } from '../../components/ui/Button'
import { ProgressStepper } from '../../components/ui/ProgressStepper'
import { Select } from '../../components/ui/Select'

const STEPS = ['파일 업로드', '미리보기/검증', '오류 수정', '등록 완료']
const ERRORS = [
  { type: '오류' as const, code: 'DUPLICATE_CODE', msg: 'SKU002가 2회 등장. 상품 코드 수정 필요.', row: 12 },
  { type: '오류' as const, code: 'MISSING_FIELD', msg: '도매가 비어 있음. 인라인 수정 후 재검증.', row: 23 },
  { type: '경고' as const, code: 'PRICE_OUTLIER', msg: '평균 대비 25% 이상 높음. 검토 후 진행 가능.', row: 7 },
]

export function AdminBulkUpload() {
  const [step, setStep] = useState(1)
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">상품 벌크 업로드</div>
          <div className="page-sub">CSV/XLSX 파일로 상품을 일괄 등록합니다.</div>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <ProgressStepper steps={STEPS} activeIndex={step - 1} />
      </div>

      {step === 1 && (
        <div className="card card-pad" style={{ maxWidth: 640 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              <Select
                label="판매사 선택"
                defaultValue="한강맥주"
                options={[
                  { value: '한강맥주', label: '한강맥주' },
                  { value: '제주브루펍', label: '제주브루펍' },
                  { value: '아일랜드트레이드', label: '아일랜드트레이드' },
                ]}
              />
            </div>
            <div style={{ paddingTop: 22 }}>
              <Button variant="outline">
              <IconWand size={16} /> 템플릿 다운로드
              </Button>
            </div>
          </div>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); setFile(e.dataTransfer.files[0]) }}
            onClick={() => document.getElementById('bulk-file')?.click()}
            style={{
              border: `2px dashed ${dragging ? 'var(--carrot-600)' : 'var(--stroke-neutral)'}`,
              borderRadius: 'var(--r-md)',
              padding: '48px 24px',
              textAlign: 'center',
              background: dragging ? 'var(--carrot-100)' : 'var(--gray-50)',
              transition: 'border-color .15s, background .15s',
              cursor: 'pointer',
            }}
          >
            <input id="bulk-file" type="file" accept=".csv,.xlsx,.xls" className="hidden" onChange={e => setFile(e.target.files?.[0] ?? null)} />
            {file ? (
              <div style={{ color: 'var(--green-700)', fontWeight: 600, fontSize: 15 }}>
                <IconCheck size={22} />{file.name}
              </div>
            ) : (
              <>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-muted)', marginBottom: 6 }}>CSV / XLSX 드래그 앤 드롭</div>
                <div style={{ fontSize: 13, color: 'var(--fg-subtle)', marginBottom: 16 }}>또는 파일 선택</div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={e => { e.stopPropagation(); document.getElementById('bulk-file')?.click() }}
                >
                  파일 선택
                </Button>
              </>
            )}
          </div>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="primary" disabled={!file} onClick={() => setStep(2)}>
              업로드 실행
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card card-pad" style={{ maxWidth: 720 }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
            <div className="stat" style={{ flex: 1, background: 'var(--gray-50)' }}>
              <span className="stat-label">정상</span>
              <span className="stat-value" style={{ color: 'var(--green-700)' }}>42건</span>
            </div>
            <div className="stat" style={{ flex: 1, background: 'var(--gray-50)' }}>
              <span className="stat-label">경고</span>
              <span className="stat-value" style={{ color: 'var(--yellow-700)' }}>3건</span>
            </div>
            <div className="stat" style={{ flex: 1, background: 'var(--gray-50)' }}>
              <span className="stat-label">오류</span>
              <span className="stat-value" style={{ color: 'var(--red-700)' }}>2건</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
            {ERRORS.map((e, i) => (
              <div
                key={i}
                style={{
                  padding: '14px 16px',
                  background: e.type === '오류' ? '#feecec' : '#fbf2de',
                  borderRadius: 'var(--r)',
                  borderLeft: `3px solid ${e.type === '오류' ? 'var(--red-700)' : 'var(--yellow-700)'}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Badge variant={e.type === '오류' ? 'critical' : 'warning'}>{e.type}</Badge>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-subtle)' }}>{e.code} · {e.row}행</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{e.msg}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <Button variant="outline" onClick={() => setStep(1)}>파일 재업로드</Button>
            <Button variant="primary" onClick={() => setStep(3)}>오류 수정으로</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card card-pad" style={{ maxWidth: 720 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>오류 행 인라인 수정</div>
          <div className="data-table" style={{ marginBottom: 20 }}>
            <table>
              <thead>
                <tr>
                  {['행', '상품 코드', '상품명', '도매가', '오류'].map(h => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="cell-muted">12</td>
                  <td><input defaultValue="SKU002" style={{ width: 100, padding: '4px 8px', border: '1px solid var(--red-700)', borderRadius: 6, fontSize: 12 }} /></td>
                  <td style={{ fontSize: 13 }}>병맥주 B</td>
                  <td>36,000</td>
                  <td><Badge variant="critical">중복 코드</Badge></td>
                </tr>
                <tr>
                  <td className="cell-muted">23</td>
                  <td style={{ fontSize: 13 }}>SKU009</td>
                  <td style={{ fontSize: 13 }}>크래프트 라거 A</td>
                  <td><input placeholder="도매가 입력" style={{ width: 100, padding: '4px 8px', border: '1px solid var(--red-700)', borderRadius: 6, fontSize: 12 }} /></td>
                  <td><Badge variant="critical">필수값 누락</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <Button variant="outline" onClick={() => setStep(2)}>재검증</Button>
            <Button variant="primary" onClick={() => setStep(4)}>등록 완료</Button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={{ textAlign: 'center', padding: '48px 20px' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--carrot-100)', display: 'grid', placeItems: 'center', margin: '0 auto 20px', color: 'var(--carrot-600)' }}>
            <IconCheck size={34} strokeWidth={2.5} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>45건 등록 완료</div>
          <div style={{ fontSize: 14, color: 'var(--fg-subtle)', marginBottom: 28 }}>경고 3건은 검토 후 진행했습니다.</div>
          <Button variant="primary" size="lg" onClick={() => setStep(1)}>
            새 업로드
          </Button>
        </div>
      )}
    </div>
  )
}
