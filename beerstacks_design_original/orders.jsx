// Orders list + detail, Seller dashboard

const StatusBadge = ({ status }) => {
  const map = {
    '결제완료': 'info',
    '판매사확인': 'warning',
    '출고처리': 'brand',
    '배송완료': 'positive',
    '수령완료': 'neutral',
  };
  return <span className={`badge ${map[status] || 'neutral'}`}><span className="badge-dot" />{status}</span>;
};

const OrdersList = ({ orders, onOpen, onReorder }) => {
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">주문 내역</div>
          <div className="page-sub">배송/수령 상태를 확인하고, 지난 주문을 재주문할 수 있습니다.</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-outline"><IconSliders size={16} /> 기간 · 상태</button>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat">
          <span className="stat-label"><IconReceipt size={14}/> 이번 달 주문</span>
          <span className="stat-value">12건</span>
          <span className="stat-delta up"><IconTrendingUp size={12}/> 전월 대비 +3</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconDollar size={14}/> 누적 결제 금액</span>
          <span className="stat-value">₩ 8,420,300</span>
          <span className="stat-delta">결제 완료분</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconTruck size={14}/> 배송중</span>
          <span className="stat-value">2건</span>
          <span className="stat-delta">출고처리 · 판매사확인</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconAlertTriangle size={14}/> 수령 확인 필요</span>
          <span className="stat-value" style={{ color: 'var(--carrot-700)' }}>1건</span>
          <span className="stat-delta">미처리시 3일 후 자동 승인</span>
        </div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>주문번호</th>
              <th>주문일시</th>
              <th>판매사</th>
              <th>상품</th>
              <th style={{ textAlign: 'right' }}>결제 금액</th>
              <th>상태</th>
              <th style={{ width: 180 }}></th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="row-click" onClick={() => onOpen(o)}>
                <td><span className="cell-strong" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{o.id}</span></td>
                <td className="cell-muted">{o.date}</td>
                <td className="cell-strong">{o.seller}</td>
                <td>
                  <div className="cell-strong">{o.items[0].name}</div>
                  {o.items.length > 1 && <div className="cell-muted">외 {o.items.length - 1}건</div>}
                </td>
                <td className="cell-num cell-strong">{window.formatWon(o.total)}</td>
                <td><StatusBadge status={o.status} /></td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}>
                    {o.status === '배송완료' && (
                      <button className="btn btn-sm btn-primary">수령확인</button>
                    )}
                    <button className="btn btn-sm btn-outline" onClick={() => onReorder(o)}>
                      <IconRepeat size={13}/> 재주문
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile order cards */}
      <div className="m-orders">
        {orders.map(o => (
          <div key={o.id} className="m-order-card" onClick={() => onOpen(o)}>
            <div className="row-1">
              <span className="m-onum">{o.id}</span>
              <StatusBadge status={o.status} />
            </div>
            <div className="m-oname">{o.items[0].name}{o.items.length > 1 ? ` 외 ${o.items.length-1}건` : ''}</div>
            <div className="m-ometa">{o.seller} · {o.date}</div>
            <div className="m-obottom">
              <span className="m-oprice">{window.formatWon(o.total)}</span>
              <div className="row" style={{ gap: 6 }} onClick={(e) => e.stopPropagation()}>
                {o.status === '배송완료' && (
                  <button className="btn btn-sm btn-primary">수령확인</button>
                )}
                <button className="btn btn-sm btn-outline" onClick={() => onReorder(o)}>
                  <IconRepeat size={13}/> 재주문
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const OrderDetail = ({ order, onBack, onConfirmReceipt, role }) => {
  if (!order) return null;
  const steps = window.ORDER_STATUSES;
  const activeIdx = order.statusIdx;

  return (
    <div>
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <IconArrowLeft size={14}/> 주문 내역
        </button>
        <span className="muted" style={{ fontSize: 12 }}>/ {order.id}</span>
      </div>

      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 10, marginBottom: 6 }}>
            <StatusBadge status={order.status} />
            <span className="muted" style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }}>{order.id}</span>
          </div>
          <div className="page-title">{order.seller} · {order.items[0].name}{order.items.length > 1 ? ` 외 ${order.items.length-1}건` : ''}</div>
          <div className="page-sub">{order.date} 주문 · {order.buyer}</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          {order.status === '배송완료' && (
            <button className="btn btn-primary" onClick={() => onConfirmReceipt(order.id)}>
              <IconCheck size={16}/> 수령 완료
            </button>
          )}
          <button className="btn btn-outline"><IconRepeat size={16}/> 재주문</button>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 16 }}>
        <div className="section-title"><IconTruck size={14}/> 주문 진행 상태</div>
        <div className="timeline">
          <div className="timeline-bar">
            <div className="timeline-bar-fill" style={{ width: `${(activeIdx / (steps.length - 1)) * 100}%` }} />
          </div>
          {steps.map((s, i) => {
            const cls = i < activeIdx ? 'done' : i === activeIdx ? 'active' : '';
            return (
              <div key={s} className={`timeline-step ${cls}`}>
                <div className="dot">{i < activeIdx ? <IconCheck size={12} strokeWidth={3}/> : i + 1}</div>
                <div className="label">{s}</div>
                <div className="ts">{i <= activeIdx ? `04.1${5 + i} ${9 + i * 2}:${(10 + i * 7) % 60}` : '—'}</div>
              </div>
            );
          })}
        </div>
        {order.status === '배송완료' && (
          <div style={{ marginTop: 14, padding: 12, background: 'var(--carrot-100)', borderRadius: 12, fontSize: 13, color: 'var(--carrot-800)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <IconAlertTriangle size={16} />
            <span>상품을 받으셨나요? <strong>수령 완료</strong>를 눌러주세요. 미처리시 <strong>3일 후 자동 승인</strong>됩니다.</span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div className="card card-pad">
          <div className="section-title"><IconPackage size={14}/> 주문 상품 · {order.items.length}건</div>
          {order.items.map((it, idx) => (
            <div className="cart-line" key={idx}>
              <div className="cart-thumb"><BeerBox style="amber" /></div>
              <div>
                <div className="cart-name">{it.name}</div>
                <div className="cart-meta" style={{ fontFamily: 'var(--font-mono)' }}>{it.code} · {it.qty}박스</div>
              </div>
              <div className="cart-price">{window.formatWon(it.price * it.qty)}</div>
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <div className="summary-row"><span className="muted">상품 금액</span><span className="v">{window.formatWon(order.total / 1.1)}</span></div>
            <div className="summary-row"><span className="muted">부가세 (10%)</span><span className="v">{window.formatWon(order.total - order.total / 1.1)}</span></div>
            <div className="summary-row total"><span>결제 금액</span><span className="v">{window.formatWon(order.total)}</span></div>
          </div>
        </div>
        <div className="col">
          <div className="card card-pad">
            <div className="section-title"><IconTruck size={14}/> 배송 정보</div>
            <div className="kv-grid">
              <span className="k">받는 사람</span><span className="v">{order.buyer}</span>
              <span className="k">배송지</span><span className="v">{order.addr}</span>
              <span className="k">요청사항</span><span className="v">영업시간(10–22시) 중 배송</span>
              <span className="k">송장번호</span><span className="v" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>CJ-6384-0014-2219</span>
            </div>
          </div>
          <div className="card card-pad">
            <div className="section-title"><IconDollar size={14}/> 결제 정보</div>
            <div className="kv-grid">
              <span className="k">결제 수단</span><span className="v">{order.pg}</span>
              <span className="k">입금 계좌</span><span className="v">국민은행 123-45-67890</span>
              <span className="k">결제 상태</span><span className="v"><span className="badge positive"><span className="badge-dot" />승인 완료</span></span>
              <span className="k">영수증</span><span className="v" style={{ color: 'var(--blue-700)' }}>세금계산서 요청</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Seller dashboard
const SellerDashboard = ({ onRoleSwitch }) => {
  const newOrders = window.SAMPLE_ORDERS.filter(o => o.statusIdx <= 1);
  const processing = window.SAMPLE_ORDERS.filter(o => o.statusIdx >= 2 && o.statusIdx <= 3);
  const settlement = window.SAMPLE_ORDERS.reduce((s, o) => s + o.total * 0.92, 0);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 10, marginBottom: 6 }}>
            <span className="role-pill" style={{ background: '#e7f0fe', color: 'var(--blue-700)' }}>
              <IconBox size={12} strokeWidth={2.2}/> 판매사 계정
            </span>
            <span className="muted" style={{ fontSize: 12 }}>한강맥주 · 사업자 987-65-43210</span>
          </div>
          <div className="page-title">판매사 대시보드</div>
          <div className="page-sub">오늘의 신규 주문과 정산 예정 금액을 확인하세요.</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-outline" onClick={onRoleSwitch}>구매사 화면으로 전환</button>
          <button className="btn btn-primary"><IconPackage size={16}/> 재고 추가</button>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat">
          <span className="stat-label"><IconReceipt size={14}/> 신규 주문</span>
          <span className="stat-value" style={{ color: 'var(--carrot-700)' }}>{newOrders.length}건</span>
          <span className="stat-delta up"><IconTrendingUp size={12}/> 확인 대기 {newOrders.filter(o => o.statusIdx === 0).length}</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconTruck size={14}/> 출고/배송중</span>
          <span className="stat-value">{processing.length}건</span>
          <span className="stat-delta">오늘 출고 대기 2건</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconDollar size={14}/> 정산 예정 금액</span>
          <span className="stat-value">{window.formatWon(settlement)}</span>
          <span className="stat-delta">수수료 8% 차감 기준</span>
        </div>
        <div className="stat">
          <span className="stat-label"><IconAlertTriangle size={14}/> 재고 알림</span>
          <span className="stat-value">2 SKU</span>
          <span className="stat-delta down">품절 임박 상품</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16 }}>
        <div className="card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--stroke-subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>신규 · 처리중 주문</div>
            <span className="badge brand">{window.SAMPLE_ORDERS.length}</span>
            <span className="spacer" style={{ flex: 1 }} />
            <button className="btn btn-ghost btn-sm">전체 보기 <IconChevronRight size={14}/></button>
          </div>
          <div style={{ padding: 0 }}>
            {window.SAMPLE_ORDERS.slice(0, 4).map(o => (
              <div key={o.id} style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '10px 16px',
                alignItems: 'start',
                padding: '16px 20px',
                borderBottom: '1px solid var(--stroke-subtle)',
              }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {o.items[0].name}{o.items.length > 1 ? ` 외 ${o.items.length-1}건` : ''}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
                    {o.id}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>
                    {o.buyer}
                  </div>
                </div>
                <div style={{ justifySelf: 'end' }}>
                  <StatusBadge status={o.status} />
                </div>
                <div style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', fontSize: 15, alignSelf: 'end' }}>
                  {window.formatWon(o.total)}
                </div>
                <div className="row" style={{ gap: 6, justifySelf: 'end', alignSelf: 'end' }}>
                  {o.statusIdx === 0 && <button className="btn btn-sm btn-primary">주문 확인</button>}
                  {o.statusIdx === 1 && <button className="btn btn-sm btn-primary">출고 처리</button>}
                  {o.statusIdx === 2 && <button className="btn btn-sm btn-outline">배송 상태 입력</button>}
                  {o.statusIdx >= 3 && <button className="btn btn-sm btn-outline">상세</button>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col" style={{ gap: 16 }}>
          <div className="card card-pad">
            <div className="section-title"><IconPackage size={14}/> 재고 현황</div>
            {[
              { n: '한강 페일 에일 330ml', sku: 'BS-10031', st: 412, cap: 600 },
              { n: '한강 IPA 500ml', sku: 'BS-10032', st: 248, cap: 400 },
              { n: '한강 둔치 스타우트 500ml', sku: 'BS-10038', st: 36, cap: 200, low: true },
            ].map((r, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--stroke-subtle)' : 'none' }}>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{r.n}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)' }}>{r.sku}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', fontSize: 14, color: r.low ? 'var(--red-700)' : 'var(--fg)' }}>
                      {r.st}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>/ {r.cap} 박스</div>
                  </div>
                </div>
                <div style={{ height: 4, background: 'var(--gray-200)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(r.st/r.cap)*100}%`, background: r.low ? 'var(--red-700)' : 'var(--carrot-600)', borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card card-pad">
            <div className="section-title"><IconDollar size={14}/> 이달 정산 내역</div>
            <div className="kv-grid">
              <span className="k">주문 금액 합계</span><span className="v">{window.formatWon(settlement / 0.92)}</span>
              <span className="k">플랫폼 수수료 (8%)</span><span className="v" style={{ color: 'var(--red-700)' }}>-{window.formatWon(settlement / 0.92 * 0.08)}</span>
              <span className="k">정산 예정 금액</span><span className="v" style={{ fontSize: 16, color: 'var(--carrot-700)' }}>{window.formatWon(settlement)}</span>
              <span className="k">정산 예정일</span><span className="v">2026.05.01 (수)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.OrdersList = OrdersList;
window.OrderDetail = OrderDetail;
window.SellerDashboard = SellerDashboard;
window.StatusBadge = StatusBadge;
