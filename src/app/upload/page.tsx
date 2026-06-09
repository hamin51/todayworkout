"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { X, Check, ChevronRight, ImageIcon } from "lucide-react";
import { BarbellIcon } from "@/components/shared/barbell-icon";
import { VolumeSticker } from "@/components/shared/volume-sticker";
import { MOCK_FEED } from "@/lib/mock-data";

type StickerType = "detail" | "minimal" | "off";

const STICKER_OPTIONS: { key: StickerType; label: string }[] = [
  { key: "detail", label: "볼륨 카드" },
  { key: "minimal", label: "미니멀" },
  { key: "off", label: "끄기" },
];

export default function UploadPage() {
  const [stickerType, setStickerType] = useState<StickerType>("detail");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [compressed, setCompressed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const post = MOCK_FEED[0];
  const stickerData = {
    title: post.routineTitle,
    date: post.date,
    volume: post.volume,
    division: post.division,
    exercises: post.exercises,
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    // TODO: browser-image-compression 적용 후 WebP 변환
    setTimeout(() => setCompressed(true), 800);
  };

  return (
    <div className="flex flex-col h-dvh max-w-[430px] mx-auto overflow-hidden bg-[#F7F7F8]">
      {/* 상단 바 */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 pt-1 pb-[10px] bg-white border-b border-[rgba(112,115,124,0.14)]">
        <Link href="/feed" className="flex items-center justify-center -ml-0.5">
          <X size={19} strokeWidth={2} className="text-black" />
        </Link>
        <span className="text-[16px] font-bold">오운완 인증</span>
        <span className="text-[15px] font-bold text-[rgba(55,56,60,0.28)]">다음</span>
      </div>

      {/* 스크롤 영역 */}
      <div className="flex-1 overflow-y-auto overscroll-none px-4 py-[14px]">

        {/* 사진 캔버스 미리보기 */}
        <div
          className="relative w-full aspect-square rounded-[18px] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.08),0_4px_8px_rgba(0,0,0,0.04)] cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          {imagePreview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imagePreview}
              alt="업로드 미리보기"
              className="w-full h-full object-cover"
            />
          ) : (
            /* 기본 사진 플레이스홀더 */
            <>
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(145deg, #1B2733 0%, #2E4257 100%)" }}
              />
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
              {/* 사진 추가 안내 */}
              {!imagePreview && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="size-12 rounded-[14px] bg-white/15 flex items-center justify-center">
                    <ImageIcon size={24} className="text-white" strokeWidth={1.5} />
                  </div>
                  <span className="text-white/80 text-[13px] font-semibold">
                    탭해서 사진 선택
                  </span>
                </div>
              )}
            </>
          )}

          {/* 볼륨 스티커 */}
          {stickerType !== "off" && (
            <div className="absolute top-3.5 left-3.5">
              <VolumeSticker variant={stickerType} data={stickerData} />
            </div>
          )}

          {/* 드래그 힌트 */}
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-[5px] bg-black/50 rounded-[8px] px-[9px] py-[6px]">
            <ImageIcon size={13} className="text-white" />
            <span className="text-white text-[11px] font-semibold">
              스티커 드래그로 위치 조정
            </span>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* 압축 상태 카드 */}
        <div className="bg-white rounded-[14px] px-[14px] py-3 mt-3 border border-[rgba(112,115,124,0.22)]">
          <div className="flex items-center gap-2">
            <div
              className={`size-[22px] rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                compressed ? "bg-[#00BF40]" : "bg-[rgba(112,115,124,0.16)]"
              }`}
            >
              <Check size={14} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[13.5px] font-bold flex-1">
              {compressed ? "이미지 압축 완료" : "사진을 선택하면 자동 압축됩니다"}
            </span>
            {compressed && (
              <span className="text-[12.5px] font-semibold text-[rgba(55,56,60,0.61)] tabular-nums">
                4.2MB{" "}
                <span className="text-[rgba(55,56,60,0.28)]">→</span>{" "}
                <strong className="text-[#00BF40]">480KB</strong> · WebP
              </span>
            )}
          </div>
          <div className="mt-[9px] h-[5px] rounded-full bg-[rgba(112,115,124,0.08)] overflow-hidden">
            <div
              className="h-full bg-[#00BF40] rounded-full transition-all duration-500"
              style={{ width: compressed ? "100%" : "0%" }}
            />
          </div>
        </div>

        {/* 스티커 선택 */}
        <div className="mt-[14px]">
          <p className="text-[13px] font-bold text-[rgba(55,56,60,0.61)] mb-2">스티커</p>
          <div className="flex gap-2">
            {STICKER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setStickerType(opt.key)}
                className={`h-[34px] px-[14px] rounded-full text-[13.5px] font-semibold transition-colors ${
                  stickerType === opt.key
                    ? "bg-black text-white border border-black"
                    : "bg-[rgba(112,115,124,0.08)] text-[rgba(46,47,51,0.88)] border border-transparent hover:bg-[rgba(112,115,124,0.14)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 연결된 루틴 */}
        <button className="mt-[14px] w-full bg-white rounded-[14px] px-[14px] py-[13px] border border-[rgba(112,115,124,0.22)] flex items-center gap-[11px] text-left hover:bg-[rgba(0,0,0,0.01)] transition-colors">
          <div className="size-[38px] rounded-[10px] bg-brand-low flex items-center justify-center flex-shrink-0">
            <BarbellIcon size={22} color="#0066FF" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11.5px] font-semibold text-[rgba(55,56,60,0.61)]">오늘의 루틴</p>
            <p className="text-[14.5px] font-bold tracking-[-0.01em] truncate">
              {post.routineTitle} · {post.division} · {post.volume.toLocaleString()}kg
            </p>
          </div>
          <ChevronRight size={15} className="text-[rgba(55,56,60,0.28)] flex-shrink-0" />
        </button>

        <div className="h-2" />
      </div>

      {/* 하단 업로드 버튼 */}
      <div className="flex-shrink-0 px-4 pt-2 pb-3 bg-[#F7F7F8]">
        <button className="w-full h-[54px] rounded-[14px] bg-brand text-white text-[16.5px] font-bold shadow-[0_6px_16px_rgba(0,102,255,0.28)] hover:bg-brand-strong transition-colors active:scale-[0.98]">
          오운완 올리기
        </button>
      </div>
    </div>
  );
}
