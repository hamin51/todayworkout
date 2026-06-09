"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Loader2, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function TakeRoutineButton({ routineId }: { routineId: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const router = useRouter();

  const handleClick = async () => {
    if (state !== "idle") return;

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.push(`/login?next=/routines/${routineId}`);
      return;
    }

    setState("loading");
    // TODO: routines 테이블에 user_id 교체한 복사본 INSERT
    //       + feed_posts.takers_count++ 업데이트
    await new Promise((r) => setTimeout(r, 800)); // 임시 딜레이
    setState("done");
    setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading"}
      className="w-full h-[54px] rounded-[14px] bg-brand text-white text-[16.5px] font-bold flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(0,102,255,0.28)] hover:bg-brand-strong transition-colors active:scale-[0.98] disabled:opacity-70"
    >
      {state === "loading" && <Loader2 size={19} className="animate-spin" />}
      {state === "done" && <Check size={19} strokeWidth={2.5} />}
      {state === "idle" && <Calendar size={19} strokeWidth={1.8} />}

      {state === "loading" && "저장 중..."}
      {state === "done" && "내 캘린더에 저장됨"}
      {state === "idle" && "내 캘린더로 가져오기"}
    </button>
  );
}
