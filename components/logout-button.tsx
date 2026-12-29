"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleLogout() {
    setPending(true);
    setFailed(false);
    try {
      // local은 이 기기의 세션을 먼저 지우므로 서버 요청이 실패해도(error 반환) 로그아웃된다.
      await createClient().auth.signOut({ scope: "local" });
    } catch {
      setPending(false);
      setFailed(true);
      return;
    }
    // 로그인 중에 불러온 페이지가 브라우저 메모리에 남지 않도록 새로 불러온다.
    window.location.replace("/login");
  }

  return (
    <div className="flex shrink-0 flex-col gap-1 border-t border-[var(--border)] pt-4">
      {failed && (
        <p role="alert" className="px-3 py-1.5 text-sm text-[var(--danger)]">
          로그아웃하지 못했습니다. 잠시 후 다시 시도해 주세요.
        </p>
      )}
      <button
        type="button"
        disabled={pending}
        onClick={handleLogout}
        className="nav-item flex w-full cursor-pointer items-center gap-2 rounded-[6px] px-3 py-1.5 text-left text-sm text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span aria-hidden="true" className="w-5 text-center">
          🚪
        </span>
        {pending ? "로그아웃 중…" : "로그아웃"}
      </button>
    </div>
  );
}
