// ─── Core flow screens for 오운완 (each 390×844) ───

// Shared bottom navigation with center upload FAB
function BottomNav({ active = 'home' }) {
  const items = [
    { key: 'home', label: '홈', icon: 'home', fill: 'homeFill' },
    { key: 'search', label: '탐색', icon: 'search', fill: 'search' },
    { key: 'upload', label: '', icon: 'plus' },
    { key: 'saved', label: '보관함', icon: 'bookmark', fill: 'bookmarkFill' },
    { key: 'me', label: 'MY', icon: 'person', fill: 'personFill' },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      padding: '8px 8px 6px', borderTop: `1px solid ${C.line}`, background: '#fff', flexShrink: 0 }}>
      {items.map((it) => {
        if (it.key === 'upload') {
          return (
            <div key="upload" style={{ width: 52, height: 52, borderRadius: 18, background: C.blue,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(0,102,255,0.32)', marginTop: -6 }}>
              <Icon name="plus" size={26} color="#fff" />
            </div>
          );
        }
        const on = active === it.key;
        return (
          <div key={it.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, width: 56 }}>
            <Icon name={on ? it.fill : it.icon} size={23} color={on ? C.ink : C.ink28} />
            <span style={{ fontSize: 10.5, fontWeight: 600, color: on ? C.ink : C.ink28 }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ============ 1. ONBOARDING / LOGIN ============
function OnboardingScreen() {
  return (
    <Screen dark statusDark bg="#0B1726">
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -60, width: 320, height: 320, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,102,255,0.45), transparent 70%)', filter: 'blur(10px)' }} />
        <div style={{ position: 'absolute', bottom: 180, left: -90, width: 260, height: 260, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,174,255,0.22), transparent 70%)' }} />
      </div>
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', padding: '0 28px' }}>
        {/* preview stack peeking */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', minHeight: 0 }}>
          <div style={{ position: 'relative', width: 230, height: 300 }}>
            <div style={{ position: 'absolute', top: 30, left: -6, width: 200, height: 250, borderRadius: 22, transform: 'rotate(-7deg)', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.45)' }}>
              <GymPhoto tone="f" />
            </div>
            <div style={{ position: 'absolute', top: 12, left: 34, width: 200, height: 258, borderRadius: 22, transform: 'rotate(5deg)', overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)' }}>
              <GymPhoto tone="a">
                <div style={{ position: 'absolute', top: 12, left: 12 }}>
                  <VolumeSticker variant="minimal" scale={0.82} />
                </div>
              </GymPhoto>
            </div>
          </div>
        </div>
        {/* brand + copy */}
        <div style={{ flexShrink: 0, paddingBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 16 }}>
            <Barbell size={34} color="#fff" />
            <span style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>오운완</span>
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, color: '#fff', lineHeight: 1.32, letterSpacing: '-0.03em', textWrap: 'pretty' }}>
            오늘 운동 완료.<br />검증된 루틴은<br /><span style={{ color: '#4F95FF' }}>바로 가져오기.</span>
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 500, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5, marginTop: 12 }}>
            볼륨이 박힌 인증샷으로 기록하고,<br />남의 루틴을 한 번에 내 캘린더로.
          </div>
        </div>
        {/* login buttons */}
        <div style={{ flexShrink: 0, padding: '22px 0 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button style={{ height: 54, borderRadius: 14, border: 'none', background: C.kakao, display: 'flex',
            alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3C5.9 3 2.5 5.6 2.5 8.8c0 2 1.4 3.8 3.5 4.8-.2.6-.6 2.2-.7 2.5 0 .4.2.4.4.3.2-.1 2.3-1.6 3.2-2.2.4 0 .7.1 1.1.1 4.1 0 7.5-2.6 7.5-5.8S14.1 3 10 3z" fill="#000" fillOpacity="0.88"/></svg>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'rgba(0,0,0,0.88)' }}>카카오로 시작하기</span>
          </button>
          <button style={{ height: 54, borderRadius: 14, border: '1px solid rgba(255,255,255,0.18)', background: '#fff', display: 'flex',
            alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>
            <svg width="19" height="19" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.49h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.63z" fill="#4285F4"/><path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 009 18z" fill="#34A853"/><path d="M3.96 10.71a5.41 5.41 0 010-3.42V4.96H.96a9 9 0 000 8.08l3-2.33z" fill="#FBBC05"/><path d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59A9 9 0 009 0 9 9 0 00.96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58z" fill="#EA4335"/></svg>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'rgba(0,0,0,0.82)' }}>Google로 시작하기</span>
          </button>
          <div style={{ textAlign: 'center', marginTop: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.55)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              둘러보기 (비회원)
            </span>
          </div>
        </div>
      </div>
    </Screen>
  );
}

// ============ 2. MAIN FEED ============
function FeedCardFull({ post }) {
  return (
    <div style={{ background: '#fff' }}>
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px 10px' }}>
        <Avatar name={post.user} idx={post.idx} size={38} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.user}</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 500, color: C.ink61, marginTop: 1 }}>{post.ago}</div>
        </div>
        <Tag tone="blue">{post.division}</Tag>
        <Icon name="more" size={18} color={C.ink28} />
      </div>
      {/* photo + sticker */}
      <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1' }}>
        <GymPhoto tone={post.tone}>
          <div style={{ position: 'absolute', top: 14, left: 14 }}>
            <VolumeSticker variant={post.sticker} scale={post.sticker === 'detail' ? 0.92 : 1} data={{ ...ROUTINE, volume: post.volume, division: post.division, title: post.routine }} />
          </div>
        </GymPhoto>
      </div>
      {/* routine bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px 8px' }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.routine}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
            <Icon name="download" size={13} color={C.blue} />
            <span style={{ fontSize: 12.5, fontWeight: 600, color: C.ink61 }}>
              <span style={{ color: C.blue, fontWeight: 700 }}>{post.takers}명</span>이 이 루틴 가져감
            </span>
          </div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: C.fill, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="bookmark" size={18} color={C.ink88} />
        </div>
        <button style={{ height: 38, padding: '0 16px', borderRadius: 10, border: 'none', background: C.blue,
          color: '#fff', fontSize: 13.5, fontWeight: 700, fontFamily: 'var(--font-sans)', cursor: 'pointer' }}>루틴 보기</button>
      </div>
    </div>
  );
}

function FeedScreen() {
  const filters = [
    { label: '전체', active: true }, { label: '3분할' }, { label: '5분할' },
    { label: '무분할' }, { label: '보디빌딩' }, { label: '파워리프팅' },
  ];
  return (
    <Screen>
      {/* top bar */}
      <div style={{ flexShrink: 0, background: '#fff', borderBottom: `1px solid ${C.lineSoft}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 16px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Barbell size={26} color={C.ink} />
            <span style={{ fontSize: 21, fontWeight: 800, letterSpacing: '-0.02em' }}>오운완</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Icon name="search" size={22} color={C.ink} />
            <div style={{ position: 'relative' }}>
              <Icon name="bell" size={22} color={C.ink} />
              <div style={{ position: 'absolute', top: -2, right: -1, width: 7, height: 7, borderRadius: '50%', background: '#FF4242', border: '1.5px solid #fff' }} />
            </div>
          </div>
        </div>
        {/* filter chips */}
        <div style={{ display: 'flex', gap: 8, padding: '2px 16px 12px', overflow: 'hidden' }}>
          {filters.map((f, i) => <Chip key={i} active={f.active}>{f.label}</Chip>)}
          <div style={{ width: 34, height: 34, borderRadius: 999, background: C.fill, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name="image" size={0} />
            <svg width="16" height="16" viewBox="0 0 18.677 18.865" fill="none" style={{ color: C.ink88 }}><path d="M3.245 0h12.187c.548 0 1.019 0 1.386.033.351.031.813.104 1.179.411.46.385.711.965.677 1.564-.027.477-.291.863-.508 1.141-.227.29-.55.633-.925 1.032l-5.002 5.325v6.349c0 .067.005.282-.066.487a1.06 1.06 0 01-.277.448c-.152.155-.345.248-.407.277l-3.061 1.53c-.096.048-.216.108-.325.151-.115.045-.346.124-.627.083a1.06 1.06 0 01-.808-.5 1.2 1.2 0 01-.206-.598c-.011-.116-.011-.25-.01-.358v-7.892L1.436 4.181C1.061 3.782.738 3.439.511 3.149.294 2.871.03 2.485.003 2.008A1.79 1.79 0 01.68.444C1.046.137 1.508.064 1.859.033 2.226 0 2.697 0 3.245 0z" fill="currentColor" fillRule="evenodd"/></svg>
          </div>
        </div>
      </div>
      {/* feed list */}
      <div style={{ flex: 1, overflow: 'hidden', background: C.bgSec }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 8 }}>
          <FeedCardFull post={FEED[0]} />
          <div style={{ background: '#fff', overflow: 'hidden' }}><FeedCardFull post={FEED[1]} /></div>
        </div>
      </div>
      <BottomNav active="home" />
    </Screen>
  );
}

// ============ 3. ROUTINE DETAIL ============
function RoutineDetailScreen() {
  const r = ROUTINE;
  return (
    <Screen>
      {/* top bar */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 14px 10px', background: '#fff' }}>
        <Icon name="chevronLeft" size={22} color={C.ink} />
        <span style={{ fontSize: 16, fontWeight: 700 }}>루틴 상세</span>
        <div style={{ display: 'flex', gap: 16 }}>
          <Icon name="share" size={20} color={C.ink} />
          <Icon name="more" size={20} color={C.ink} />
        </div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {/* author + title */}
          <div style={{ padding: '8px 18px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Avatar name={r.author} idx={r.authorIdx} size={40} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{r.author}</div>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: C.ink61 }}>{r.date} · {r.handle}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}><Tag tone="blue">{r.division}</Tag><Tag>{r.goal}</Tag></div>
            </div>
            <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.3 }}>가슴 + 삼두<br />3분할 Day 1</div>
            {/* summary stats */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {[
                { icon: 'download', big: r.volume.toLocaleString(), unit: 'kg', label: '총 볼륨', hl: true },
                { icon: 'refresh', big: r.sets, unit: '세트', label: '5종목' },
                { icon: 'clock', big: r.minutes, unit: '분', label: '소요시간' },
              ].map((s, i) => (
                <div key={i} style={{ flex: 1, background: s.hl ? C.blueLow : C.fill, borderRadius: 14, padding: '12px 12px' }}>
                  <Icon name={s.icon} size={15} color={s.hl ? C.blue : C.ink61} />
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, marginTop: 7 }}>
                    <span style={{ fontSize: 19, fontWeight: 800, color: s.hl ? C.blue : C.ink, letterSpacing: '-0.02em' }}>{s.big}</span>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: s.hl ? C.blue : C.ink61 }}>{s.unit}</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: C.ink61, marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          {/* exercise list */}
          <div style={{ padding: '0 18px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.ink61, marginBottom: 4, letterSpacing: '0.01em' }}>운동 종목</div>
            {r.exercises.map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: i < r.exercises.length - 1 ? `1px solid ${C.lineSoft}` : 'none' }}>
                <div style={{ width: 26, height: 26, borderRadius: 8, background: C.fill, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: C.ink88, flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>{e.name}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: C.ink61, marginTop: 1, fontVariantNumeric: 'tabular-nums' }}>{e.detail}</div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.ink28, fontVariantNumeric: 'tabular-nums' }}>{e.sets}세트</span>
              </div>
            ))}
          </div>
        </div>
        {/* sticky CTA */}
        <div style={{ flexShrink: 0, padding: '12px 18px 14px', background: '#fff', borderTop: `1px solid ${C.lineSoft}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 9 }}>
            <Icon name="download" size={13} color={C.ink61} />
            <span style={{ fontSize: 12.5, fontWeight: 600, color: C.ink61 }}><b style={{ color: C.ink }}>{r.takers}명</b>이 이 루틴을 가져갔어요</span>
          </div>
          <button style={{ width: '100%', height: 54, borderRadius: 14, border: 'none', background: C.blue, color: '#fff',
            fontSize: 16.5, fontWeight: 700, fontFamily: 'var(--font-sans)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: '0 6px 16px rgba(0,102,255,0.28)' }}>
            <Icon name="calendar" size={19} color="#fff" />내 캘린더로 가져오기
          </button>
        </div>
      </div>
    </Screen>
  );
}

// ============ 4. UPLOAD (compression + sticker compositing) ============
function UploadScreen() {
  return (
    <Screen bg={C.bgSec}>
      {/* top bar */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 16px 10px', background: '#fff', borderBottom: `1px solid ${C.lineSoft}` }}>
        <Icon name="close" size={19} color={C.ink} />
        <span style={{ fontSize: 16, fontWeight: 700 }}>오운완 인증</span>
        <span style={{ fontSize: 15, fontWeight: 700, color: C.ink28 }}>다음</span>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: '14px 16px' }}>
        {/* canvas preview */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 18, overflow: 'hidden', boxShadow: C.line ? '0 1px 4px rgba(0,0,0,0.08),0 4px 8px rgba(0,0,0,0.04)' : 'none' }}>
          <GymPhoto tone="a">
            <div style={{ position: 'absolute', top: 14, left: 14 }}>
              <VolumeSticker variant="detail" scale={0.96} />
            </div>
            {/* draggable hint corner */}
            <div style={{ position: 'absolute', bottom: 12, right: 12, display: 'inline-flex', alignItems: 'center', gap: 5,
              background: 'rgba(0,0,0,0.5)', borderRadius: 8, padding: '6px 9px' }}>
              <Icon name="image" size={13} color="#fff" />
              <span style={{ color: '#fff', fontSize: 11, fontWeight: 600 }}>스티커 드래그로 위치 조정</span>
            </div>
          </GymPhoto>
        </div>
        {/* compression status */}
        <div style={{ background: '#fff', borderRadius: 14, padding: '12px 14px', marginTop: 12, border: `1px solid ${C.line}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name="check" size={14} color="#fff" />
            </div>
            <span style={{ fontSize: 13.5, fontWeight: 700, flex: 1 }}>이미지 압축 완료</span>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: C.ink61, fontVariantNumeric: 'tabular-nums' }}>
              4.2MB <span style={{ color: C.ink28 }}>→</span> <b style={{ color: C.green }}>480KB</b> · WebP
            </span>
          </div>
          <div style={{ marginTop: 9, height: 5, borderRadius: 3, background: C.fill, overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', background: C.green, borderRadius: 3 }} />
          </div>
        </div>
        {/* sticker options */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.ink61, marginBottom: 8 }}>스티커</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Chip active>볼륨 카드</Chip>
            <Chip>미니멀</Chip>
            <Chip>끄기</Chip>
          </div>
        </div>
        {/* linked routine */}
        <div style={{ marginTop: 14, background: '#fff', borderRadius: 14, padding: '13px 14px', border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 11 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: C.blueLow, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Barbell size={22} color={C.blue} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: C.ink61 }}>오늘의 루틴</div>
            <div style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: '-0.01em' }}>가슴 + 삼두 · 3분할 · 8,420kg</div>
          </div>
          <Icon name="chevronRight" size={15} color={C.ink28} />
        </div>
      </div>
      {/* upload CTA */}
      <div style={{ flexShrink: 0, padding: '8px 16px 12px', background: C.bgSec }}>
        <button style={{ width: '100%', height: 54, borderRadius: 14, border: 'none', background: C.blue, color: '#fff',
          fontSize: 16.5, fontWeight: 700, fontFamily: 'var(--font-sans)', cursor: 'pointer', boxShadow: '0 6px 16px rgba(0,102,255,0.28)' }}>
          오운완 올리기
        </button>
      </div>
    </Screen>
  );
}

Object.assign(window, { OnboardingScreen, FeedScreen, RoutineDetailScreen, UploadScreen, BottomNav, FeedCardFull });
