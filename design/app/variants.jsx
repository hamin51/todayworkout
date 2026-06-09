// ─── Variation studies: feed cards, stickers, dynamic-SEO share previews ───

// ===== FEED CARD VARIANTS (card-only, ~330 wide) =====

// A · Full-bleed (the one used in the live feed)
function CardVariantFull() {
  const p = FEED[0];
  return <div style={{ width: '100%', borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.line}`, background: '#fff' }}><FeedCardFull post={p} /></div>;
}

// B · Compact list row
function CardVariantCompact() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {FEED.map((p, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 16, border: `1px solid ${C.line}`, background: '#fff' }}>
          <div style={{ position: 'relative', width: 92, height: 92, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
            <GymPhoto tone={p.tone}>
              <div style={{ position: 'absolute', bottom: 6, left: 6, background: 'rgba(0,0,0,0.6)', borderRadius: 6, padding: '3px 6px' }}>
                <span style={{ color: '#fff', fontSize: 10, fontWeight: 800 }}>{p.volume.toLocaleString()}<span style={{ fontWeight: 600, opacity: 0.8 }}>kg</span></span>
              </div>
            </GymPhoto>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <Avatar name={p.user} idx={p.idx} size={20} />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: C.ink61, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.user}</span>
              <span style={{ fontSize: 11.5, color: C.ink28, marginLeft: 'auto', flexShrink: 0 }}>{p.ago}</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.routine}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
              <Tag tone="blue">{p.division}</Tag>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 600, color: C.ink61 }}>
                <Icon name="download" size={12} color={C.blue} /><b style={{ color: C.blue }}>{p.takers}</b> 가져감
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// C · Magazine / overlay
function CardVariantMagazine() {
  const p = FEED[1];
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 5', borderRadius: 18, overflow: 'hidden' }}>
      <GymPhoto tone={p.tone} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,18,0.82) 0%, rgba(8,12,18,0.15) 45%, transparent 70%)' }} />
      {/* top row */}
      <div style={{ position: 'absolute', top: 14, left: 14, right: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar name={p.user} idx={p.idx} size={30} />
        <span style={{ color: '#fff', fontSize: 13.5, fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>{p.user}</span>
        <span style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)', color: '#fff', fontSize: 11, fontWeight: 700, borderRadius: 6, padding: '4px 8px' }}>{p.division}</span>
      </div>
      {/* bottom content */}
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 }}>
          <span style={{ color: '#fff', fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', textShadow: '0 1px 6px rgba(0,0,0,0.4)' }}>{p.volume.toLocaleString()}</span>
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: 700 }}>kg</span>
        </div>
        <div style={{ color: '#fff', fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 12 }}>{p.routine}</div>
        <button style={{ width: '100%', height: 44, borderRadius: 12, border: 'none', background: '#fff', color: C.ink,
          fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-sans)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Icon name="download" size={15} color={C.blue} />루틴 가져오기 · {p.takers}
        </button>
      </div>
    </div>
  );
}

// ===== STICKER VARIANTS (over sample photo, ~300 square) =====
function StickerStudy({ variant }) {
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 16, overflow: 'hidden' }}>
      <GymPhoto tone={variant === 'minimal' ? 'f' : 'a'}>
        <div style={{ position: 'absolute', top: 16, left: 16 }}>
          <VolumeSticker variant={variant} scale={1.04} />
        </div>
      </GymPhoto>
    </div>
  );
}

// ===== DYNAMIC SEO / OG SHARE PREVIEWS =====

// KakaoTalk-style link share bubble
function KakaoShareCard() {
  const r = ROUTINE;
  return (
    <div style={{ background: '#B2C7DA', padding: 18, borderRadius: 16, width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <Avatar name="나" idx={4} size={34} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(0,0,0,0.55)', marginBottom: 5 }}>나</div>
          <div style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', maxWidth: 240, boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '40 / 21' }}>
              <GymPhoto tone="a">
                <div style={{ position: 'absolute', top: 9, left: 9 }}><VolumeSticker variant="minimal" scale={0.64} /></div>
              </GymPhoto>
            </div>
            <div style={{ padding: '11px 13px 13px' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, lineHeight: 1.35, letterSpacing: '-0.01em' }}>
                {r.author}님의 오늘자 3분할 루틴 보기
              </div>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.ink61, marginTop: 4, lineHeight: 1.4 }}>
                총 볼륨 8,420kg · 가슴+삼두 · 5종목 · 지금 내 캘린더로 가져오기
              </div>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: C.ink28, marginTop: 8 }}>ouwan.app</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generic OG / browser unfurl card + URL bar demonstrating ?division=3 sync
function OGUnfurlCard() {
  const r = ROUTINE;
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* url with query string */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 42, padding: '0 14px', borderRadius: 12, background: C.fill, border: `1px solid ${C.line}` }}>
        <Icon name="link" size={15} color={C.ink61} />
        <span style={{ fontSize: 13, fontWeight: 600, color: C.ink88, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'var(--font-mono)' }}>
          ouwan.app/routines/<span style={{ color: C.blue }}>a3f9</span>
        </span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5, background: '#fff', borderRadius: 8, padding: '5px 9px', border: `1px solid ${C.line}` }}>
          <Icon name="copy" size={13} color={C.ink61} />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: C.ink88 }}>복사</span>
        </div>
      </div>
      {/* og card */}
      <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.line}`, background: '#fff' }}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: '40 / 21' }}>
          <GymPhoto tone="f">
            <div style={{ position: 'absolute', top: 12, left: 12 }}><VolumeSticker variant="minimal" scale={0.82} /></div>
          </GymPhoto>
        </div>
        <div style={{ padding: '13px 15px 15px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.ink28, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 6 }}>OUWAN.APP</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, lineHeight: 1.32, letterSpacing: '-0.02em' }}>
            {r.author}님의 오늘자 3분할 루틴 보기
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, color: C.ink61, marginTop: 6, lineHeight: 1.5 }}>
            총 볼륨 8,420kg · 가슴+삼두 5종목. 로그인 없이 바로 열람하고, 마음에 들면 내 캘린더로 가져가세요.
          </div>
        </div>
      </div>
      {/* note */}
      <div style={{ display: 'flex', gap: 8, padding: '11px 13px', borderRadius: 12, background: C.blueLow }}>
        <Icon name="refresh" size={15} color={C.blue} style={{ marginTop: 1, flexShrink: 0 }} />
        <span style={{ fontSize: 12.5, fontWeight: 600, color: C.blueStrong, lineHeight: 1.45 }}>
          SSR로 OG 태그를 실시간 생성 — 공유 링크마다 작성자·볼륨·분할이 자동으로 박힙니다.
        </span>
      </div>
    </div>
  );
}

Object.assign(window, {
  CardVariantFull, CardVariantCompact, CardVariantMagazine, StickerStudy, KakaoShareCard, OGUnfurlCard,
});
