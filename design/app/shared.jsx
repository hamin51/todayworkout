// ─── Shared chrome, placeholders, and realistic fixture data for 오운완 ───

const C = {
  blue: '#0066FF', blueStrong: '#005EEB', blueLow: '#EAF2FE',
  ink: '#000000', ink88: 'rgba(46,47,51,0.88)', ink61: 'rgba(55,56,60,0.61)',
  ink28: 'rgba(55,56,60,0.28)', ink16: 'rgba(55,56,60,0.16)',
  line: 'rgba(112,115,124,0.22)', lineSoft: 'rgba(112,115,124,0.14)',
  fill: 'rgba(112,115,124,0.08)', fillStrong: 'rgba(112,115,124,0.14)',
  bg: '#FFFFFF', bgSec: '#F7F7F8',
  green: '#00BF40', kakao: '#FEE500',
};

// Phone status bar (iOS-ish), 390px wide.
function StatusBar({ dark = false }) {
  const col = dark ? '#FFFFFF' : '#000000';
  return (
    <div style={{ height: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
      padding: '0 26px 10px', flexShrink: 0, fontFamily: 'var(--font-sans)' }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: col, letterSpacing: 0.2 }}>9:41</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><rect x="0" y="7" width="3" height="5" rx="1" fill={col}/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill={col}/><rect x="10" y="2" width="3" height="10" rx="1" fill={col}/><rect x="15" y="0" width="3" height="12" rx="1" fill={col} opacity="0.35"/></svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M8.5 2.2c2.3 0 4.4.9 6 2.3.3.3.3.7 0 1l-.9.9c-.3.3-.7.3-1 0-1.1-1-2.5-1.6-4.1-1.6S5.5 5.4 4.4 6.4c-.3.3-.7.3-1 0L2.5 5.5c-.3-.3-.3-.7 0-1 1.6-1.4 3.7-2.3 6-2.3z" fill={col}/><circle cx="8.5" cy="9.6" r="1.6" fill={col}/></svg>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <div style={{ width: 22, height: 11, borderRadius: 3, border: `1px solid ${col}`, opacity: 0.4, position: 'relative', padding: 1.5 }}>
            <div style={{ position: 'absolute', inset: 1.5, width: 14, background: col, borderRadius: 1 }} />
          </div>
          <div style={{ width: 1.5, height: 4, background: col, opacity: 0.4, borderRadius: 1 }} />
        </div>
      </div>
    </div>
  );
}

function HomeIndicator({ dark = false }) {
  return (
    <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <div style={{ width: 134, height: 5, borderRadius: 3, background: dark ? 'rgba(255,255,255,0.9)' : '#000' }} />
    </div>
  );
}

// Full phone screen shell. Children fill between status bar and home indicator.
function Screen({ children, dark = false, bg = '#FFFFFF', statusDark, noHome = false }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      background: bg, fontFamily: 'var(--font-sans)', color: C.ink, overflow: 'hidden' }}>
      <StatusBar dark={statusDark ?? dark} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>{children}</div>
      {!noHome && <HomeIndicator dark={statusDark ?? dark} />}
    </div>
  );
}

// Avatar — initial on a tinted disc, deterministic hue.
const AV_HUES = ['#0066FF', '#FF5E00', '#00BF40', '#6541F2', '#00AEFF', '#E846CD'];
function Avatar({ name, size = 36, idx = 0 }) {
  const hue = AV_HUES[idx % AV_HUES.length];
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: hue, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: size * 0.4, fontFamily: 'var(--font-sans)' }}>{name.slice(0, 1)}</div>
  );
}

// Gym photo placeholder — muted workout-toned gradient + faint barbell.
const PHOTO_TONES = {
  a: ['#1B2733', '#2E4257'], b: ['#2A2320', '#46362E'],
  c: ['#1E2A24', '#33473C'], d: ['#241F2E', '#3A3050'],
  e: ['#28262B', '#46434C'], f: ['#202A33', '#34495A'],
};
function GymPhoto({ tone = 'a', children, style }) {
  const [c1, c2] = PHOTO_TONES[tone] || PHOTO_TONES.a;
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden',
      background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`, ...style }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Barbell size={150} color="#fff" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.06), transparent 60%)' }} />
      {children}
    </div>
  );
}

// ─── The composited "오운완 sticker" — variants: minimal | detail ───
function VolumeSticker({ variant = 'minimal', data = ROUTINE, scale = 1 }) {
  const s = (n) => Math.round(n * scale);
  if (variant === 'minimal') {
    return (
      <div style={{ display: 'inline-flex', flexDirection: 'column', gap: s(6), alignItems: 'flex-start' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: s(7),
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          borderRadius: s(10), padding: `${s(7)}px ${s(11)}px` }}>
          <Barbell size={s(20)} color={C.blue} />
          <span style={{ color: '#fff', fontWeight: 700, fontSize: s(15), letterSpacing: '-0.01em' }}>
            총 {data.volume.toLocaleString()}<span style={{ fontSize: s(11), fontWeight: 600, opacity: 0.8 }}>kg</span>
          </span>
          <span style={{ width: 1, height: s(12), background: 'rgba(255,255,255,0.3)' }} />
          <span style={{ color: 'rgba(255,255,255,0.92)', fontWeight: 600, fontSize: s(12) }}>{data.division}</span>
        </div>
        <span style={{ background: 'rgba(0,0,0,0.45)', color: 'rgba(255,255,255,0.9)', fontSize: s(10),
          fontWeight: 600, borderRadius: s(6), padding: `${s(3)}px ${s(7)}px`, letterSpacing: '0.02em' }}>
          오운완 · {data.date}
        </span>
      </div>
    );
  }
  // detail card
  return (
    <div style={{ width: s(168), background: 'rgba(15,17,20,0.62)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
      borderRadius: s(14), padding: s(13), border: '1px solid rgba(255,255,255,0.12)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: s(6), marginBottom: s(9) }}>
        <Barbell size={s(18)} color={C.blue} />
        <span style={{ color: '#fff', fontWeight: 700, fontSize: s(12.5), letterSpacing: '0.01em' }}>오운완</span>
        <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: s(10), fontWeight: 600, marginLeft: 'auto' }}>{data.date}</span>
      </div>
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: s(10.5), fontWeight: 600, marginBottom: s(2) }}>{data.title}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: s(4), marginBottom: s(10) }}>
        <span style={{ color: '#fff', fontWeight: 800, fontSize: s(24), letterSpacing: '-0.02em' }}>{data.volume.toLocaleString()}</span>
        <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 700, fontSize: s(12) }}>kg</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: s(5) }}>
        {data.exercises.slice(0, 3).map((e, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: s(6) }}>
            <span style={{ width: s(4), height: s(4), borderRadius: '50%', background: C.blue, flexShrink: 0 }} />
            <span style={{ color: 'rgba(255,255,255,0.92)', fontSize: s(11), fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.name}</span>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: s(10.5), fontWeight: 600, marginLeft: 'auto', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{e.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Small pill / chip
function Chip({ children, active = false, color = C.blue, style }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap',
      height: 34, padding: '0 14px', borderRadius: 999, fontSize: 13.5, fontWeight: 600,
      background: active ? C.ink : C.fill, color: active ? '#fff' : C.ink88,
      border: active ? '1px solid #000' : `1px solid transparent`, ...style }}>{children}</span>
  );
}

function Tag({ children, tone = 'neutral' }) {
  const tones = {
    neutral: { bg: C.fill, fg: C.ink88 },
    blue: { bg: C.blueLow, fg: C.blue },
    green: { bg: '#F2FFF6', fg: '#009632' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px',
      borderRadius: 6, fontSize: 11.5, fontWeight: 700, background: t.bg, color: t.fg, letterSpacing: '0.01em' }}>{children}</span>
  );
}

// ─── Fixture data ───
const ROUTINE = {
  title: '가슴 + 삼두 · 3분할 Day 1',
  author: '운동하는세진', authorIdx: 0, handle: '@sejin_lift',
  division: '3분할', goal: '보디빌딩', date: '2025.06.02',
  volume: 8420, sets: 21, minutes: 62, takers: 234,
  exercises: [
    { name: '벤치프레스', detail: '80kg × 5 × 5', sets: 5, weight: 80, reps: 5 },
    { name: '인클라인 덤벨프레스', detail: '22kg × 10 × 4', sets: 4, weight: 22, reps: 10 },
    { name: '케이블 플라이', detail: '15kg × 15 × 4', sets: 4, weight: 15, reps: 15 },
    { name: '딥스', detail: '자중 × 12 × 4', sets: 4, weight: 0, reps: 12 },
    { name: '트라이셉스 푸시다운', detail: '25kg × 12 × 4', sets: 4, weight: 25, reps: 12 },
  ],
};

const FEED = [
  { user: '운동하는세진', idx: 0, ago: '12분 전', tone: 'a', division: '3분할', goal: '보디빌딩',
    routine: '가슴 + 삼두 Day 1', volume: 8420, takers: 234, sticker: 'detail' },
  { user: '3대500가보자', idx: 1, ago: '38분 전', tone: 'f', division: '5분할', goal: '파워리프팅',
    routine: '데드리프트 + 등 Day 3', volume: 11250, takers: 512, sticker: 'minimal' },
  { user: '미라클모닝벤치', idx: 2, ago: '1시간 전', tone: 'c', division: '무분할', goal: '다이어트',
    routine: '전신 서킷 + 유산소', volume: 5180, takers: 88, sticker: 'minimal' },
];

Object.assign(window, {
  C, StatusBar, HomeIndicator, Screen, Avatar, GymPhoto, VolumeSticker, Chip, Tag, ROUTINE, FEED,
});
