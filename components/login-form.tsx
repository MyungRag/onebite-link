"use client";

import { signInErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthForm from "./auth-form";
import KakaoLoginButton from "./kakao-login-button";

async function signIn(form: FormData) {
  try {
    const { error } = await createClient().auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    return error ? signInErrorMessage(error.code) : null;
  } catch {
    return signInErrorMessage();
  }
}

export default function LoginForm() {
  return (
    <AuthForm
      id="login"
      title="로그인"
      fields={[
        { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "name@example.com" },
        { name: "password", label: "비밀번호", type: "password", autoComplete: "current-password", placeholder: "비밀번호를 입력하세요" },
      ]}
      footer={[
        { text: "비밀번호를 잊으셨나요?", label: "비밀번호 찾기", href: "/forgot-password" },
        { text: "아직 계정이 없으신가요?", label: "회원가입", href: "/signup" },
      ]}
      onSubmit={signIn}
    >
      <KakaoLoginButton />
    </AuthForm>
  );
}
