"use client";

import { useState } from "react";
import { resetEmailErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthForm from "./auth-form";

async function sendResetLink(form: FormData) {
  try {
    const { error } = await createClient().auth.resetPasswordForEmail(String(form.get("email")), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return error ? resetEmailErrorMessage(error.code) : null;
  } catch {
    return resetEmailErrorMessage();
  }
}

export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* 가입하지 않은 이메일도 오류 없이 응답하므로 발송했다고 단정하지 않는다. */}
      <p role="status" className="text-sm leading-[1.4] text-[var(--text)]">
        {sent && (
          <span className="mb-4 block rounded-[8px] border border-[var(--success)] bg-[var(--surface)] px-4 py-3">
            가입된 이메일이라면 비밀번호 리셋 링크가 발송됩니다. 메일의 링크를 지금 사용 중인
            브라우저에서 열어 주세요.
          </span>
        )}
      </p>
      <AuthForm
        id="forgot-password"
        title="비밀번호 찾기"
        submitLabel="비밀번호 리셋 링크 발송"
        fields={[
          { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "name@example.com" },
        ]}
        footer={[{ text: "비밀번호가 기억나셨나요?", label: "로그인", href: "/login" }]}
        onSubmit={(form) => {
          setSent(false);
          return sendResetLink(form);
        }}
        onSuccess={() => setSent(true)}
      />
    </>
  );
}
