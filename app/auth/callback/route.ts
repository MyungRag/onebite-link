import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 카카오 로그인을 마치면 Supabase가 이 주소로 code나 error를 전달한다.
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    redirect(error ? "/login?error=kakao_failed" : "/");
  }

  if (searchParams.get("error_code") === "user_banned") redirect("/login?error=user_banned");
  const cancelled = searchParams.get("error") === "access_denied";
  redirect(`/login?error=${cancelled ? "kakao_cancelled" : "kakao_failed"}`);
}
