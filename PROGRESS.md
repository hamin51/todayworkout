# 오운완 개발 진행 현황

> 마지막 업데이트: 2026-06-04

---

## ✅ 완료된 작업

### 1. 프로젝트 세팅
- [x] Next.js 16 (App Router) + React 19 + TypeScript 초기화
- [x] Tailwind CSS v4 + Shadcn UI (Radix 기반) 세팅
- [x] TanStack Query v5 전역 `QueryProvider` 설정
- [x] Supabase 클라이언트 분리 (`src/lib/supabase/client.ts` · `server.ts`)
- [x] `browser-image-compression` 패키지 설치
- [x] Pretendard Variable 폰트 CDN 적용 (`--font-sans`)
- [x] 디자인 토큰 Tailwind 테마 등록 (`--color-brand`, `--color-brand-low` 등)
- [x] `.env.local.example` 작성
- [x] `CLAUDE.md` 문서화

---

### 2. 공통 컴포넌트
- [x] `BarbellIcon` — 브랜드 로고 SVG
- [x] `UserAvatar` — 컬러 원형 이니셜 아바타
- [x] `VolumeSticker` — 볼륨 스티커 (`minimal` / `detail` 두 변형)
- [x] `BottomNav` — 하단 5탭 네비게이션 (활성 탭 자동 감지, 커스텀 filled SVG 아이콘)
- [x] `BackButton` — `router.back()` 뒤로가기 버튼
- [x] `TakeRoutineButton` — "내 캘린더로 가져오기" CTA (Auth 연동 대기)

---

### 3. 페이지 퍼블리싱

| 페이지 | 경로 | 주요 구현 |
|--------|------|-----------|
| 메인 피드 | `/feed` | 상단 바, 필터 칩 (URL 동기화), 피드 카드 무한 목록, 하단 네비 |
| 루틴 상세 | `/routines/[id]` | SSR `generateMetadata` OG 태그, 작성자·통계·종목 리스트, sticky CTA |
| 업로드 | `/upload` | 사진 미리보기, 스티커 타입 선택 (볼륨 카드/미니멀/끄기), 압축 상태 UI, 루틴 연결 |
| 탐색 | `/search` | 검색창, 카테고리 칩 필터, 인기 분할 그리드, 컴팩트 루틴 카드 |
| 마이페이지 | `/me` | 프로필, 월간 통계, 잔디 캘린더, 내 게시물 그리드, 보관함 리스트 |

---

### 4. 목(Mock) 데이터
- [x] `MOCK_FEED` — 5개 게시물 (운동하는세진, 3대500가보자, 미라클모닝벤치, 헬스왕김철수, 스쿼트여왕)
- [x] 각 게시물에 핸들(`@handle`), 운동 종목, 볼륨, 가져감 수 포함

---

## 🔲 앞으로 할 작업

### Phase 1 — MVP 완성 (우선순위 높음)

#### 인증 (Auth)
- [ ] 온보딩 / 로그인 페이지 (`/`) — 카카오·구글 소셜 버튼 UI
- [ ] Supabase Auth 카카오 로그인 연동
- [ ] Supabase Auth 구글 로그인 연동
- [ ] 로그인 상태에 따른 라우트 보호 (미들웨어 `middleware.ts`)
- [ ] 로그아웃 기능 연결

#### Supabase DB 스키마
- [ ] `users` 테이블 (id, display_name, handle, avatar_url)
- [ ] `routines` 테이블 (id, user_id, title, division, goal, exercises JSON, total_volume, total_sets, duration_minutes)
- [ ] `feed_posts` 테이블 (id, user_id, routine_id, image_url, caption, takers_count)
- [ ] `routine_copies` 테이블 (루틴 복사 이력)
- [ ] `saved_routines` 테이블 (보관함)
- [ ] RLS(Row Level Security) 정책 설정

#### 실데이터 연동
- [ ] 피드 페이지 — Supabase `feed_posts` 조회로 교체
- [ ] 루틴 상세 — Supabase `routines` 조회로 교체 (OG 태그도 실데이터 기반)
- [ ] 탐색 페이지 — Supabase 전체 루틴 조회로 교체
- [ ] 마이페이지 — 로그인 유저의 게시물·보관함·통계 조회

#### 무한 스크롤
- [ ] TanStack Query `useInfiniteQuery` + Intersection Observer 연결
- [ ] 10개씩 페이징 (`range(0, 9)`)
- [ ] 필터(`?division=`) 변경 시 쿼리 리셋
- [ ] 컴포넌트 언마운트 시 옵저버 해제 (메모리 누수 방지)

#### 업로드 기능
- [ ] `browser-image-compression` 실제 압축 적용 (원본 → WebP 500KB 이하)
- [ ] Canvas API 스티커 합성 (이미지 + 볼륨 스티커 → 단일 WebP)
- [ ] 스티커 드래그 위치 조정 (pointerdown 이벤트)
- [ ] Supabase Storage 업로드 후 URL을 `feed_posts`에 저장
- [ ] "다음" 버튼 활성화 조건 (사진 선택 후)

#### 루틴 복사
- [ ] "내 캘린더로 가져오기" — 로그인 여부 확인
- [ ] 비로그인 시 로그인 유도 바텀시트
- [ ] 로그인 시 `routines` 복사본 생성 (`user_id` 교체)
- [ ] `takers_count` 증가 업데이트
- [ ] 성공/실패 토스트 메시지

#### 배포
- [ ] Vercel 프로젝트 연결 및 환경변수 설정
- [ ] `next.config.ts` — Supabase Storage 이미지 도메인 허용
- [ ] 초기 시드 데이터 삽입
- [ ] LCP 2초 이하 검증 (`<Image priority>` 확인)

---

### Phase 2 — 고도화 (MVP 배포 이후)

#### 소셜 기능
- [ ] 피드 게시글 좋아요 토글 (낙관적 업데이트)
- [ ] 댓글 달기 / 댓글 목록

#### 마이페이지 강화
- [ ] 잔디 캘린더 — 실데이터 기반 (Supabase 운동 기록)
- [ ] 월간 총 볼륨 통계 대시보드 (라인 차트)
- [ ] 팔로워/팔로잉 실제 연동

#### 안전 기능
- [ ] 게시글 신고 API
- [ ] 악성 유저 차단 기능

#### 스티커 고도화
- [ ] 다양한 스티커 템플릿 선택 (현재 볼륨 카드/미니멀 2종 → N종)
- [ ] 스티커 색상 테마 선택

#### SEO / 공유
- [ ] `opengraph-image` 동적 생성 (`@vercel/og`)
- [ ] 카카오톡 공유 SDK 연동

---

## 📁 현재 프로젝트 구조

```
src/
  app/
    feed/page.tsx          ✅ 메인 피드
    routines/[id]/page.tsx ✅ 루틴 상세 (SSR OG 태그)
    upload/page.tsx        ✅ 업로드
    search/page.tsx        ✅ 탐색
    me/page.tsx            ✅ 마이페이지
    layout.tsx             ✅ QueryProvider + Pretendard
    page.tsx               ✅ /feed 리다이렉트
  components/
    shared/
      barbell-icon.tsx     ✅
      user-avatar.tsx      ✅
      volume-sticker.tsx   ✅
      bottom-nav.tsx       ✅
      back-button.tsx      ✅
    feed/
      feed-card.tsx        ✅
      filter-chips.tsx     ✅
    routine/
      take-routine-button.tsx ✅
  lib/
    supabase/
      client.ts            ✅ 브라우저 클라이언트
      server.ts            ✅ 서버 클라이언트
    mock-data.ts           ✅ 5개 목 게시물
    utils.ts               ✅ cn() 유틸
  providers/
    query-provider.tsx     ✅ TanStack Query
  types/
    index.ts               ✅ Routine, FeedPost, Exercise
  hooks/                   🔲 useInfiniteScroll 등 (미작성)
```

---

## 🔑 환경변수 (`.env.local` 필요)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
