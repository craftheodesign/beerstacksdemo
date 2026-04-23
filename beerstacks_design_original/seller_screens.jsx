// Seller screens: Order Detail/Processing, Product List, Inventory, Settlement

// ────────────────────────────────────────────────────────
// Seller Order Detail / Processing
// ────────────────────────────────────────────────────────
const SellerOrderDetail = ({ order, onBack }) => {
  const [status, setStatus] = React.useState(order?.statusIdx || 0);
  const [trackingNum, setTrackingNum] = React.useState('');
  const [manualMode, setManualMode] = React.useState(false);
  const statuses = window.ORDER_STATUSES;

  const advance = () => {
    if (status < statuses.length - 1) {
      setStatus(s => s + 1);
      window.showToast && window.showToast('상태가 업데이트되었습니다.');
    }
  };

  return (
    <div>
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <IconArrowLeft size={14} /> 주문 목록
        </button>
        <span className="muted" style={{ fontSize: 12 }}>/ {order?.id}</span>
      </div>
      <div className="page-head">
        <div>
          <div className="page-title">{order?.items?.[0]?.name || '주문 상세'}</div>
          <div className="page-sub">{order?.date} · {order?.buyer}</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-outline"><IconRepeat size={16} /> 주문서 출력</button>
          {status < 4 && (
            <button className="btn btn-primary" onClick={advance}>
              {status === 0 ? '주문 확인' : status === 1 ? '출고 처리' : status === 2 ? '배송 완료 처리' : '완료'}
            </button>
          )}
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 16 }}>
        <div className="section-title"><IconTruck size={14} /> 처리 상태</div>
        <div className="timeline">
          <div className="timeline-bar">
            <div className="timeline-bar-fill" style={{ width: `${(status / (statuses.length - 1)) * 100}%` }} />
          </div>
          {statuses.map((s, i) => (
            <div key={s} className={`timeline-step ${i < status ? 'done' : i === status ? 'active' : ''}`}>
              <div className="dot">{i < status ? <IconCheck size={12} strokeWidth={3} /> : i + 1}</div>
              <div className="label">{s}</div>
            </div>
          ))}
        </div>

        {/* API auto-connect status */}
        <div style={{
          display: 'flex', gap: 8, marginTop: 14,
          padding: '12px 14px', background: 'var(--gray-50)',
          borderRadius: 'var(--r)', flexWrap: 'wrap',
        }}>
          <span className="badge info"><span className="badge-dot" />API 자동 · 물류 API 연결</span>
          <span className="badge positive"><span className="badge-dot" />알림톡 발송 완료</span>
          {manualMode && <span className="badge warning"><span className="badge-dot" />수기 fallback 활성</span>}
        </div>

        {/* Manual fallback */}
        <div style={{ marginTop: 14 }}>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => setManualMode(v => !v)}
          >
            {manualMode ? '자동 연동으로 전환' : '수기 입력 (연동 실패 시)'}
          </button>
          {manualMode && (
            <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>송장번호</div>
                <input
                  type="text"
                  placeholder="CJ-0000-0000-0000"
                  value={trackingNum}
                  onChange={e => setTrackingNum(e.target.value)}
                  style={{
                    width: '100%', height: 40, padding: '0 12px',
                    border: '1px solid var(--stroke-neutral)', borderRadius: 'var(--r)',
                    fontSize: 13, fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>
              <button className="btn btn-primary" style={{ height: 40 }}>저장</button>
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div className="card card-pad">
          <div className="section-title"><IconPackage size={14} /> 주문 상품</div>
          {order?.items?.map((it, i) => (
            <div className="cart-line" key={i}>
              <div className="cart-thumb"><BeerBox style="amber" /></div>
              <div>
                <div className="cart-name">{it.name}</div>
                <div className="cart-meta">{it.code} · {it.qty}박스</div>
              </div>
              <div className="cart-price">{window.formatWon(it.price * it.qty)}</div>
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <div className="summary-row total"><span>결제 금액</span><span className="v">{window.formatWon(order?.total || 0)}</span></div>
          </div>
        </div>
        <div className="col">
          <div className="card card-pad">
            <div className="section-title"><IconUsers size={14} /> 구매사 · 배송지</div>
            <div className="kv-grid">
              <span className="k">구매사</span><span className="v">{order?.buyer}</span>
              <span className="k">배송지</span><span className="v">{order?.addr}</span>
              <span className="k">결제</span><span className="v">{order?.pg}</span>
            </div>
          </div>
          <div className="card card-pad">
            <div className="section-title"><IconDollar size={14} /> 정산 예정</div>
            <div className="kv-grid">
              <span className="k">주문 금액</span><span className="v">{window.formatWon(order?.total || 0)}</span>
              <span className="k">플랫폼 수수료</span><span className="v" style={{ color: 'var(--red-700)' }}>-{window.formatWon((order?.total || 0) * 0.08)}</span>
              <span className="k">정산 예정</span><span className="v" style={{ color: 'var(--carrot-700)', fontWeight: 700 }}>{window.formatWon((order?.total || 0) * 0.92)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ────────────────────────────────────────────────────────
// Seller Product List
// ────────────────────────────────────────────────────────
const SELLER_PRODUCTS = [
  { code: 'SKU001', name: '한강 페일 에일 330ml', connected: '연결됨', price: 40000, stock: 412 },
  { code: 'SKU002', name: '한강 IPA 500ml', connected: '부분 연결', price: 36000, stock: 8 },
  { code: 'SKU003', name: '한강 둔치 스타우트 500ml', connected: '연결됨', price: 38000, stock: 36 },
  { code: 'SKU004', name: '한강 위트 에일 500ml', connected: '미연결', price: 35000, stock: 0 },
];

const SellerProductList = () => {
  const [filter, setFilter] = React.useState('전체');
  const [search, setSearch] = React.useState('');

  const statMap = {
    '연결됨': 'positive', '부분 연결': 'warning', '미연결': 'critical',
  };

  let list = SELLER_PRODUCTS.filter(p => {
    if (filter === '연결됨만' && p.connected !== '연결됨') return false;
    if (search && !p.name.includes(search) && !p.code.includes(search)) return false;
    return true;
  });

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">내 상품 목록</div>
          <div className="page-sub">플랫폼에 등록된 상품과 API 연결 상태</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-outline"><IconPackage size={16} /> 상품 추가</button>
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
              width: '100%', height: 40, paddingLeft: 40, paddingRight: 14,
              background: 'var(--gray-100)', border: '1px solid transparent',
              borderRadius: 'var(--r)', fontSize: 14, outline: 'none',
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
              <th>상품 코드</th>
              <th>상품명</th>
              <th>연결 상태</th>
              <th style={{ textAlign: 'right' }}>기본 도매가</th>
              <th style={{ textAlign: 'right' }}>재고 (박스)</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map(p => (
              <tr key={p.code} className="row-click">
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{p.code}</td>
                <td className="cell-strong">{p.name}</td>
                <td><span className={`badge ${statMap[p.connected]}`}><span className="badge-dot" />{p.connected}</span></td>
                <td className="cell-num cell-strong">{window.formatWon(p.price)}</td>
                <td className="cell-num" style={{ color: p.stock < 20 ? 'var(--red-700)' : 'var(--fg)', fontWeight: p.stock < 20 ? 700 : 500 }}>{p.stock}</td>
                <td>
                  <button className="btn btn-sm btn-outline">수정</button>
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
// Seller Inventory
// ────────────────────────────────────────────────────────
const SellerInventory = () => {
  const [adjustOpen, setAdjustOpen] = React.useState(null);
  const items = [
    { code: 'SKU001', name: '한강 페일 에일 330ml', current: 412, reserved: 24, memo: null },
    { code: 'SKU002', name: '한강 IPA 500ml', current: 8, reserved: 2, memo: '수기 조정 필요' },
    { code: 'SKU003', name: '한강 둔치 스타우트 500ml', current: 36, reserved: 8, memo: null },
  ];

  const total = items.reduce((s, i) => s + i.current, 0);
  const totalReserved = items.reduce((s, i) => s + i.reserved, 0);
  const needsAdjust = items.filter(i => i.memo).length;

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">재고 현황</div>
          <div className="page-sub">현재 재고와 예약 재고를 확인하고 수기 조정하세요.</div>
        </div>
        <button className="btn btn-primary"><IconPlus size={16} /> 재고 추가</button>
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
        {items.map((it, idx) => (
          <div key={it.code} style={{
            padding: '18px 20px',
            borderBottom: idx < items.length - 1 ? '1px solid var(--stroke-subtle)' : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{it.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)' }}>{it.code}</span>
                  {it.memo && <span className="badge warning"><span className="badge-dot" />{it.memo}</span>}
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--fg-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: 4 }}>현재 재고</div>
                    <div style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: it.current < 20 ? 'var(--red-700)' : 'var(--fg)' }}>{it.current}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--fg-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: 4 }}>예약</div>
                    <div style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--fg-muted)' }}>{it.reserved}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--fg-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: 4 }}>가용</div>
                    <div style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--green-700)' }}>{it.current - it.reserved}</div>
                  </div>
                </div>
                <div style={{ marginTop: 10, height: 4, background: 'var(--gray-200)', borderRadius: 2, overflow: 'hidden', maxWidth: 320 }}>
                  <div style={{ height: '100%', width: `${Math.min(100, (it.reserved / Math.max(it.current, 1)) * 100)}%`, background: 'var(--carrot-400)', borderRadius: 2 }} />
                </div>
                <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginTop: 4 }}>예약 비율 {Math.round((it.reserved / Math.max(it.current, 1)) * 100)}%</div>
              </div>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setAdjustOpen(adjustOpen === it.code ? null : it.code)}
              >
                수기 조정
              </button>
            </div>
            {adjustOpen === it.code && (
              <div style={{ marginTop: 14, padding: '14px 16px', background: 'var(--gray-50)', borderRadius: 'var(--r)', display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>조정 수량 (+ 입고 / - 출고)</div>
                  <input type="number" defaultValue={0} style={{
                    width: '100%', height: 40, padding: '0 12px',
                    border: '1px solid var(--stroke-neutral)', borderRadius: 'var(--r)', fontSize: 14,
                  }} />
                </div>
                <div style={{ flex: 2 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>사유</div>
                  <input type="text" placeholder="재고 실사 후 수정" style={{
                    width: '100%', height: 40, padding: '0 12px',
                    border: '1px solid var(--stroke-neutral)', borderRadius: 'var(--r)', fontSize: 14,
                  }} />
                </div>
                <button className="btn btn-primary" style={{ height: 40 }}>적용</button>
                <button className="btn btn-ghost" style={{ height: 40 }} onClick={() => setAdjustOpen(null)}>취소</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ────────────────────────────────────────────────────────
// Seller Settlement
// ────────────────────────────────────────────────────────
const SellerSettlement = () => {
  const orders = window.SAMPLE_ORDERS.slice(0, 4);
  const totalOrder = orders.reduce((s, o) => s + o.total, 0);
  const totalFee = totalOrder * 0.08;
  const totalSettle = totalOrder - totalFee;

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">정산</div>
          <div className="page-sub">정산 예정 금액과 내역을 확인하세요.</div>
        </div>
      </div>

      <div className="stat-row" style={{ marginBottom: 20 }}>
        <div className="stat">
          <span className="stat-label"><IconReceipt size={14} /> 주문 금액 합계</span>
          <span className="stat-value">{window.formatWon(totalOrder)}</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconTag size={14} /> 플랫폼 수수료 (8%)</span>
          <span className="stat-value" style={{ color: 'var(--red-700)' }}>-{window.formatWon(totalFee)}</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconDollar size={14} /> 정산 예정</span>
          <span className="stat-value" style={{ color: 'var(--carrot-700)' }}>{window.formatWon(totalSettle)}</span>
          <span className="stat-delta">예정일 2026.05.01 (수)</span>
        </div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>주문번호</th>
              <th>구매사</th>
              <th>주문일</th>
              <th style={{ textAlign: 'right' }}>주문 금액</th>
              <th style={{ textAlign: 'right' }}>수수료 (8%)</th>
              <th style={{ textAlign: 'right' }}>정산 예정</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{o.id}</td>
                <td className="cell-strong">{o.buyer}</td>
                <td className="cell-muted">{o.date.split(' ')[0]}</td>
                <td className="cell-num">{window.formatWon(o.total)}</td>
                <td className="cell-num" style={{ color: 'var(--red-700)' }}>-{window.formatWon(o.total * 0.08)}</td>
                <td className="cell-num cell-strong" style={{ color: 'var(--carrot-700)' }}>{window.formatWon(o.total * 0.92)}</td>
                <td><StatusBadge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

Object.assign(window, { SellerOrderDetail, SellerProductList, SellerInventory, SellerSettlement });
