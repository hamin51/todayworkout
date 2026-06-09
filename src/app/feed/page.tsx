import { Suspense } from "react";
import { Bell, Search } from "lucide-react";
import { BarbellIcon } from "@/components/shared/barbell-icon";
import { BottomNav } from "@/components/shared/bottom-nav";
import { FilterChips } from "@/components/feed/filter-chips";
import { FeedCard } from "@/components/feed/feed-card";
import { MOCK_FEED } from "@/lib/mock-data";

type Props = {
  searchParams: Promise<{ division?: string }>;
};

export default async function FeedPage({ searchParams }: Props) {
  const { division } = await searchParams;

  const posts = division
    ? MOCK_FEED.filter((p) => p.division === division)
    : MOCK_FEED;

  return (
    <div className="flex flex-col h-dvh max-w-[430px] mx-auto overflow-hidden bg-white">
      {/* 상단 바 + 필터 (흰 배경 고정 영역) */}
      <div className="flex-shrink-0 bg-white border-b border-[rgba(112,115,124,0.14)]">
        {/* 로고 + 아이콘 */}
        <div className="flex items-center justify-between px-4 pt-1 pb-2.5">
          <div className="flex items-center gap-[7px]">
            <BarbellIcon size={26} color="black" />
            <span className="text-[21px] font-extrabold tracking-tight">
              오운완
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Search size={22} className="text-black" strokeWidth={1.8} />
            <div className="relative">
              <Bell size={22} className="text-black" strokeWidth={1.8} />
              <div className="absolute -top-0.5 -right-0.5 size-[7px] rounded-full bg-[#FF4242] border-[1.5px] border-white" />
            </div>
          </div>
        </div>

        {/* 필터 칩 */}
        <Suspense fallback={null}>
          <FilterChips />
        </Suspense>
      </div>

      {/* 피드 스크롤 영역 */}
      <main className="flex-1 overflow-y-auto overscroll-none bg-[#F7F7F8]">
        {posts.length > 0 ? (
          <div className="flex flex-col gap-2 pb-2">
            {posts.map((post) => (
              <FeedCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-[rgba(55,56,60,0.61)]">
            <BarbellIcon size={48} color="rgba(55,56,60,0.28)" />
            <p className="text-[15px] font-semibold">해당 분할의 게시물이 없어요</p>
          </div>
        )}
      </main>

      {/* 하단 네비게이션 */}
      <BottomNav />
    </div>
  );
}
