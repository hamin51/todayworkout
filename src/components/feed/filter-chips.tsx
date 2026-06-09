"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";

const FILTERS = [
  { key: "", label: "전체" },
  { key: "3분할", label: "3분할" },
  { key: "5분할", label: "5분할" },
  { key: "무분할", label: "무분할" },
  { key: "보디빌딩", label: "보디빌딩" },
  { key: "파워리프팅", label: "파워리프팅" },
];

export function FilterChips() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("division") ?? "";

  const setFilter = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (key) {
      params.set("division", key);
    } else {
      params.delete("division");
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div className="flex gap-2 px-4 pt-0.5 pb-3 overflow-x-auto scrollbar-hide">
      {FILTERS.map((f) => {
        const active = f.key === current;
        return (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`flex-shrink-0 h-[34px] px-[14px] rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
              active
                ? "bg-black text-white border border-black"
                : "bg-[rgba(112,115,124,0.08)] text-[rgba(46,47,51,0.88)] border border-transparent hover:bg-[rgba(112,115,124,0.14)]"
            }`}
          >
            {f.label}
          </button>
        );
      })}
      <button className="flex-shrink-0 size-[34px] rounded-full bg-[rgba(112,115,124,0.08)] flex items-center justify-center hover:bg-[rgba(112,115,124,0.14)] transition-colors">
        <SlidersHorizontal size={15} className="text-[rgba(46,47,51,0.88)]" />
      </button>
    </div>
  );
}
