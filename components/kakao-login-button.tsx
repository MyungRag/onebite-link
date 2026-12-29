"use client";

import Image from "next/image";
import { createClient } from "@/utils/supabase/client";

export default function KakaoLoginButton() {
  function handleClick() {
    // 카카오 로그인 화면으로 이동한다. 실패하면 콜백이 로그인 페이지로 돌려보낸다.
    void createClient().auth.signInWithOAuth({
      provider: "kakao",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <button type="button" onClick={handleClick} className="btn-kakao cursor-pointer rounded-[6px]">
      <Image
        src="/kakao_login_large_wide.png"
        alt="카카오 로그인"
        width={600}
        height={90}
        loading="eager"
        className="h-auto w-full"
      />
    </button>
  );
}
