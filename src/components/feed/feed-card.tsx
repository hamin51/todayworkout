import Link from "next/link";
import { MoreHorizontal, Download, Bookmark } from "lucide-react";
import { BarbellIcon } from "@/components/shared/barbell-icon";
import { UserAvatar } from "@/components/shared/user-avatar";
import { VolumeSticker } from "@/components/shared/volume-sticker";
import type { MockPost } from "@/lib/mock-data";

const PHOTO_GRADIENTS: Record<string, [string, string]> = {
  a: ["#1B2733", "#2E4257"],
  b: ["#2A2320", "#46362E"],
  c: ["#1E2A24", "#33473C"],
  d: ["#241F2E", "#3A3050"],
  e: ["#28262B", "#46434C"],
  f: ["#202A33", "#34495A"],
};

export function FeedCard({ post }: { post: MockPost }) {
  const [c1, c2] = PHOTO_GRADIENTS[post.tone] ?? PHOTO_GRADIENTS.a;

  return (
    <div className="bg-white">
      {/* 헤더 */}
      <div className="flex items-center gap-2.5 px-4 pt-3 pb-[10px]">
        <UserAvatar name={post.user} idx={post.userIdx} size={38} />
        <div className="flex-1 min-w-0">
          <span className="text-[14.5px] font-bold text-black block truncate">
            {post.user}
          </span>
          <span className="text-[12px] font-medium text-[rgba(55,56,60,0.61)] mt-0.5 block">
            {post.ago}
          </span>
        </div>
        <span className="inline-flex items-center h-[22px] px-2 rounded-[6px] text-[11.5px] font-bold bg-brand-low text-brand flex-shrink-0">
          {post.division}
        </span>
        <MoreHorizontal size={18} className="text-[rgba(55,56,60,0.28)] flex-shrink-0" />
      </div>

      {/* 사진 + 스티커 */}
      <div
        className="relative w-full aspect-square overflow-hidden"
        style={{ background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)` }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <BarbellIcon size={150} color="white" />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.06), transparent 60%)",
          }}
        />
        <div className="absolute top-3.5 left-3.5">
          <VolumeSticker
            variant="minimal"
            data={{
              title: post.routineTitle,
              date: post.date,
              volume: post.volume,
              division: post.division,
              exercises: post.exercises,
            }}
          />
        </div>
      </div>

      {/* 루틴 바 */}
      <div className="flex items-center gap-3 px-4 pt-[13px] pb-2">
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-bold text-black tracking-tight truncate">
            {post.routineTitle}
          </p>
          <div className="flex items-center gap-1.5 mt-[3px]">
            <Download size={13} className="text-brand flex-shrink-0" />
            <span className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)]">
              <span className="text-brand font-bold">{post.takers}명</span>이 이 루틴 가져감
            </span>
          </div>
        </div>
        <button className="size-[38px] rounded-[10px] bg-[rgba(112,115,124,0.08)] flex items-center justify-center flex-shrink-0">
          <Bookmark size={18} className="text-[rgba(46,47,51,0.88)]" />
        </button>
        <Link
          href={`/routines/${post.routineId}`}
          className="h-[38px] px-4 rounded-[10px] bg-brand text-white text-[13.5px] font-bold flex items-center flex-shrink-0 hover:bg-brand-strong transition-colors whitespace-nowrap"
        >
          루틴 보기
        </Link>
      </div>
    </div>
  );
}
