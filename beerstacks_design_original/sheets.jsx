// Product detail sheet (slide-over) + Cart drawer + Orders list

const ProductSheet = ({ open, product, onClose, onAddToCart, role }) => {
  const [qty, setQty] = React.useState(1);
  React.useEffect(() => { setQty(1); }, [product?.id]);

  if (!product) return null;
  const price = role === 'buyer_retail' ? product.wholesalePrice * 1.15 : product.wholesalePrice;
  const tierLabel = role === 'buyer_retail' ? '소매 단가' : '도매 단가';
  const boxPrice = price * product.boxUnit;

  return (
    <>
      <div className={`sheet-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sheet ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="sheet-header">
          <button className="icon-btn" onClick={onClose} style={{ marginLeft: -8 }}>
            <IconArrowLeft size={18} />
          </button>
          <div style={{ flex: 1 }}>
            <div className="sheet-title">상품 상세</div>
            <div className="sheet-sub">코드 {product.code} · 판매사 {product.seller}</div>
          </div>
          <button className="icon-btn" onClick={onClose}><IconClose size={18}/></button>
        </div>
        <div className="sheet-body">
          <div className="detail-hero">
            <BeerBox style={product.style} />
            <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
              <span className="badge brand">{product.cat}</span>
              {product.tags && product.tags.map(t => (
                <span key={t} className="badge neutral">{t}</span>
              ))}
            </div>
          </div>
          <div className="detail-thumbrow">
            {[product.style, 'gold', 'wheat', 'dark'].slice(0, 4).map((s, i) => (
              <div key={i} className={`t ${i === 0 ? 'sel' : ''}`}>
                <BeerBox style={s} />
              </div>
            ))}
          </div>

          <div className="detail-info">
            <div className="muted" style={{ fontSize: 12, fontWeight: 500, marginTop: 16 }}>
              {product.maker} · {product.origin}
            </div>
            <h1>{product.name}</h1>
            <div className="row" style={{ gap: 8, fontSize: 13, color: 'var(--fg-subtle)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--carrot-600)' }}>
                <IconStar size={14} /> <strong style={{ color: 'var(--fg)' }}>{product.rating}</strong>
              </span>
              <span>리뷰 {product.reviews}</span>
              <span>·</span>
              <span>박스당 {product.boxUnit}병 · 현재 재고 <strong style={{ color: product.stock < 100 ? 'var(--red-700)' : 'var(--fg)' }}>{product.stock}</strong> 박스</span>
            </div>

            <div className="price-hero">
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--fg-subtle)' }}>
                  {tierLabel}
                </div>
                <div className="row" style={{ alignItems: 'baseline', gap: 6 }}>
                  <span className="main">{window.formatWon(price)}</span>
                  <span className="per">/ 병</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 2 }}>
                  박스({product.boxUnit}병) <strong style={{ color: 'var(--fg)' }}>{window.formatWon(boxPrice)}</strong>
                </div>
              </div>
              <span className="tier">
                {role === 'buyer_retail' ? (
                  <span className="badge brand">소매 정책 +15%</span>
                ) : (
                  <span className="badge positive">도매 단가</span>
                )}
              </span>
            </div>

            <div className="spec-grid">
              <div className="spec-item"><span className="sl">카테고리</span><span className="sv">{product.cat}</span></div>
              <div className="spec-item"><span className="sl">도수</span><span className="sv">{product.abv}%</span></div>
              <div className="spec-item"><span className="sl">용량</span><span className="sv">{product.vol}ml</span></div>
              <div className="spec-item"><span className="sl">박스 입수량</span><span className="sv">{product.boxUnit}병</span></div>
              <div className="spec-item"><span className="sl">제조/수입사</span><span className="sv">{product.maker}</span></div>
              <div className="spec-item"><span className="sl">원산지</span><span className="sv">{product.origin}</span></div>
              <div className="spec-item"><span className="sl">상품코드</span><span className="sv" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{product.code}</span></div>
              <div className="spec-item"><span className="sl">판매사 코드</span><span className="sv" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{product.sellerCode}</span></div>
            </div>

            {product.desc && (
              <div style={{ marginTop: 20, padding: 14, background: 'var(--gray-50)', borderRadius: 12, fontSize: 13, lineHeight: 1.6, color: 'var(--fg-muted)' }}>
                {product.desc}
              </div>
            )}
          </div>
        </div>
        <div className="sheet-footer">
          <div className="qty-stepper lg">
            <button onClick={() => setQty(Math.max(1, qty - 1))}><IconMinus size={14} /></button>
            <span className="qty">{qty}</span>
            <button onClick={() => setQty(qty + 1)}><IconPlus size={14} /></button>
          </div>
          <button className="btn btn-outline btn-lg">
            <IconHeart size={16} /> 관심
          </button>
          <button
            className="btn btn-primary btn-lg"
            style={{ flex: 1 }}
            onClick={() => { onAddToCart(product, qty); onClose(); }}
          >
            {window.formatWon(boxPrice * qty)} · 장바구니 담기
          </button>
        </div>
      </aside>
    </>
  );
};

const CartDrawer = ({ open, cart, onClose, onInc, onDec, onRemove, onCheckout, role }) => {
  const priceOf = (p) => (role === 'buyer_retail' ? p.wholesalePrice * 1.15 : p.wholesalePrice) * p.boxUnit;
  const subtotal = cart.reduce((s, i) => s + priceOf(i) * i.qty, 0);
  const vat = Math.round(subtotal * 0.1);
  const total = subtotal + vat;

  return (
    <>
      <div className={`sheet-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sheet ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="sheet-header">
          <div style={{ flex: 1 }}>
            <div className="sheet-title">장바구니</div>
            <div className="sheet-sub">{cart.length}개 품목 · 박스 단위 주문</div>
          </div>
          <button className="icon-btn" onClick={onClose}><IconClose size={18}/></button>
        </div>
        <div className="sheet-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--fg-subtle)' }}>
              <IconCart size={40} />
              <div style={{ marginTop: 12, fontWeight: 600, color: 'var(--fg)' }}>장바구니가 비어있습니다</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>담고싶은 상품을 둘러보세요</div>
            </div>
          ) : (
            <>
              {cart.map(p => (
                <div className="cart-line" key={p.id}>
                  <div className="cart-thumb"><BeerBox style={p.style} /></div>
                  <div>
                    <div className="cart-name">{p.name}</div>
                    <div className="cart-meta">{p.seller} · 박스 {p.boxUnit}병</div>
                    <div className="row" style={{ marginTop: 8, gap: 8 }}>
                      <div className="qty-stepper">
                        <button onClick={() => onDec(p.id)}><IconMinus size={12} /></button>
                        <span className="qty">{p.qty}</span>
                        <button onClick={() => onInc(p.id)}><IconPlus size={12} /></button>
                      </div>
                      <button
                        className="icon-btn"
                        style={{ width: 28, height: 28, color: 'var(--fg-subtle)' }}
                        onClick={() => onRemove(p.id)}
                      >
                        <IconTrash size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-price">{window.formatWon(priceOf(p) * p.qty)}</div>
                </div>
              ))}

              <div style={{ marginTop: 20 }}>
                <div className="summary-row"><span className="muted">상품 금액</span><span className="v">{window.formatWon(subtotal)}</span></div>
                <div className="summary-row"><span className="muted">부가세 (10%)</span><span className="v">{window.formatWon(vat)}</span></div>
                <div className="summary-row"><span className="muted">배송비</span><span className="v">무료</span></div>
                <div className="summary-row total"><span>결제 예정 금액</span><span className="v">{window.formatWon(total)}</span></div>
              </div>

              <div style={{ marginTop: 12, padding: 12, background: 'var(--carrot-100)', borderRadius: 12, fontSize: 12, color: 'var(--carrot-800)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <IconSparkles size={14} strokeWidth={2} style={{ marginTop: 1, flexShrink: 0 }} />
                <span>NICE 에스크로 계좌이체로 결제 · 결제 완료시 판매사에 카카오 알림톡이 자동 발송됩니다.</span>
              </div>
            </>
          )}
        </div>
        {cart.length > 0 && (
          <div className="sheet-footer">
            <button className="btn btn-outline btn-lg" onClick={onClose}>계속 쇼핑</button>
            <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={onCheckout}>
              결제하기 · {window.formatWon(total)}
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

window.ProductSheet = ProductSheet;
window.CartDrawer = CartDrawer;
