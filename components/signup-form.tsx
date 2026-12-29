"use client";

import { signUpErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthForm from "./auth-form";

async function signUp(form: FormData) {
  const email = String(form.get("email"));
  const password = String(form.get("password"));
  if (password !== form.get("passwordConfirm")) return "비밀번호가 일치하지 않습니다.";

  try {
    const { data, error } = await createClient().auth.signUp({ email, password });
    if (error) return signUpErrorMessage(error.code);
    // 이메일 인증을 사용하면 이미 가입된 이메일도 오류 없이 identities가 빈 사용자로 응답한다.
    if (data.user?.identities?.length === 0) return signUpErrorMessage("user_already_exists");
    return null;
  } catch {
    return signUpErrorMessage();
  }
}

export default function SignupForm() {
  return (
    <AuthForm
      id="signup"
      title="회원가입"
      fields={[
        { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "name@example.com" },
        { name: "password", label: "비밀번호", type: "password", autoComplete: "new-password", placeholder: "비밀번호를 입력하세요" },
        { name: "passwordConfirm", label: "비밀번호 확인", type: "password", autoComplete: "new-password", placeholder: "비밀번호를 다시 입력하세요" },
      ]}
      footer={[{ text: "이미 계정이 있으신가요?", label: "로그인", href: "/login" }]}
      onSubmit={signUp}
    />
  );
}
