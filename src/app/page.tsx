import { redirect } from "next/navigation";

export default async function RootPage() {
  // Supabase 연동 전: 피드로 바로 이동
  // 연동 후: createClient()로 세션 확인 후 /login 또는 /feed 분기
  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    redirect(user ? "/feed" : "/login");
  }

  redirect("/feed");
}
