"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { BarbellIcon } from "@/components/shared/barbell-icon";
import { VolumeSticker } from "@/components/shared/volume-sticker";

const PREVIEW_DATA = {
  title: "가슴 + 삼두 Day 1",
  date: "2025.06.02",
  volume: 8420,
  division: "3분할",
  exercises: [
    { name: "벤치프레스", detail: "80kg × 5 × 5" },
    { name: "인클라인 덤벨프레스", detail: "22kg × 10 × 4" },
    { name: "케이블 플라이", detail: "15kg × 15 × 4" },
  ],
};

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const [loading, setLoading] = useState<"kakao" | "google" | null>(null);
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/feed";
  const authError = searchParams.get("error");

  const signIn = async (provider: "kakao" | "google") => {
    if (loading) return;
    setLoading(provider);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${next}`,
        queryParams:
          provider === "kakao"
            ? { prompt: "select_account" }
            : undefined,
      },
    });
  };

  return (
    <div
      className="relative min-h-dvh max-w-[430px] mx-auto overflow-hidden flex flex-col"
      style={{ background: "#0B1726" }}
    >
      {/* 배경 그라디언트 블롭 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            top: -80, right: -60, width: 320, height: 320,
            background: "radial-gradient(circle, rgba(0,102,255,0.45), transparent 70%)",
            filter: "blur(10px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: 180, left: -90, width: 260, height: 260,
            background: "radial-gradient(circle, rgba(0,174,255,0.22), transparent 70%)",
          }}
        />
      </div>

      {/* 콘텐츠 */}
      <div className="relative flex-1 flex flex-col px-7 pt-16">
        {/* 사진 미리보기 카드 스택 */}
        <div className="flex-1 flex items-center justify-center min-h-0">
          <div className="relative" style={{ width: 230, height: 300 }}>
            {/* 뒤 카드 */}
            <div
              className="absolute overflow-hidden"
              style={{
                top: 30, left: -6, width: 200, height: 250,
                borderRadius: 22,
                transform: "rotate(-7deg)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
                background: "linear-gradient(145deg, #202A33 0%, #34495A 100%)",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <BarbellIcon size={80} color="white" />
              </div>
            </div>

            {/* 앞 카드 */}
            <div
              className="absolute overflow-hidden"
              style={{
                top: 12, left: 34, width: 200, height: 258,
                borderRadius: 22,
                transform: "rotate(5deg)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                background: "linear-gradient(145deg, #1B2733 0%, #2E4257 100%)",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <BarbellIcon size={80} color="white" />
              </div>
              {/* 볼륨 스티커 (scale 0.82) */}
              <div
                className="absolute"
                style={{ top: 12, left: 12, transform: "scale(0.82)", transformOrigin: "top left" }}
              >
                <VolumeSticker variant="minimal" data={PREVIEW_DATA} />
              </div>
            </div>
          </div>
        </div>

        {/* 브랜드 + 카피 */}
        <div className="flex-shrink-0 pb-2">
          <div className="flex items-center gap-[9px] mb-4">
            <BarbellIcon size={34} color="#fff" />
            <span className="text-[26px] font-extrabold text-white tracking-[-0.02em]">
              오운완
            </span>
          </div>
          <p
            className="text-[27px] font-extrabold text-white leading-[1.32] tracking-[-0.03em]"
            style={{ textWrap: "pretty" } as React.CSSProperties}
          >
            오늘 운동 완료.<br />
            검증된 루틴은<br />
            <span style={{ color: "#4F95FF" }}>바로 가져오기.</span>
          </p>
          <p className="text-[14.5px] font-medium text-white/60 leading-[1.5] mt-3">
            볼륨이 박힌 인증샷으로 기록하고,<br />
            남의 루틴을 한 번에 내 캘린더로.
          </p>
        </div>

        {/* 로그인 버튼 */}
        <div className="flex-shrink-0 pt-[22px] pb-8 flex flex-col gap-[10px]">
          {/* 에러 메시지 */}
          {authError && (
            <p className="text-center text-[13px] font-semibold text-red-400 mb-1">
              로그인 중 문제가 발생했어요. 다시 시도해주세요.
            </p>
          )}

          {/* 카카오 */}
          <button
            onClick={() => signIn("kakao")}
            disabled={loading !== null}
            className="h-[54px] rounded-[14px] flex items-center justify-center gap-2 font-bold text-[16px] text-black/88 transition-opacity disabled:opacity-60"
            style={{ background: "#FEE500" }}
          >
            {loading === "kakao" ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 3C5.9 3 2.5 5.6 2.5 8.8c0 2 1.4 3.8 3.5 4.8-.2.6-.6 2.2-.7 2.5 0 .4.2.4.4.3.2-.1 2.3-1.6 3.2-2.2.4 0 .7.1 1.1.1 4.1 0 7.5-2.6 7.5-5.8S14.1 3 10 3z"
                  fill="#000"
                  fillOpacity="0.88"
                />
              </svg>
            )}
            카카오로 시작하기
          </button>

          {/* 구글 */}
          <button
            onClick={() => signIn("google")}
            disabled={loading !== null}
            className="h-[54px] rounded-[14px] bg-white flex items-center justify-center gap-2 font-bold text-[16px] text-black/82 transition-opacity disabled:opacity-60"
            style={{ border: "1px solid rgba(255,255,255,0.18)" }}
          >
            {loading === "google" ? (
              <Loader2 size={20} className="animate-spin text-gray-400" />
            ) : (
              <svg width="19" height="19" viewBox="0 0 18 18">
                <path d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.49h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.63z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 009 18z" fill="#34A853"/>
                <path d="M3.96 10.71a5.41 5.41 0 010-3.42V4.96H.96a9 9 0 000 8.08l3-2.33z" fill="#FBBC05"/>
                <path d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59A9 9 0 009 0 9 9 0 00.96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58z" fill="#EA4335"/>
              </svg>
            )}
            Google로 시작하기
          </button>

          {/* 비회원 */}
          <div className="text-center mt-2">
            <Link
              href="/feed"
              className="text-[14px] font-semibold text-white/55 underline underline-offset-[3px]"
            >
              둘러보기 (비회원)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
