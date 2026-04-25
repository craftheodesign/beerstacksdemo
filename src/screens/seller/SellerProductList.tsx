import { useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { IconPackage, IconSearch } from '../../icons'
import { formatWon } from '../../data'
import { Button } from '../../components/ui/Button'
import { showToast } from '../../components/ui/Toast'

const SELLER_PRODUCTS = [
  { code: 'SKU001', name: '한강 페일 에일 330ml', connected: '연결됨', unit: '박스', spec: '24병/박스', price: 40000, stock: 412 },
  { code: 'SKU002', name: '한강 IPA 500ml', connected: '부분 연결', unit: '박스', spec: '20병/박스', price: 36000, stock: 8 },
  { code: 'SKU003', name: '한강 둔치 스타우트 20L', connected: '연결됨', unit: '케그', spec: '20L 케그', price: 138000, stock: 36 },
  { code: 'SKU004', name: '한강 위트 에일 500ml', connected: '미연결', unit: '박스', spec: '20병/박스', price: 35000, stock: 0 },
]

type ConnectedStatus = '연결됨' | '부분 연결' | '미연결'
const statMap: Record<ConnectedStatus, 'positive' | 'warning' | 'critical'> = {
  '연결됨': 'positive', '부분 연결': 'warning', '미연결': 'critical',
}

export function SellerProductList() {
  const [filter, setFilter] = useState('전체')
  const [search, setSearch] = useState('')

  const list = SELLER_PRODUCTS.filter(p => {
    if (filter === '연결됨만' && p.connected !== '연결됨') return false
    if (search && !p.name.includes(search) && !p.code.includes(search)) return false
    return true
  })

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">내 상품 목록</div>
          <div className="page-sub">플랫폼에 등록된 상품과 API 연결 상태</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <Button variant="outline" onClick={() => showToast('상품 추가 양식을 준비했습니다.', 'info')}><IconPackage size={16} /> 상품 추가</Button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
        <div className="search" style={{ flex: 1, maxWidth: 360, position: 'relative' }}>
          <span className="search-icon"><IconSearch size={16} /></span>
          <input
            placeholder="상품명 / 코드"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%',
              height: 40,
              paddingLeft: 40,
              paddingRight: 14,
              background: 'var(--gray-100)',
              border: '1px solid transparent',
              borderRadius: 'var(--r)',
              fontSize: 14,
              outline: 'none',
            }}
          />
        </div>
        <div className="chip-row">
          {['전체', '연결됨만'].map(f => (
            <button key={f} className={`chip ${filter === f ? 'selected' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              {['상품 코드', '상품명', '판매 단위', '연결 상태', '기본 도매가', '재고', ''].map((h, i) => (
                <th key={i} style={i === 4 || i === 5 ? { textAlign: 'right' } : undefined}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map(p => (
              <tr key={p.code} className="row-click">
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{p.code}</td>
                <td className="cell-strong">{p.name}</td>
                <td>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{p.unit}</div>
                  <div style={{ marginTop: 2, fontSize: 12, color: 'var(--fg-subtle)' }}>{p.spec}</div>
                </td>
                <td>
                  <Badge variant={statMap[p.connected as ConnectedStatus]} dot>{p.connected}</Badge>
                </td>
                <td className="cell-num cell-strong">{formatWon(p.price)}</td>
                <td className="cell-num" style={{ color: p.stock < 20 ? 'var(--red-700)' : 'var(--fg)', fontWeight: p.stock < 20 ? 700 : 500 }}>{p.stock}</td>
                <td>
                  <Button size="xs" variant="outline" onClick={() => showToast(`${p.name} 수정 모드를 준비했습니다.`, 'info')}>수정</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="m-seller-products">
        {list.map(p => (
          <article key={p.code} className="m-responsive-card">
            <div className="m-responsive-card-head">
              <div>
                <div className="m-responsive-code">{p.code}</div>
                <div className="m-responsive-title">{p.name}</div>
              </div>
              <Badge variant={statMap[p.connected as ConnectedStatus]} dot>{p.connected}</Badge>
            </div>

            <div className="m-responsive-grid">
              <div className="m-responsive-field">
                <span className="m-responsive-label">판매 단위</span>
                <span className="m-responsive-value">{p.unit} · {p.spec}</span>
              </div>
              <div className="m-responsive-field">
                <span className="m-responsive-label">기본 도매가</span>
                <span className="m-responsive-value">{formatWon(p.price)}</span>
              </div>
              <div className="m-responsive-field">
                <span className="m-responsive-label">재고</span>
                <span className="m-responsive-value" style={{ color: p.stock < 20 ? 'var(--red-700)' : 'var(--fg)' }}>{p.stock}</span>
              </div>
            </div>

            <div className="m-responsive-actions">
              <Button size="sm" variant="outline" onClick={() => showToast(`${p.name} 수정 모드를 준비했습니다.`, 'info')}>수정</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
