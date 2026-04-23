// Auth screens: Onboarding → Login → Signup → Pending
// Follows beerstacks design system (Pretendard, carrot orange, minimal)

// ────────────────────────────────────────────────────────
// Full-page wrapper (no sidebar)
// ────────────────────────────────────────────────────────
const AuthShell = ({ children }) => (
  <div style={{
    minHeight: '100vh', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    background: 'var(--gray-50)', padding: '24px 16px',
  }}>
    <div style={{ marginBottom: 32, textAlign: 'center' }}>
      <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--carrot-600)' }}>
        beerstacks
      </div>
    </div>
    <div style={{
      width: '100%', maxWidth: 420,
      background: 'var(--bg)', border: '1px solid var(--stroke-subtle)',
      borderRadius: 'var(--r-lg)', padding: '32px 28px',
    }}>
      {children}
    </div>
  </div>
);

const AuthTitle = ({ title, sub }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--fg)' }}>{title}</div>
    {sub && <div style={{ fontSize: 14, color: 'var(--fg-subtle)', marginTop: 6, lineHeight: 1.5 }}>{sub}</div>}
  </div>
);

const Field = ({ label, type = 'text', placeholder, value, onChange, hint }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--fg)', marginBottom: 6 }}>{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      value={value || ''}
      onChange={onChange}
      style={{
        width: '100%', height: 44, padding: '0 14px',
        border: '1px solid var(--stroke-neutral)', borderRadius: 'var(--r)',
        fontSize: 14, background: 'var(--bg)', outline: 'none',
        transition: 'border-color .15s',
        fontFamily: 'var(--font-sans)',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--carrot-600)'}
      onBlur={e => e.target.style.borderColor = 'var(--stroke-neutral)'}
    />
    {hint && <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 4 }}>{hint}</div>}
  </div>
);

// ────────────────────────────────────────────────────────
// 01. Onboarding — role selection
// ────────────────────────────────────────────────────────
const OnboardingScreen = ({ onSelect }) => {
  const [hovered, setHovered] = React.useState(null);
  const roles = [
    {
      id: 'buyer', label: '구매사', icon: '🏪',
      desc: '상품 조회, 주문, 결제, 수령 확인',
      sub: ['도매점', '소매점'],
    },
    {
      id: 'seller', label: '판매사', icon: '🍺',
      desc: '주문 확인, 재고 조회, 정산 확인',
      sub: [],
    },
  ];

  return (
    <AuthShell>
      <AuthTitle
        title="어떤 역할로 시작하시나요?"
        sub="구매사는 모바일 우선, 판매사/관리자는 데스크톱 우선 흐름으로 이동합니다."
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {roles.map(r => (
          <button
            key={r.id}
            onMouseEnter={() => setHovered(r.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect(r.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '18px 20px',
              border: `2px solid ${hovered === r.id ? 'var(--carrot-600)' : 'var(--stroke-subtle)'}`,
              borderRadius: 'var(--r-md)',
              background: hovered === r.id ? 'var(--carrot-100)' : 'var(--bg)',
              cursor: 'pointer', textAlign: 'left',
              transition: 'border-color .12s, background .12s',
            }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: 'var(--gray-100)',
              display: 'grid', placeItems: 'center',
              fontSize: 22, flexShrink: 0,
            }}>{r.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em', color: 'var(--fg)' }}>
                {r.label}
                {r.sub.length > 0 && (
                  <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-subtle)', marginLeft: 8 }}>
                    {r.sub.join(' / ')}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 13, color: 'var(--fg-subtle)', marginTop: 3 }}>{r.desc}</div>
            </div>
            <IconChevronRight size={18} style={{ color: 'var(--fg-subtle)', flexShrink: 0 }} />
          </button>
        ))}
      </div>
      <div style={{ marginTop: 24, textAlign: 'center', fontSize: 13, color: 'var(--fg-subtle)' }}>
        이미 계정이 있으신가요?{' '}
        <button onClick={() => onSelect('login')} style={{ color: 'var(--carrot-600)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
          로그인
        </button>
      </div>
    </AuthShell>
  );
};

// ────────────────────────────────────────────────────────
// 02. Login
// ────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin, onSignup, defaultRole = 'buyer' }) => {
  const [email, setEmail] = React.useState('owner@store.kr');
  const [pw, setPw] = React.useState('••••••••');
  const [role, setRole] = React.useState(defaultRole); // buyer | seller

  return (
    <AuthShell>
      <AuthTitle title="로그인" />
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>계정 유형</div>
        <div className="seg">
          <button className={role === 'buyer' ? 'on' : ''} onClick={() => setRole('buyer')}>구매사</button>
          <button className={role === 'seller' ? 'on' : ''} onClick={() => setRole('seller')}>판매사</button>
          <button className={role === 'admin' ? 'on' : ''} onClick={() => setRole('admin')}>관리자</button>
        </div>
      </div>
      <Field label="이메일" type="email" placeholder="owner@store.kr" value={email} onChange={e => setEmail(e.target.value)} />
      <Field label="비밀번호" type="password" placeholder="비밀번호" value={pw} onChange={e => setPw(e.target.value)} />
      <button
        className="btn btn-primary btn-lg btn-full"
        style={{ marginTop: 8 }}
        onClick={() => onLogin(role)}
      >
        로그인
      </button>
      <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--fg-subtle)' }}>
        계정이 없으신가요?{' '}
        <button onClick={onSignup} style={{ color: 'var(--carrot-600)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
          회원가입 신청
        </button>
      </div>
      {/* Pending state example */}
      <div style={{
        marginTop: 20, padding: '14px 16px',
        background: 'var(--carrot-100)', borderRadius: 'var(--r)',
        fontSize: 13, color: 'var(--carrot-800)',
        display: 'flex', gap: 10, alignItems: 'flex-start',
        borderLeft: '3px solid var(--carrot-600)',
      }}>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 2 }}>심사중</div>
          <div style={{ lineHeight: 1.5 }}>관리자 승인 전에는 상품 조회와 주문 기능이 잠겨 있으며 결과는 이메일/알림톡으로 안내됩니다.</div>
        </div>
      </div>
    </AuthShell>
  );
};

// ────────────────────────────────────────────────────────
// 03. Signup — approval flow
// ────────────────────────────────────────────────────────
const SignupScreen = ({ onSubmit, onBack }) => {
  const [bizType, setBizType] = React.useState('retail');
  const [step, setStep] = React.useState(1); // 1 = form, 2 = submitted
  const [dragging, setDragging] = React.useState(false);
  const [file, setFile] = React.useState(null);

  if (step === 2) {
    return (
      <AuthShell>
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--carrot-100)', margin: '0 auto 20px',
            display: 'grid', placeItems: 'center',
            color: 'var(--carrot-600)',
          }}>
            <IconCheck size={28} strokeWidth={2.5} />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 10 }}>가입 신청 완료</div>
          <div style={{ fontSize: 14, color: 'var(--fg-subtle)', lineHeight: 1.6, marginBottom: 24 }}>
            심사중 상태로 이동합니다.<br />
            주문 기능은 승인 이후 열리며 결과는<br />이메일과 알림톡으로 안내됩니다.
          </div>
          <button className="btn btn-primary btn-lg btn-full" onClick={() => onSubmit()}>
            로그인으로
          </button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fg-muted)', display: 'flex', alignItems: 'center' }}>
          <IconArrowLeft size={18} />
        </button>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.025em' }}>회원가입 신청</div>
          <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 2 }}>승인형 가입 플로우</div>
        </div>
      </div>

      {/* Biz doc upload */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>사업자 등록증 사본 업로드</div>
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); setFile(e.dataTransfer.files[0]); }}
          style={{
            border: `2px dashed ${dragging ? 'var(--carrot-600)' : 'var(--stroke-neutral)'}`,
            borderRadius: 'var(--r-md)',
            padding: '28px 16px',
            textAlign: 'center',
            background: dragging ? 'var(--carrot-100)' : 'var(--gray-50)',
            transition: 'border-color .15s, background .15s',
            cursor: 'pointer',
          }}
          onClick={() => document.getElementById('biz-file').click()}
        >
          <input id="biz-file" type="file" accept=".pdf,.jpg,.png" style={{ display: 'none' }} onChange={e => setFile(e.target.files[0])} />
          {file ? (
            <div style={{ color: 'var(--green-700)', fontWeight: 600, fontSize: 14 }}>
              <IconCheck size={20} style={{ display: 'inline', marginRight: 6 }} />{file.name}
            </div>
          ) : (
            <>
              <div style={{ fontSize: 14, color: 'var(--fg-muted)', fontWeight: 500, marginBottom: 6 }}>파일을 선택하거나 여기에 끌어오세요</div>
              <div style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>PDF, JPG, PNG · 파일 1개</div>
              <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }}
                onClick={e => { e.stopPropagation(); document.getElementById('biz-file').click(); }}>
                파일 선택
              </button>
            </>
          )}
        </div>
        <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 6 }}>심사 시 사업자등록번호와 상호명이 선명하게 보여야 합니다.</div>
      </div>

      <Field label="사업자번호" placeholder="0000000000" />
      <Field label="상호명" placeholder="성수마트" />
      <Field label="담당자명" placeholder="홍길동" />
      <Field label="이메일" type="email" placeholder="owner@store.kr" />
      <Field label="비밀번호" type="password" placeholder="••••••••" />

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>계정 유형</div>
        <div className="seg">
          <button className={bizType === 'wholesale' ? 'on' : ''} onClick={() => setBizType('wholesale')}>도매</button>
          <button className={bizType === 'retail' ? 'on' : ''} onClick={() => setBizType('retail')}>소매</button>
        </div>
      </div>

      <div style={{
        padding: '12px 14px', background: 'var(--gray-50)',
        borderRadius: 'var(--r)', fontSize: 12, color: 'var(--fg-muted)',
        lineHeight: 1.6, marginBottom: 20,
        border: '1px solid var(--stroke-subtle)',
      }}>
        가입 후 심사중 상태로 이동하며 주문 기능은 승인 이후 열립니다.
      </div>

      <button className="btn btn-primary btn-lg btn-full" onClick={() => setStep(2)}>
        가입 신청
      </button>
    </AuthShell>
  );
};

Object.assign(window, { OnboardingScreen, LoginScreen, SignupScreen });
