"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { updatePasswordErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthForm from "./auth-form";

// 메일의 링크로 만든 세션이 있는지 확인한다.
async function hasRecoverySession() {
  // 클라이언트가 초기화되면서 주소의 code를 세션으로 교환하고, 성공하면 주소에서 code를 지운다.
  const { data } = await createClient().auth.getSession();
  // 링크가 잘못됐는데 이미 로그인되어 있으면 그 계정의 비밀번호가 바뀌므로 세션만으로 판단하지 않는다.
  const { searchParams, hash } = new URL(window.location.href);
  const failed = [searchParams, new URLSearchParams(hash.slice(1))].some(
    (params) => params.has("code") || params.has("error") || params.has("error_code"),
  );
  return !failed && data.session !== null;
}

async function updatePassword(form: FormData) {
  const password = String(form.get("password"));
  if (password !== form.get("passwordConfirm")) return "비밀번호가 일치하지 않습니다.";

  try {
    const { error } = await createClient().auth.updateUser({ password });
    return error ? updatePasswordErrorMessage(error.code) : null;
  } catch {
    return updatePasswordErrorMessage();
  }
}

export default function ResetPasswordForm() {
  const [link, setLink] = useState<"checking" | "valid" | "invalid">("checking");

  useEffect(() => {
    let ignore = false;
    hasRecoverySession()
      .catch(() => false)
      .then((valid) => {
        if (!ignore) setLink(valid ? "valid" : "invalid");
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (link === "checking") {
    return (
      <p role="status" className="text-center text-sm text-[var(--text-sub)]">
        리셋 링크를 확인하는 중입니다.
      </p>
    );
  }

  if (link === "invalid") {
    return (
      <div className="flex flex-col gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-[1.4]">
        <h1 className="sr-only">비밀번호 재설정</h1>
        <p role="alert">
          리셋 링크가 만료됐거나 올바르지 않습니다. 링크를 요청한 브라우저에서 열었는지 확인하거나
          링크를 다시 받아 주세요.
        </p>
        <Link href="/forgot-password" className="link-accent font-medium">
          리셋 링크 다시 받기
        </Link>
      </div>
    );
  }

  return (
    <AuthForm
      id="reset-password"
      title="비밀번호 재설정"
      fields={[
        { name: "password", label: "새 비밀번호", type: "password", autoComplete: "new-password", placeholder: "새 비밀번호를 입력하세요" },
        { name: "passwordConfirm", label: "새 비밀번호 확인", type: "password", autoComplete: "new-password", placeholder: "새 비밀번호를 다시 입력하세요" },
      ]}
      onSubmit={updatePassword}
    />
  );
}
