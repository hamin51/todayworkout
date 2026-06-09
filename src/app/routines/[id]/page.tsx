import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Share2, MoreHorizontal, Download, RefreshCw, Clock } from "lucide-react";
import { MOCK_FEED } from "@/lib/mock-data";
import { BackButton } from "@/components/shared/back-button";
import { UserAvatar } from "@/components/shared/user-avatar";
import { TakeRoutineButton } from "@/components/routine/take-routine-button";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = MOCK_FEED.find((p) => p.routineId === id);
  if (!post) return { title: "루틴 | 오운완" };

  const description = `총 볼륨 ${post.volume.toLocaleString()}kg · ${post.division} · ${post.exercises.length}종목 · 지금 내 캘린더로 가져오기`;
  return {
    title: `${post.user}님의 ${post.division} 루틴 | 오운완`,
    description,
    openGraph: {
      title: `${post.user}님의 오늘자 ${post.division} 루틴 보기`,
      description,
      type: "website",
    },
  };
}

export default async function RoutineDetailPage({ params }: Props) {
  const { id } = await params;
  const post = MOCK_FEED.find((p) => p.routineId === id);
  if (!post) notFound();

  const stats = [
    {
      icon: <Download size={15} className="text-brand" />,
      big: post.volume.toLocaleString(),
      unit: "kg",
      label: "총 볼륨",
      highlight: true,
    },
    {
      icon: <RefreshCw size={15} className="text-[rgba(55,56,60,0.61)]" />,
      big: String(post.totalSets),
      unit: "세트",
      label: `${post.exercises.length}종목`,
      highlight: false,
    },
    {
      icon: <Clock size={15} className="text-[rgba(55,56,60,0.61)]" />,
      big: String(post.minutes),
      unit: "분",
      label: "소요시간",
      highlight: false,
    },
  ];

  return (
    <div className="flex flex-col h-dvh max-w-[430px] mx-auto overflow-hidden bg-white">
      {/* 상단 바 */}
      <div className="flex-shrink-0 flex items-center justify-between px-[14px] pt-1 pb-[10px] bg-white">
        <BackButton />
        <span className="text-[16px] font-bold">루틴 상세</span>
        <div className="flex items-center gap-4">
          <Share2 size={20} strokeWidth={1.8} className="text-black" />
          <MoreHorizontal size={20} className="text-black" />
        </div>
      </div>

      {/* 스크롤 영역 */}
      <div className="flex-1 overflow-y-auto overscroll-none">
        {/* 작성자 + 제목 */}
        <div className="px-[18px] pt-2 pb-[14px]">
          <div className="flex items-center gap-2.5 mb-[14px]">
            <UserAvatar name={post.user} idx={post.userIdx} size={40} />
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-black truncate">{post.user}</p>
              <p className="text-[12.5px] font-medium text-[rgba(55,56,60,0.61)] mt-0.5">
                {post.date} · {post.handle}
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="inline-flex items-center h-[22px] px-2 rounded-[6px] text-[11.5px] font-bold bg-brand-low text-brand">
                {post.division}
              </span>
              <span className="inline-flex items-center h-[22px] px-2 rounded-[6px] text-[11.5px] font-bold bg-[rgba(112,115,124,0.08)] text-[rgba(46,47,51,0.88)]">
                {post.goal}
              </span>
            </div>
          </div>

          {/* 루틴 제목 */}
          <h1
            className="text-[23px] font-extrabold leading-[1.3] tracking-[-0.025em]"
            style={{ wordBreak: "keep-all" }}
          >
            {post.routineTitle}
          </h1>

          {/* 통계 카드 3개 */}
          <div className="flex gap-2 mt-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className={`flex-1 rounded-[14px] p-3 ${
                  s.highlight
                    ? "bg-brand-low"
                    : "bg-[rgba(112,115,124,0.08)]"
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
                      s.highlight
                        ? "text-brand"
                        : "text-[rgba(55,56,60,0.61)]"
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

        {/* 운동 종목 리스트 */}
        <div className="px-[18px]">
          <p className="text-[13px] font-bold text-[rgba(55,56,60,0.61)] mb-1 tracking-[0.01em]">
            운동 종목
          </p>
          {post.exercises.map((exercise, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 py-[13px] ${
                i < post.exercises.length - 1
                  ? "border-b border-[rgba(112,115,124,0.14)]"
                  : ""
              }`}
            >
              {/* 순서 번호 */}
              <div className="size-[26px] rounded-[8px] bg-[rgba(112,115,124,0.08)] flex items-center justify-center text-[13px] font-extrabold text-[rgba(46,47,51,0.88)] flex-shrink-0">
                {i + 1}
              </div>
              {/* 종목명 + 세부사항 */}
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-bold tracking-[-0.01em]">
                  {exercise.name}
                </p>
                <p className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)] mt-0.5 tabular-nums">
                  {exercise.detail}
                </p>
              </div>
              {/* 세트 수 */}
              <span className="text-[13px] font-bold text-[rgba(55,56,60,0.28)] tabular-nums flex-shrink-0">
                {exercise.sets}세트
              </span>
            </div>
          ))}
        </div>

        {/* 하단 여백 (CTA 높이만큼) */}
        <div className="h-4" />
      </div>

      {/* 고정 하단 CTA */}
      <div className="flex-shrink-0 px-[18px] pt-3 pb-[14px] bg-white border-t border-[rgba(112,115,124,0.14)]">
        <div className="flex items-center justify-center gap-1.5 mb-[9px]">
          <Download size={13} className="text-[rgba(55,56,60,0.61)]" />
          <span className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)]">
            <strong className="text-black font-bold">{post.takers}명</strong>이 이 루틴을 가져갔어요
          </span>
        </div>
        <TakeRoutineButton routineId={post.routineId} />
      </div>
    </div>
  );
}
