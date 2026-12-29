"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { signInErrorMessage } from "@/lib/auth-errors";
import Toast from "./toast";

// 소셜 로그인에 실패해 돌아왔을 때 주소의 error에 맞는 메시지를 표시한다.
export default function LoginErrorToast() {
  const router = useRouter();
  const error = useSearchParams().get("error");
  const close = useCallback(() => router.replace("/login"), [router]);

  return error && <Toast message={signInErrorMessage(error)} onClose={close} />;
}
