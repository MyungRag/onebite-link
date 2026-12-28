"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { signUpErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthForm from "./auth-form";
import Toast from "./toast";

async function signUp(email: string, password: string) {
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
  const router = useRouter();
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  async function handleSubmit(data: FormData) {
    setToast(null);
    const password = String(data.get("password"));
    const error =
      password === data.get("passwordConfirm")
        ? await signUp(String(data.get("email")), password)
        : "비밀번호가 일치하지 않습니다.";
    if (error) {
      setToast({ id: Date.now(), message: error });
      return false;
    }
    router.replace("/");
    return true;
  }

  return (
    <>
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
      <AuthForm
        id="signup"
        title="회원가입"
        fields={[
          { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "name@example.com" },
          { name: "password", label: "비밀번호", type: "password", autoComplete: "new-password", placeholder: "비밀번호를 입력하세요" },
          { name: "passwordConfirm", label: "비밀번호 확인", type: "password", autoComplete: "new-password", placeholder: "비밀번호를 다시 입력하세요" },
        ]}
        footer={{ text: "이미 계정이 있으신가요?", label: "로그인", href: "/login" }}
        onSubmit={handleSubmit}
      />
    </>
  );
}
