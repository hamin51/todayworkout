@AGENTS.md

# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참고하는 안내 문서입니다.

## 주요 커맨드

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 검사
```

컴포넌트 추가:
```bash
npx shadcn@latest add <컴포넌트명>
```

## 프로젝트 구조

```
src/
  app/
    feed/              # 메인 피드 (무한 스크롤)
    routines/[id]/     # 루틴 상세 — SSR generateMetadata로 OG 태그 생성
    upload/            # 오운완 업로드 (이미지 압축 + 스티커 합성)
    layout.tsx         # QueryProvider 래핑, Pretendard 폰트
    page.tsx           # /feed로 redirect
  components/
    ui/                # Shadcn UI 컴포넌트 (자동 생성)
    feed/              # 피드 카드, 필터 칩 등
    routine/           # 루틴 상세 관련
    upload/            # 업로드 폼, 스티커 미리보기 등
  lib/
    supabase/
      client.ts        # 브라우저 클라이언트 (Client Component용)
      server.ts        # 서버 클라이언트 (Server Component/Route Handler용)
    utils.ts           # Shadcn cn() 유틸리티
  providers/
    query-provider.tsx # TanStack Query 전역 설정
  types/
    index.ts           # Routine, FeedPost, Exercise 타입
  hooks/               # 커스텀 React 훅 (useInfiniteScroll 등)
```

## 기술 스택

- **Next.js 16** — App Router, SSR generateMetadata (OG 태그)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** + **Shadcn UI** (Radix 기반)
- **TanStack Query v5** — 서버 상태, 무한 스크롤
- **Supabase** — PostgreSQL DB, Auth(카카오/구글), Storage(이미지)
- **browser-image-compression** — 클라이언트 사이드 WebP 압축

## 환경 변수

`.env.local.example`을 복사해 `.env.local`을 만들고 Supabase 프로젝트 값을 입력하세요:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Supabase 클라이언트 사용 규칙

- **Server Component / Route Handler** → `import { createClient } from "@/lib/supabase/server"`
- **Client Component** → `import { createClient } from "@/lib/supabase/client"`

## 디자인 토큰

디자인 시안(`design/오운완 시안.html`)의 `C` 객체 기준 색상:

| 용도 | 값 |
|------|-----|
| 주 색상 (파랑) | `#0066FF` |
| 저강조 파랑 배경 | `#EAF2FE` |
| 기본 배경 | `#FFFFFF` |
| 보조 배경 | `#F7F7F8` |
| 성공 초록 | `#00BF40` |
| 카카오 노랑 | `#FEE500` |

잉크 스케일: `#000000` / `rgba(46,47,51,0.88)` / `rgba(55,56,60,0.61)` / `rgba(55,56,60,0.28)`

폰트: Pretendard Variable — globals.css에서 CDN으로 로드, `font-sans` 클래스로 사용.

## 핵심 구현 패턴

### 무한 스크롤 (피드)
Intersection Observer + TanStack Query `useInfiniteQuery`, 10개씩 페이징. `?division=3` 등 필터는 URL 쿼리 스트링과 동기화. 컴포넌트 언마운트 시 옵저버 반드시 해제.

### 이미지 압축 + 스티커 합성 (업로드)
1. `browser-image-compression`으로 WebP 500KB 이하 압축
2. Canvas API로 이미지 위에 볼륨 스티커 합성 (총 kg + 상위 3종목)
3. 합성된 단일 WebP 파일을 Supabase Storage에 업로드

### 루틴 복사 (내 캘린더로 가져오기)
원본 루틴 데이터의 `user_id`를 현재 로그인 유저 ID로 교체한 복사본을 DB에 저장.

## 디자인 시안 실행

```bash
# 디자인 프로토타입은 로컬 HTTP 서버 필요 (CORS)
python -m http.server 8080 --directory design
# → http://localhost:8080/오운완 시안.html
```

## 성능 목표

- 피드 첫 10개 이미지: `<Image priority>` 사용, LCP 2초 이내
- 대량 스크롤 시 Intersection Observer 메모리 누수 없을 것
