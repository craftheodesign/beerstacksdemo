// Checkout + Order complete screens

const CheckoutScreen = ({ cart, role, onComplete, onBack }) => {
  const priceOf = (p) => (role === 'buyer_retail' ? p.wholesalePrice * 1.15 : p.wholesalePrice) * p.boxUnit;
  const subtotal = (cart || []).reduce((s, i) => s + priceOf(i) * i.qty, 0);
  const vat = Math.round(subtotal * 0.1);
  const total = subtotal + vat;

  const [payMethod, setPayMethod] = React.useState('계좌이체');

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 8, marginBottom: 6 }}>
            <button className="btn btn-ghost btn-sm" onClick={onBack}>
              <IconArrowLeft size={14} /> 장바구니
            </button>
          </div>
          <div className="page-title">결제</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20, maxWidth: 900 }}>
        <div className="col" style={{ gap: 16 }}>
          {/* Shipping */}
          <div className="card card-pad">
            <div className="section-title"><IconTruck size={14} /> 배송지</div>
            <div className="kv-grid">
              <span className="k">받는 곳</span>
              <span className="v">신촌마트</span>
              <span className="k">주소</span>
              <span className="v">서울특별시 서대문구 연세로 14, 1층</span>
              <span className="k">요청사항</span>
              <span className="v">영업시간(10–22시) 중 배송</span>
            </div>
            <button className="btn btn-outline btn-sm" style={{ marginTop: 14 }}>주소 변경</button>
          </div>

          {/* Payment method */}
          <div className="card card-pad">
            <div className="section-title"><IconDollar size={14} /> 결제수단</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['계좌이체', '가상계좌', '법인카드'].map(m => (
                <label key={m} style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', padding: '10px 0', borderBottom: '1px solid var(--stroke-subtle)' }}>
                  <input
                    type="radio" name="pay" value={m}
                    checked={payMethod === m}
                    onChange={() => setPayMethod(m)}
                    style={{ accentColor: 'var(--carrot-600)', width: 16, height: 16 }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{m}</div>
                    {m === '계좌이체' && (
                      <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 2 }}>
                        NICE 에스크로 · 국민은행 123-45-67890
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
            <div style={{
              marginTop: 14, padding: '12px 14px', background: 'var(--carrot-100)',
              borderRadius: 'var(--r)', fontSize: 12, color: 'var(--carrot-800)',
              display: 'flex', gap: 8,
            }}>
              <IconSparkles size={14} strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>에스크로 결제 · 입금 확인 후 판매사 주문 처리가 시작됩니다.</span>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div>
          <div className="card card-pad" style={{ position: 'sticky', top: 90 }}>
            <div className="section-title"><IconReceipt size={14} /> 주문 요약</div>
            {(cart || []).map((p, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 0', borderBottom: '1px solid var(--stroke-subtle)',
                fontSize: 13,
              }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ color: 'var(--fg-subtle)', fontSize: 12, marginTop: 2 }}>{p.qty}박스 · {p.boxUnit}병/박스</div>
                </div>
                <div style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                  {window.formatWon(priceOf(p) * p.qty)}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <div className="summary-row"><span className="muted">상품 금액</span><span className="v">{window.formatWon(subtotal)}</span></div>
              <div className="summary-row"><span className="muted">부가세 (10%)</span><span className="v">{window.formatWon(vat)}</span></div>
              <div className="summary-row"><span className="muted">배송비</span><span className="v">무료</span></div>
              <div className="summary-row total"><span>결제 금액</span><span className="v">{window.formatWon(total)}</span></div>
            </div>
            <button className="btn btn-primary btn-lg btn-full" style={{ marginTop: 16 }} onClick={() => onComplete(total)}>
              주문 확정 · {window.formatWon(total)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ────────────────────────────────────────────────────────
// Order Complete
// ────────────────────────────────────────────────────────
const OrderCompleteScreen = ({ orderId, total, onViewOrders, onContinue }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center', minHeight: '70vh' }}>
    <div style={{
      width: 72, height: 72, borderRadius: '50%',
      background: 'var(--carrot-100)',
      display: 'grid', placeItems: 'center',
      color: 'var(--carrot-600)',
      marginBottom: 24,
    }}>
      <IconCheck size={34} strokeWidth={2.5} />
    </div>
    <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 8 }}>주문이 접수되었습니다</div>
    <div style={{ fontSize: 15, color: 'var(--fg-subtle)', lineHeight: 1.6, marginBottom: 28 }}>
      판매사에 알림톡이 발송되었습니다.<br />
      주문 상태는 주문 내역에서 확인하세요.
    </div>

    <div className="card" style={{ width: '100%', maxWidth: 400, padding: '20px 24px', marginBottom: 28 }}>
      <div className="kv-grid">
        <span className="k">주문번호</span>
        <span className="v" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{orderId || 'ORD-2026-04-1860'}</span>
        <span className="k">결제금액</span>
        <span className="v" style={{ fontSize: 16, color: 'var(--carrot-700)' }}>{window.formatWon(total || 0)}</span>
        <span className="k">예상 도착일</span>
        <span className="v">4월 22일 (수)</span>
        <span className="k">결제수단</span>
        <span className="v">NICE 에스크로 / 계좌이체</span>
      </div>
    </div>

    <div style={{
      padding: '12px 16px', background: 'var(--gray-50)', borderRadius: 'var(--r)',
      fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6,
      maxWidth: 400, width: '100%', marginBottom: 24,
      border: '1px solid var(--stroke-subtle)',
    }}>
      주문 완료·입금 안내·배송 시작은 알림톡으로 안내됩니다.
    </div>

    <div style={{ display: 'flex', gap: 10 }}>
      <button className="btn btn-outline btn-lg" onClick={onContinue}>계속 쇼핑</button>
      <button className="btn btn-primary btn-lg" onClick={onViewOrders}>주문 내역 보기</button>
    </div>
  </div>
);

Object.assign(window, { CheckoutScreen, OrderCompleteScreen });
