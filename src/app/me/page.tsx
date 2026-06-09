"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings, Grid3X3, Bookmark, Download, ChevronRight, Flame } from "lucide-react";
import { BottomNav } from "@/components/shared/bottom-nav";
import { UserAvatar } from "@/components/shared/user-avatar";
import { BarbellIcon } from "@/components/shared/barbell-icon";
import { createClient } from "@/lib/supabase/client";
import { MOCK_FEED } from "@/lib/mock-data";

/* ─── 목 유저 데이터 ─── */
const MY_USER = {
  name: "운동하는세진",
  handle: "@sejin_lift",
  idx: 0,
  bio: "매일 운동, 꾸준히 성장 💪 3분할 보디빌더",
  followers: 1284,
  following: 237,
  routines: 12,
};

/* ─── 6월 운동 기록 (mock) ─── */
const WORKOUT_DAYS = new Set([2,3,5,7,9,10,12,14,16,17,19,21,22,24,26,28,30]);
const MONTHLY_VOLUME = 142_450;
const STREAK = 5;
const YEAR = 2025;
const MONTH = 6;

/* ─── 포토 그라디언트 ─── */
const PHOTO_GRADIENTS: Record<string, [string, string]> = {
  a: ["#1B2733","#2E4257"], b: ["#2A2320","#46362E"],
  c: ["#1E2A24","#33473C"], d: ["#241F2E","#3A3050"],
  e: ["#28262B","#46434C"], f: ["#202A33","#34495A"],
};

/* ─── 월간 잔디 캘린더 ─── */
function ActivityCalendar() {
  const today = 4; // 표시용 "오늘"
  const firstDayOfWeek = new Date(YEAR, MONTH - 1, 1).getDay(); // 0=Sun
  const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1; // Mon-first
  const daysInMonth = new Date(YEAR, MONTH, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div>
      <div className="grid grid-cols-7 mb-1.5">
        {["월","화","수","목","금","토","일"].map((d) => (
          <p key={d} className="text-center text-[11px] font-semibold text-[rgba(55,56,60,0.38)]">
            {d}
          </p>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-[4px]">
        {cells.map((day, i) => {
          if (!day) return <div key={i} className="aspect-square" />;
          const isWorkout = WORKOUT_DAYS.has(day);
          const isToday = day === today;
          return (
            <div
              key={i}
              className={`aspect-square rounded-[6px] transition-colors ${
                isWorkout
                  ? "bg-[#00BF40]"
                  : isToday
                  ? "bg-[rgba(0,102,255,0.12)] ring-1 ring-inset ring-brand"
                  : "bg-[rgba(112,115,124,0.08)]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ─── 내 게시물 그리드 ─── */
function PostsGrid() {
  return (
    <div className="grid grid-cols-3 gap-0.5">
      {MOCK_FEED.map((post) => {
        const [c1, c2] = PHOTO_GRADIENTS[post.tone] ?? PHOTO_GRADIENTS.a;
        return (
          <Link
            key={post.id}
            href={`/routines/${post.routineId}`}
            className="aspect-square relative overflow-hidden"
            style={{ background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)` }}
          >
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <BarbellIcon size={40} color="white" />
            </div>
            <div className="absolute bottom-1.5 left-1.5 bg-black/60 rounded-[5px] px-1.5 py-[2px]">
              <span className="text-white text-[9px] font-extrabold tabular-nums">
                {post.volume.toLocaleString()}kg
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/* ─── 보관함 리스트 ─── */
function SavedList() {
  return (
    <div className="flex flex-col divide-y divide-[rgba(112,115,124,0.1)]">
      {MOCK_FEED.slice(1).map((post) => (
        <Link
          key={post.id}
          href={`/routines/${post.routineId}`}
          className="flex items-center gap-3 px-4 py-3"
        >
          <div className="flex-1 min-w-0">
            <p className="text-[14.5px] font-bold truncate">{post.routineTitle}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[11px] font-bold text-brand bg-brand-low px-1.5 py-[2px] rounded-[4px]">
                {post.division}
              </span>
              <span className="text-[12px] font-semibold text-[rgba(55,56,60,0.61)]">
                {post.user}
              </span>
              <span className="text-[12px] font-semibold text-[rgba(55,56,60,0.61)] ml-auto flex-shrink-0 flex items-center gap-0.5">
                <Download size={11} className="text-brand" />
                {post.takers}
              </span>
            </div>
          </div>
          <ChevronRight size={15} className="text-[rgba(55,56,60,0.28)] flex-shrink-0" />
        </Link>
      ))}
    </div>
  );
}

/* ─── 메인 페이지 ─── */
export default function MyPage() {
  const [tab, setTab] = useState<"posts" | "saved">("posts");
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="flex flex-col h-dvh max-w-[430px] mx-auto overflow-hidden bg-[#F7F7F8]">
      {/* 상단 바 */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 pt-1 pb-[10px] bg-white border-b border-[rgba(112,115,124,0.14)]">
        <span className="text-[18px] font-extrabold tracking-tight">마이페이지</span>
        <button className="flex items-center justify-center">
          <Settings size={22} strokeWidth={1.8} className="text-black" />
        </button>
      </div>

      {/* 스크롤 영역 */}
      <main className="flex-1 overflow-y-auto overscroll-none">

        {/* 프로필 카드 */}
        <div className="bg-white px-5 pt-5 pb-4">
          <div className="flex items-center gap-4">
            <UserAvatar name={MY_USER.name} idx={MY_USER.idx} size={72} />
            <div className="flex-1 min-w-0">
              <p className="text-[18px] font-extrabold tracking-tight">{MY_USER.name}</p>
              <p className="text-[13px] font-medium text-[rgba(55,56,60,0.61)] mt-0.5">
                {MY_USER.handle}
              </p>
            </div>
          </div>
          <p className="text-[13.5px] font-medium text-[rgba(46,47,51,0.88)] mt-3 leading-[1.5]">
            {MY_USER.bio}
          </p>
          {/* 팔로워/팔로잉/루틴 */}
          <div className="flex gap-5 mt-3.5">
            {[
              { label: "팔로워", value: MY_USER.followers.toLocaleString() },
              { label: "팔로잉", value: MY_USER.following.toLocaleString() },
              { label: "루틴", value: MY_USER.routines },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-0.5">
                <span className="text-[17px] font-extrabold tracking-tight">{s.value}</span>
                <span className="text-[11.5px] font-semibold text-[rgba(55,56,60,0.61)]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          {/* 프로필 수정 버튼 */}
          <button className="mt-4 w-full h-[38px] rounded-[10px] bg-[rgba(112,115,124,0.08)] text-[14px] font-bold text-black hover:bg-[rgba(112,115,124,0.14)] transition-colors">
            프로필 수정
          </button>
        </div>

        <div className="h-2" />

        {/* 이번달 통계 */}
        <div className="bg-white px-5 py-4">
          <p className="text-[13px] font-bold text-[rgba(55,56,60,0.61)] mb-3 tracking-[0.01em]">
            {YEAR}년 {MONTH}월 통계
          </p>
          <div className="flex gap-2">
            {[
              {
                icon: <BarbellIcon size={14} color="#0066FF" />,
                big: (MONTHLY_VOLUME / 1000).toFixed(1),
                unit: "t",
                label: "이번달 볼륨",
                highlight: true,
              },
              {
                icon: <Flame size={14} className="text-[rgba(55,56,60,0.61)]" strokeWidth={1.8} />,
                big: String(STREAK),
                unit: "일",
                label: "연속 운동",
                highlight: false,
              },
              {
                icon: <BarbellIcon size={14} color="rgba(55,56,60,0.61)" />,
                big: String(WORKOUT_DAYS.size),
                unit: "회",
                label: "이번달 운동",
                highlight: false,
              },
            ].map((s, i) => (
              <div
                key={i}
                className={`flex-1 rounded-[14px] p-3 ${
                  s.highlight ? "bg-brand-low" : "bg-[rgba(112,115,124,0.08)]"
                }`}
              >
                {s.icon}
                <div className="flex items-baseline gap-0.5 mt-[7px]">
                  <span
                    className={`text-[19px] font-extrabold tracking-[-0.02em] ${
                      s.highlight ? "text-brand" : "text-black"
                    }`}
                  >
                    {s.big}
                  </span>
                  <span
                    className={`text-[11.5px] font-bold ${
                      s.highlight ? "text-brand" : "text-[rgba(55,56,60,0.61)]"
                    }`}
                  >
                    {s.unit}
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-[rgba(55,56,60,0.61)] mt-0.5">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-2" />

        {/* 운동 잔디 캘린더 */}
        <div className="bg-white px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-bold text-[rgba(55,56,60,0.61)] tracking-[0.01em]">
              {YEAR}년 {MONTH}월 운동 기록
            </p>
            <div className="flex items-center gap-1">
              <div className="size-[10px] rounded-[3px] bg-[#00BF40]" />
              <span className="text-[11px] font-semibold text-[rgba(55,56,60,0.61)]">운동 완료</span>
            </div>
          </div>
          <ActivityCalendar />
          <div className="mt-3 flex items-center gap-1.5">
            <Flame size={14} className="text-[#FF5E00]" />
            <span className="text-[13px] font-bold text-black">
              {WORKOUT_DAYS.size}일 운동 완료
            </span>
            <span className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)]">
              · {STREAK}일 연속 중
            </span>
          </div>
        </div>

        <div className="h-2" />

        {/* 내 게시물 / 보관함 탭 */}
        <div className="bg-white">
          <div className="flex border-b border-[rgba(112,115,124,0.14)]">
            {[
              { key: "posts" as const, label: "내 게시물", Icon: Grid3X3 },
              { key: "saved" as const, label: "보관함", Icon: Bookmark },
            ].map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex-1 flex items-center justify-center gap-1.5 h-[46px] text-[14px] font-bold transition-colors border-b-2 ${
                  tab === key
                    ? "text-black border-black"
                    : "text-[rgba(55,56,60,0.40)] border-transparent"
                }`}
              >
                <Icon size={16} strokeWidth={tab === key ? 2.2 : 1.8} />
                {label}
              </button>
            ))}
          </div>
          {tab === "posts" ? <PostsGrid /> : <SavedList />}
        </div>

        {/* 로그아웃 */}
        <div className="px-4 py-5">
          <button
            onClick={handleLogout}
            className="w-full h-[46px] rounded-[12px] bg-white border border-[rgba(112,115,124,0.22)] text-[14px] font-bold text-[rgba(55,56,60,0.61)] hover:bg-[rgba(0,0,0,0.01)] transition-colors"
          >
            로그아웃
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
