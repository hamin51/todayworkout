import { BarbellIcon } from "@/components/shared/barbell-icon";

type StickerData = {
  title: string;
  date: string;
  volume: number;
  division: string;
  exercises: { name: string; detail: string }[];
};

function StickerMinimal({ data }: { data: StickerData }) {
  return (
    <div className="flex flex-col gap-1.5 items-start">
      <div className="inline-flex items-center gap-[7px] bg-black/55 backdrop-blur-sm rounded-[10px] px-[11px] py-[7px]">
        <BarbellIcon size={20} color="#0066FF" />
        <span className="text-white font-bold text-[15px] tracking-tight">
          총 {data.volume.toLocaleString()}
          <span className="text-[11px] font-semibold opacity-80">kg</span>
        </span>
        <span className="w-px h-3 bg-white/30 flex-shrink-0" />
        <span className="text-white/90 font-semibold text-[12px]">{data.division}</span>
      </div>
      <span className="bg-black/45 text-white/90 text-[10px] font-semibold rounded-[6px] px-[7px] py-[3px] tracking-wide">
        오운완 · {data.date}
      </span>
    </div>
  );
}

function StickerDetail({ data }: { data: StickerData }) {
  return (
    <div className="w-[161px] bg-[rgba(15,17,20,0.62)] backdrop-blur-md rounded-[13px] p-3 border border-white/[0.12]">
      <div className="flex items-center gap-1.5 mb-[9px]">
        <BarbellIcon size={17} color="#0066FF" />
        <span className="text-white font-bold text-[12px] tracking-[0.01em]">오운완</span>
        <span className="text-white/55 text-[10px] font-semibold ml-auto">{data.date}</span>
      </div>
      <p className="text-white/70 text-[10px] font-semibold mb-0.5">{data.title}</p>
      <div className="flex items-baseline gap-1 mb-[10px]">
        <span className="text-white font-extrabold text-[23px] tracking-[-0.02em]">
          {data.volume.toLocaleString()}
        </span>
        <span className="text-white/70 font-bold text-[12px]">kg</span>
      </div>
      <div className="flex flex-col gap-[5px]">
        {data.exercises.slice(0, 3).map((e, i) => (
          <div key={i} className="flex items-center gap-1.5 min-w-0">
            <span className="size-[4px] rounded-full bg-[#0066FF] flex-shrink-0" />
            <span className="text-white/92 text-[11px] font-semibold truncate">{e.name}</span>
            <span className="text-white/60 text-[10px] font-semibold ml-auto flex-shrink-0 tabular-nums">
              {e.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VolumeSticker({
  variant,
  data,
}: {
  variant: "minimal" | "detail";
  data: StickerData;
}) {
  if (variant === "minimal") return <StickerMinimal data={data} />;
  return <StickerDetail data={data} />;
}
