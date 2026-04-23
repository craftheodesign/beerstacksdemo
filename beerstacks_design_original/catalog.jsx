// Product catalog view (buyer side)
const Catalog = ({ role, density, onOpenProduct, onAddToCart, saved, toggleSave, search, setSearch }) => {
  const [cat, setCat] = React.useState('all');
  const [sort, setSort] = React.useState('추천순');
  const [sortSheetOpen, setSortSheetOpen] = React.useState(false);
  const sortOptions = ['추천순', '낮은가격순', '높은가격순', '평점순'];

  const priceFor = (p) => role === 'buyer_retail' ? p.wholesalePrice * 1.15 : p.wholesalePrice;
  const tierLabel = role === 'buyer_retail' ? '소매 단가' : '도매 단가';

  let list = window.BEER_PRODUCTS.filter(p => {
    if (cat !== 'all' && p.category !== cat) return false;
    if (search && !(p.name.includes(search) || p.seller.includes(search) || p.maker.includes(search))) return false;
    return true;
  });

  if (sort === '낮은가격순') list = [...list].sort((a,b) => priceFor(a)-priceFor(b));
  if (sort === '높은가격순') list = [...list].sort((a,b) => priceFor(b)-priceFor(a));
  if (sort === '평점순') list = [...list].sort((a,b) => b.rating - a.rating);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title">전체 상품</div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-outline">
            <IconRepeat size={16} /> 지난 주문 재주문
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <div className="chip-scroll">
          <div className="chip-row">
            {window.BEER_CATEGORIES.map(c => (
              <button
                key={c.id}
                className={`chip ${cat === c.id ? 'selected' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="meta-strip">
        <span><strong>{list.length}</strong>개 상품</span>
        <span className="meta-spacer" />
        <div className="sort-wrap">
          <button className="sort-button" onClick={() => setSortSheetOpen(v => !v)}>
            {sort}
            <IconChevronDown size={14} />
          </button>
          {/* Desktop popover */}
          <div className={`sort-popover ${sortSheetOpen ? 'open' : ''}`}>
            {sortOptions.map(o => (
              <button
                key={o}
                className={`sort-popover-item ${sort === o ? 'selected' : ''}`}
                onClick={() => { setSort(o); setSortSheetOpen(false); }}
              >
                <span>{o}</span>
                {sort === o && <IconCheck size={14} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop click-outside */}
      {sortSheetOpen && <div className="sort-popover-scrim" onClick={() => setSortSheetOpen(false)} />}

      {/* Mobile bottom sheet */}
      <div className={`bottom-sheet-backdrop ${sortSheetOpen ? 'open' : ''}`} onClick={() => setSortSheetOpen(false)} />
      <div className={`bottom-sheet ${sortSheetOpen ? 'open' : ''}`}>
        <div className="bottom-sheet-handle" />
        <div className="bottom-sheet-title">정렬</div>
        <div className="bottom-sheet-list">
          {sortOptions.map(o => (
            <button
              key={o}
              className={`bottom-sheet-item ${sort === o ? 'selected' : ''}`}
              onClick={() => { setSort(o); setSortSheetOpen(false); }}
            >
              <span>{o}</span>
              {sort === o && <IconCheck size={18} />}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile list (shown via CSS media query) */}
      <div className="m-list">
        {list.map(p => {
          const price = priceFor(p);
          return (
            <div key={p.id} className="m-product-row" onClick={() => onOpenProduct(p)}>
              <div className="m-thumb">
                <BeerBox style={p.style} />
                {p.tags && p.tags[0] && (
                  <div style={{ position: 'absolute', top: 4, left: 4 }}>
                    <span className={`badge ${p.tags[0] === '베스트셀러' ? 'brand' : p.tags[0] === '신상' ? 'info' : p.tags[0] === '품절임박' ? 'critical' : 'neutral'}`} style={{ fontSize: 10, height: 18, padding: '0 6px' }}>
                      {p.tags[0]}
                    </span>
                  </div>
                )}
              </div>
              <div className="m-body">
                <div className="m-meta">{p.seller} · {p.cat} · {p.abv}%</div>
                <div className="m-title">{p.name}</div>
                <div className="m-pricerow">
                  <div>
                    <span className="m-price">{window.formatWon(price)}</span>
                    <span className="price-unit" style={{ fontSize: 11 }}>/병</span>
                  </div>
                  <button
                    className="m-add"
                    onClick={(e) => { e.stopPropagation(); onAddToCart(p); }}
                    aria-label="담기"
                  >
                    <IconPlus size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="product-grid" style={density === 'compact' ? { gridTemplateColumns: 'repeat(auto-fill, minmax(180px,1fr))', gap: 10 } : {}}>
        {list.map(p => {
          const price = priceFor(p);
          const stockLow = p.stock < 60;
          return (
            <div key={p.id} className="product-card" onClick={() => onOpenProduct(p)}>
              <div className="product-thumb">
                <BeerBox style={p.style} />
                <div className="product-stock-tag">
                  {p.tags && p.tags[0] ? (
                    <span className={`badge ${p.tags[0] === '베스트셀러' ? 'brand' : p.tags[0] === '신상' ? 'info' : p.tags[0] === '품절임박' ? 'critical' : 'neutral'}`}>
                      {p.tags[0]}
                    </span>
                  ) : stockLow ? (
                    <span className="badge warning">재고 {p.stock}</span>
                  ) : null}
                </div>
                <button
                  className={`product-save ${saved.has(p.id) ? 'saved' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleSave(p.id); }}
                >
                  {saved.has(p.id) ? <IconHeartFilled size={16} /> : <IconHeart size={16} />}
                </button>
                <div className="product-pkg-tag">
                  {p.pkg || '병'} · ×{p.boxUnit}
                </div>
              </div>
              <div className="product-body">
                <div className="product-meta">
                  <span>{p.seller}</span>
                  <span className="dot" />
                  <span>{p.origin}</span>
                </div>
                <div className="product-name">{p.name}</div>
                <div className="product-specs">
                  <span className="spec">{p.cat}</span>
                  <span className="spec">{p.abv}%</span>
                </div>
                <div className="product-price-block">
                  <div className="price-col">
                    {role === 'buyer_retail' && (
                      <span className="price-was">{window.formatWon(p.wholesalePrice)}</span>
                    )}
                    <span className="price-main">{window.formatWon(price)}<span className="price-unit">/병</span></span>
                  </div>
                  <button
                    className="btn btn-sm btn-neutral"
                    onClick={(e) => { e.stopPropagation(); onAddToCart(p); }}
                  >
                    <IconPlus size={14} /> 담기
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

window.Catalog = Catalog;
