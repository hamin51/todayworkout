"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X, Download, Dumbbell } from "lucide-react";
import { BottomNav } from "@/components/shared/bottom-nav";
import { UserAvatar } from "@/components/shared/user-avatar";
import { BarbellIcon } from "@/components/shared/barbell-icon";
import { MOCK_FEED, type MockPost } from "@/lib/mock-data";

/* ─── 상수 ─── */
const CATEGORIES = [
  { key: "", label: "전체" },
  { key: "3분할", label: "3분할" },
  { key: "5분할", label: "5분할" },
  { key: "무분할", label: "무분할" },
  { key: "보디빌딩", label: "보디빌딩" },
  { key: "파워리프팅", label: "파워리프팅" },
];

const PHOTO_GRADIENTS: Record<string, [string, string]> = {
  a: ["#1B2733", "#2E4257"],
  b: ["#2A2320", "#46362E"],
  c: ["#1E2A24", "#33473C"],
  d: ["#241F2E", "#3A3050"],
  e: ["#28262B", "#46434C"],
  f: ["#202A33", "#34495A"],
};

/* ─── 컴팩트 카드 ─── */
function SearchCard({ post }: { post: MockPost }) {
  const [c1, c2] = PHOTO_GRADIENTS[post.tone] ?? PHOTO_GRADIENTS.a;

  return (
    <Link
      href={`/routines/${post.routineId}`}
      className="flex gap-3 p-3 rounded-[16px] bg-white border border-[rgba(112,115,124,0.16)] active:scale-[0.99] transition-transform"
    >
      {/* 썸네일 */}
      <div
        className="size-[88px] rounded-[12px] overflow-hidden flex-shrink-0 relative"
        style={{ background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)` }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <BarbellIcon size={60} color="white" />
        </div>
        <div className="absolute bottom-[6px] left-[6px] bg-black/60 rounded-[6px] px-[6px] py-[3px]">
          <span className="text-white text-[10px] font-extrabold tabular-nums">
            {post.volume.toLocaleString()}
            <span className="font-semibold opacity-80">kg</span>
          </span>
        </div>
      </div>

      {/* 정보 */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex items-center gap-1.5 mb-[5px]">
          <UserAvatar name={post.user} idx={post.userIdx} size={20} />
          <span className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)] truncate flex-1">
            {post.user}
          </span>
          <span className="text-[11.5px] text-[rgba(55,56,60,0.28)] flex-shrink-0">
            {post.ago}
          </span>
        </div>
        <p className="text-[15px] font-bold tracking-[-0.01em] truncate mb-1.5">
          {post.routineTitle}
        </p>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center h-[20px] px-[7px] rounded-[5px] text-[11px] font-bold bg-brand-low text-brand flex-shrink-0">
            {post.division}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[rgba(55,56,60,0.61)]">
            <Download size={11} className="text-brand flex-shrink-0" />
            <strong className="text-brand">{post.takers}</strong> 가져감
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── 빈 상태 ─── */
function EmptyState({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <BarbellIcon size={44} color="rgba(55,56,60,0.18)" />
      <p className="text-[15px] font-semibold text-[rgba(55,56,60,0.61)] text-center">
        {query ? `"${query}"에 맞는 루틴이 없어요` : "등록된 루틴이 없어요"}
      </p>
    </div>
  );
}

/* ─── 인기 분할 배너 ─── */
function PopularCategories({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (key: string) => void;
}) {
  const stats = useMemo(() => {
    return CATEGORIES.slice(1).map((c) => ({
      ...c,
      count: MOCK_FEED.filter((p) => p.division === c.key || p.goal === c.key).length,
    }));
  }, []);

  return (
    <div className="px-4 pt-4 pb-1">
      <p className="text-[13px] font-bold text-[rgba(55,56,60,0.61)] mb-2.5 tracking-[0.01em]">
        인기 분할
      </p>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((c) => (
          <button
            key={c.key}
            onClick={() => onSelect(selected === c.key ? "" : c.key)}
            className={`flex flex-col items-start gap-1 p-3 rounded-[14px] border transition-colors ${
              selected === c.key
                ? "bg-brand border-brand"
                : "bg-white border-[rgba(112,115,124,0.16)] hover:bg-[rgba(0,0,0,0.01)]"
            }`}
          >
            <Dumbbell
              size={18}
              strokeWidth={1.8}
              className={selected === c.key ? "text-white" : "text-brand"}
            />
            <span
              className={`text-[13px] font-bold leading-none ${
                selected === c.key ? "text-white" : "text-black"
              }`}
            >
              {c.label}
            </span>
            <span
              className={`text-[11px] font-semibold ${
                selected === c.key ? "text-white/70" : "text-[rgba(55,56,60,0.61)]"
              }`}
            >
              루틴 {c.count}개
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── 메인 페이지 ─── */
export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const isSearching = query.length > 0;

  const results = useMemo(() => {
    return MOCK_FEED.filter((post) => {
      const matchesQuery =
        !query ||
        post.user.includes(query) ||
        post.routineTitle.includes(query) ||
        post.division.includes(query) ||
        post.goal.includes(query) ||
        post.exercises.some((e) => e.name.includes(query));
      const matchesCategory = !category || post.division === category || post.goal === category;
      return matchesQuery && matchesCategory;
    }).sort((a, b) => b.takers - a.takers);
  }, [query, category]);

  return (
    <div className="flex flex-col h-dvh max-w-[430px] mx-auto overflow-hidden bg-[#F7F7F8]">
      {/* 상단 헤더 */}
      <div className="flex-shrink-0 bg-white border-b border-[rgba(112,115,124,0.14)]">
        {/* 검색창 */}
        <div className="px-4 pt-3 pb-2.5">
          <div className="flex items-center gap-2.5 bg-[rgba(112,115,124,0.08)] rounded-[12px] px-3 h-[42px]">
            <Search size={17} className="text-[rgba(55,56,60,0.40)] flex-shrink-0" strokeWidth={2} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="루틴, 종목, 유저 검색"
              className="flex-1 bg-transparent text-[15px] font-medium outline-none placeholder:text-[rgba(55,56,60,0.38)] text-black"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="flex-shrink-0 size-[18px] rounded-full bg-[rgba(55,56,60,0.24)] flex items-center justify-center"
              >
                <X size={11} strokeWidth={2.5} className="text-white" />
              </button>
            )}
          </div>
        </div>

        {/* 카테고리 칩 */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((c) => {
            const active = c.key === category;
            return (
              <button
                key={c.key}
                onClick={() => setCategory(c.key === category ? "" : c.key)}
                className={`flex-shrink-0 h-[34px] px-[14px] rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-black text-white border border-black"
                    : "bg-[rgba(112,115,124,0.08)] text-[rgba(46,47,51,0.88)] border border-transparent"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 콘텐츠 영역 */}
      <main className="flex-1 overflow-y-auto overscroll-none">
        {/* 탐색 뷰: 인기 분할 배너 */}
        {!isSearching && !category && (
          <PopularCategories selected={category} onSelect={setCategory} />
        )}

        {/* 섹션 헤더 */}
        <div className="px-4 pt-4 pb-2 flex items-center justify-between">
          <h2 className="text-[15px] font-bold">
            {isSearching
              ? `"${query}" 검색 결과`
              : category
              ? `${category} 루틴`
              : "🔥 인기 루틴"}
          </h2>
          <span className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)]">
            {results.length}개
          </span>
        </div>

        {/* 카드 목록 */}
        <div className="px-4 pb-4">
          {results.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {results.map((post) => (
                <SearchCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <EmptyState query={query} />
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
