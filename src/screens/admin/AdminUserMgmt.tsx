import { useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { IconSettings, IconSearch } from '../../icons'
import { showToast } from '../../components/ui/Toast'

export const ADMIN_USERS = [
  { name: '신촌마트', type: 'buyer_retail', status: '승인대기', since: '2026-04-18' },
  { name: '홍대주류도매', type: 'buyer_wholesale', status: '활성', since: '2025-12-01' },
  { name: '한강맥주', type: 'seller', status: '활성', since: '2025-09-15' },
  { name: '판교보틀샵', type: 'buyer_retail', status: '활성', since: '2026-02-20' },
  { name: '제주브루펍', type: 'seller', status: '활성', since: '2026-01-10' },
  { name: '강동주류상회', type: 'buyer_wholesale', status: '정지', since: '2025-11-05' },
]

const statusBadgeMap: Record<string, 'warning' | 'positive' | 'critical'> = {
  '승인대기': 'warning', '활성': 'positive', '정지': 'critical',
}
const typeLabel: Record<string, string> = {
  buyer_retail: '소매', buyer_wholesale: '도매', seller: '판매사',
}

export type AdminUser = typeof ADMIN_USERS[0]

interface Props {
  onEditUser: (u: AdminUser) => void
}

export function AdminUserMgmt({ onEditUser }: Props) {
  const [users, setUsers] = useState(ADMIN_USERS)
  const [filter, setFilter] = useState('전체')
  const [search, setSearch] = useState('')

  const updateStatus = (name: string, status: AdminUser['status']) => {
    setUsers(items => items.map(item => item.name === name ? { ...item, status } : item))
    showToast(`${name} 계정 상태가 ${status}(으)로 변경되었습니다.`)
  }

  const list = users.filter(u => {
    if (filter === '승인대기만' && u.status !== '승인대기') return false
    if (search && !u.name.includes(search)) return false
    return true
  })

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">회원 관리</div>
          <div className="page-sub">계정 유형, 상태, 승인/반려를 관리합니다.</div>
        </div>
      </div>

      <div className="stat-row" style={{ marginBottom: 20 }}>
        {[
          { label: '전체 계정', v: users.length },
          { label: '승인대기', v: users.filter(u => u.status === '승인대기').length, warn: true },
          { label: '활성', v: users.filter(u => u.status === '활성').length },
          { label: '정지', v: users.filter(u => u.status === '정지').length },
        ].map(s => (
          <div key={s.label} className="stat">
            <span className="stat-label">{s.label}</span>
            <span className="stat-value" style={{ color: s.warn ? 'var(--carrot-700)' : 'var(--fg)' }}>{s.v}명</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-subtle)' }}>
            <IconSearch size={16} />
          </span>
          <input
            placeholder="계정명으로 검색"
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
          {['전체', '승인대기만'].map(f => (
            <button key={f} className={`chip ${filter === f ? 'selected' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>계정명</th>
              <th>계정 유형</th>
              <th>상태</th>
              <th>가입일</th>
              <th style={{ textAlign: 'right' }}>액션</th>
            </tr>
          </thead>
          <tbody>
            {list.map(u => (
              <tr key={u.name}>
                <td className="cell-strong">{u.name}</td>
                <td><Badge variant="neutral">{typeLabel[u.type]}</Badge></td>
                <td><Badge variant={statusBadgeMap[u.status]} dot>{u.status}</Badge></td>
                <td className="cell-muted">{u.since}</td>
                <td>
                  <div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}>
                    {u.status === '승인대기' && (
                      <>
                        <button className="btn btn-sm btn-primary" onClick={() => updateStatus(u.name, '활성')}>승인</button>
                        <button className="btn btn-sm btn-outline" style={{ color: 'var(--red-700)', borderColor: 'var(--red-700)' }} onClick={() => updateStatus(u.name, '정지')}>반려</button>
                      </>
                    )}
                    {u.status === '활성' && (
                      <button className="btn btn-sm btn-outline" style={{ color: 'var(--red-700)' }} onClick={() => updateStatus(u.name, '정지')}>정지</button>
                    )}
                    {u.status === '정지' && (
                      <button className="btn btn-sm btn-outline" onClick={() => updateStatus(u.name, '활성')}>활성화</button>
                    )}
                    <button className="btn btn-sm btn-ghost" onClick={() => onEditUser(u)}>
                      <IconSettings size={14} /> 권한 수정
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="m-admin-users">
        {list.map(u => (
          <article key={u.name} className="m-responsive-card">
            <div className="m-responsive-card-head">
              <div>
                <div className="m-responsive-title">{u.name}</div>
                <div className="m-responsive-sub">가입일 {u.since}</div>
              </div>
              <div className="m-responsive-badges">
                <Badge variant="neutral">{typeLabel[u.type]}</Badge>
                <Badge variant={statusBadgeMap[u.status]} dot>{u.status}</Badge>
              </div>
            </div>

            <div className="m-responsive-actions">
              {u.status === '승인대기' && (
                <>
                  <button className="btn btn-sm btn-primary" onClick={() => updateStatus(u.name, '활성')}>승인</button>
                  <button className="btn btn-sm btn-outline" style={{ color: 'var(--red-700)', borderColor: 'var(--red-700)' }} onClick={() => updateStatus(u.name, '정지')}>반려</button>
                </>
              )}
              {u.status === '활성' && (
                <button className="btn btn-sm btn-outline" style={{ color: 'var(--red-700)' }} onClick={() => updateStatus(u.name, '정지')}>정지</button>
              )}
              {u.status === '정지' && (
                <button className="btn btn-sm btn-outline" onClick={() => updateStatus(u.name, '활성')}>활성화</button>
              )}
              <button className="btn btn-sm btn-ghost" onClick={() => onEditUser(u)}>
                <IconSettings size={14} /> 권한 수정
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
