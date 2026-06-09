"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="flex items-center justify-center -ml-1"
    >
      <ChevronLeft size={22} strokeWidth={2} className="text-black" />
    </button>
  );
}
