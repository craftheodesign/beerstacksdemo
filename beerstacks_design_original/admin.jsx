// Admin screens: User Management, Bulk Upload, Integration Monitor, Account Editor

// ────────────────────────────────────────────────────────
// Admin User Management
// ────────────────────────────────────────────────────────
const USERS = [
  { name: '신촌마트', type: 'buyer_retail', status: '승인대기', since: '2026-04-18' },
  { name: '홍대주류도매', type: 'buyer_wholesale', status: '활성', since: '2025-12-01' },
  { name: '한강맥주', type: 'seller', status: '활성', since: '2025-09-15' },
  { name: '판교보틀샵', type: 'buyer_retail', status: '활성', since: '2026-02-20' },
  { name: '제주브루펍', type: 'seller', status: '활성', since: '2026-01-10' },
  { name: '강동주류상회', type: 'buyer_wholesale', status: '정지', since: '2025-11-05' },
];

const statusBadgeMap = { '승인대기': 'warning', '활성': 'positive', '정지': 'critical' };
const typeLabel = { buyer_retail: '소매', buyer_wholesale: '도매', seller: '판매사' };

const AdminUserMgmt = ({ onEditUser }) => {
  const [filter, setFilter] = React.useState('전체');
  const [search, setSearch] = React.useState('');

  let list = USERS.filter(u => {
    if (filter === '승인대기만' && u.status !== '승인대기') return false;
    if (search && !u.name.includes(search)) return false;
    return true;
  });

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
          { label: '전체 계정', v: USERS.length },
          { label: '승인대기', v: USERS.filter(u => u.status === '승인대기').length, warn: true },
          { label: '활성', v: USERS.filter(u => u.status === '활성').length },
          { label: '정지', v: USERS.filter(u => u.status === '정지').length },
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
            style={{ width: '100%', height: 40, paddingLeft: 40, paddingRight: 14, background: 'var(--gray-100)', border: '1px solid transparent', borderRadius: 'var(--r)', fontSize: 14, outline: 'none' }}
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
                <td><span className="badge neutral">{typeLabel[u.type]}</span></td>
                <td><span className={`badge ${statusBadgeMap[u.status]}`}><span className="badge-dot" />{u.status}</span></td>
                <td className="cell-muted">{u.since}</td>
                <td>
                  <div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}>
                    {u.status === '승인대기' && (
                      <>
                        <button className="btn btn-sm btn-primary">승인</button>
                        <button className="btn btn-sm btn-outline" style={{ color: 'var(--red-700)', borderColor: 'var(--red-700)' }}>반려</button>
                      </>
                    )}
                    {u.status === '활성' && (
                      <button className="btn btn-sm btn-outline" style={{ color: 'var(--red-700)' }}>정지</button>
                    )}
                    {u.status === '정지' && (
                      <button className="btn btn-sm btn-outline">활성화</button>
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
    </div>
  );
};

// ────────────────────────────────────────────────────────
// Admin Bulk Upload — 4-step wizard
// ────────────────────────────────────────────────────────
const AdminBulkUpload = () => {
  const [step, setStep] = React.useState(1); // 1 upload / 2 validate / 3 fix / 4 done
  const [dragging, setDragging] = React.useState(false);
  const [file, setFile] = React.useState(null);

  const STEPS = ['파일 업로드', '미리보기/검증', '오류 수정', '등록 완료'];

  const errors = [
    { type: '오류', code: 'DUPLICATE_CODE', msg: 'SKU002가 2회 등장. 상품 코드 수정 필요.', row: 12 },
    { type: '오류', code: 'MISSING_FIELD', msg: '도매가 비어 있음. 인라인 수정 후 재검증.', row: 23 },
    { type: '경고', code: 'PRICE_OUTLIER', msg: '평균 대비 25% 이상 높음. 검토 후 진행 가능.', row: 7 },
  ];

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">상품 벌크 업로드</div>
          <div className="page-sub">CSV/XLSX 파일로 상품을 일괄 등록합니다.</div>
        </div>
      </div>

      {/* Step indicator */}
      <div className="timeline" style={{ marginBottom: 28 }}>
        <div className="timeline-bar">
          <div className="timeline-bar-fill" style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }} />
        </div>
        {STEPS.map((s, i) => (
          <div key={s} className={`timeline-step ${i + 1 < step ? 'done' : i + 1 === step ? 'active' : ''}`}>
            <div className="dot">{i + 1 < step ? <IconCheck size={12} strokeWidth={3} /> : i + 1}</div>
            <div className="label">{s}</div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="card card-pad" style={{ maxWidth: 640 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>판매사 선택</div>
              <select style={{ width: '100%', height: 40, padding: '0 12px', border: '1px solid var(--stroke-neutral)', borderRadius: 'var(--r)', fontSize: 14 }}>
                <option>한강맥주</option>
                <option>제주브루펍</option>
                <option>아일랜드트레이드</option>
              </select>
            </div>
            <div style={{ paddingTop: 22 }}>
              <button className="btn btn-outline">
                <IconWand size={16} /> 템플릿 다운로드
              </button>
            </div>
          </div>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); setFile(e.dataTransfer.files[0]); }}
            style={{
              border: `2px dashed ${dragging ? 'var(--carrot-600)' : 'var(--stroke-neutral)'}`,
              borderRadius: 'var(--r-md)', padding: '48px 24px', textAlign: 'center',
              background: dragging ? 'var(--carrot-100)' : 'var(--gray-50)',
              transition: 'border-color .15s, background .15s', cursor: 'pointer',
            }}
            onClick={() => document.getElementById('bulk-file').click()}
          >
            <input id="bulk-file" type="file" accept=".csv,.xlsx,.xls" style={{ display: 'none' }} onChange={e => setFile(e.target.files[0])} />
            {file ? (
              <div style={{ color: 'var(--green-700)', fontWeight: 600, fontSize: 15 }}>
                <IconCheck size={22} style={{ display: 'inline', marginRight: 8 }} />{file.name}
              </div>
            ) : (
              <>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg-muted)', marginBottom: 6 }}>CSV / XLSX 드래그 앤 드롭</div>
                <div style={{ fontSize: 13, color: 'var(--fg-subtle)', marginBottom: 16 }}>또는 파일 선택</div>
                <button className="btn btn-outline" onClick={e => { e.stopPropagation(); document.getElementById('bulk-file').click(); }}>
                  파일 선택
                </button>
              </>
            )}
          </div>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary" disabled={!file} onClick={() => setStep(2)}>
              업로드 실행
            </button>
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
            {errors.map((e, i) => (
              <div key={i} style={{
                padding: '14px 16px',
                background: e.type === '오류' ? '#feecec' : '#fbf2de',
                borderRadius: 'var(--r)', borderLeft: `3px solid ${e.type === '오류' ? 'var(--red-700)' : 'var(--yellow-700)'}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span className={`badge ${e.type === '오류' ? 'critical' : 'warning'}`}>{e.type}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-subtle)' }}>{e.code} · {e.row}행</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{e.msg}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn btn-outline" onClick={() => setStep(1)}>파일 재업로드</button>
            <button className="btn btn-primary" onClick={() => setStep(3)}>오류 수정으로</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card card-pad" style={{ maxWidth: 720 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>오류 행 인라인 수정</div>
          <div className="data-table" style={{ marginBottom: 20 }}>
            <table>
              <thead>
                <tr><th>행</th><th>상품 코드</th><th>상품명</th><th>도매가</th><th>오류</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td className="cell-muted">12</td>
                  <td><input defaultValue="SKU002" style={{ width: 100, padding: '4px 8px', border: '1px solid var(--red-700)', borderRadius: 6, fontSize: 12 }} /></td>
                  <td style={{ fontSize: 13 }}>병맥주 B</td>
                  <td>36,000</td>
                  <td><span className="badge critical">중복 코드</span></td>
                </tr>
                <tr>
                  <td className="cell-muted">23</td>
                  <td style={{ fontSize: 13 }}>SKU009</td>
                  <td style={{ fontSize: 13 }}>크래프트 라거 A</td>
                  <td><input placeholder="도매가 입력" style={{ width: 100, padding: '4px 8px', border: '1px solid var(--red-700)', borderRadius: 6, fontSize: 12 }} /></td>
                  <td><span className="badge critical">필수값 누락</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn btn-outline" onClick={() => setStep(2)}>재검증</button>
            <button className="btn btn-primary" onClick={() => setStep(4)}>등록 완료</button>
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
          <button className="btn btn-primary btn-lg" onClick={() => setStep(1)}>새 업로드</button>
        </div>
      )}
    </div>
  );
};

// ────────────────────────────────────────────────────────
// Admin Integration Monitor
// ────────────────────────────────────────────────────────
const AdminIntegrationMonitor = () => {
  const failures = [
    { type: '판매사 API', name: '한강맥주', msg: '재고 조회 실패', retries: 2, time: '14:32', status: 'fail' },
    { type: '물류 API', name: 'CJ대한통운', msg: '송장 생성 오류 (500)', retries: 1, time: '13:55', status: 'fail' },
    { type: '알림 실패', name: 'BS20260401', msg: '주문 완료 알림톡 미전송', retries: 0, time: '13:41', status: 'warn' },
    { type: '판매사 API', name: '제주브루펍', msg: '인증 토큰 만료', retries: 0, time: '11:20', status: 'resolved' },
  ];

  const statusMap = { fail: 'critical', warn: 'warning', resolved: 'positive' };
  const statusLabel = { fail: '실패', warn: '경고', resolved: '해결됨' };

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">연동 실패 모니터링</div>
          <div className="page-sub">API 및 알림 연동 실패 이력을 모니터링합니다.</div>
        </div>
        <button className="btn btn-outline"><IconRepeat size={16} /> 전체 재시도</button>
      </div>

      <div className="stat-row" style={{ marginBottom: 20 }}>
        {[
          { label: '총 실패', v: failures.filter(f => f.status === 'fail').length, color: 'var(--red-700)' },
          { label: '경고', v: failures.filter(f => f.status === 'warn').length, color: 'var(--yellow-700)' },
          { label: '해결됨', v: failures.filter(f => f.status === 'resolved').length, color: 'var(--green-700)' },
        ].map(s => (
          <div key={s.label} className="stat">
            <span className="stat-label">{s.label}</span>
            <span className="stat-value" style={{ color: s.color }}>{s.v}건</span>
          </div>
        ))}
      </div>

      <div className="card">
        {failures.map((f, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '120px 1fr auto',
            gap: 16, alignItems: 'center',
            padding: '16px 20px',
            borderBottom: i < failures.length - 1 ? '1px solid var(--stroke-subtle)' : 'none',
          }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{f.type}</div>
              <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>오늘 {f.time}</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{f.name}</span>
                <span className={`badge ${statusMap[f.status]}`}><span className="badge-dot" />{statusLabel[f.status]}</span>
                {f.retries > 0 && <span className="badge neutral">재시도 {f.retries}회</span>}
              </div>
              <div style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{f.msg}</div>
            </div>
            <div className="row" style={{ gap: 6 }}>
              {f.status !== 'resolved' && <button className="btn btn-sm btn-outline"><IconRepeat size={13} /> 재시도</button>}
              <button className="btn btn-sm btn-ghost">상세</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ────────────────────────────────────────────────────────
// Admin Account / Permission Editor
// ────────────────────────────────────────────────────────
const AdminAccountEditor = ({ user, onBack }) => {
  const [type, setType] = React.useState(user?.type || 'buyer_retail');
  const [status, setStatus] = React.useState(user?.status || '활성');

  return (
    <div style={{ maxWidth: 560 }}>
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <IconArrowLeft size={14} /> 회원 관리
        </button>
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
          <div className="seg">
            <button className={type === 'buyer_retail' ? 'on' : ''} onClick={() => setType('buyer_retail')}>소매</button>
            <button className={type === 'buyer_wholesale' ? 'on' : ''} onClick={() => setType('buyer_wholesale')}>도매</button>
            <button className={type === 'seller' ? 'on' : ''} onClick={() => setType('seller')}>판매사</button>
            <button className={type === 'admin' ? 'on' : ''} onClick={() => setType('admin')}>관리자</button>
          </div>
          {user?.type !== type && (
            <div style={{ fontSize: 12, color: 'var(--carrot-700)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
              <IconAlertTriangle size={12} /> {typeLabel[user?.type]} → {typeLabel[type] || type} 로 변경됩니다.
            </div>
          )}
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>상태</div>
          <div className="seg">
            <button className={status === '활성' ? 'on' : ''} onClick={() => setStatus('활성')}>활성</button>
            <button className={status === '비활성' ? 'on' : ''} onClick={() => setStatus('비활성')}>비활성</button>
            <button className={status === '정지' ? 'on' : ''} onClick={() => setStatus('정지')}>정지</button>
          </div>
        </div>

        <div className="divider" />

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-critical btn-sm">비활성화</button>
          <span style={{ flex: 1 }} />
          <button className="btn btn-outline" onClick={onBack}>취소</button>
          <button className="btn btn-primary">변경 저장</button>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { AdminUserMgmt, AdminBulkUpload, AdminIntegrationMonitor, AdminAccountEditor });
