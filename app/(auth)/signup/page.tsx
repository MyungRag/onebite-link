import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <AuthForm
      id="signup"
      title="회원가입"
      fields={[
        { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "name@example.com" },
        { name: "password", label: "비밀번호", type: "password", autoComplete: "new-password", placeholder: "비밀번호를 입력하세요" },
        { name: "passwordConfirm", label: "비밀번호 확인", type: "password", autoComplete: "new-password", placeholder: "비밀번호를 다시 입력하세요" },
      ]}
      footer={{ text: "이미 계정이 있으신가요?", label: "로그인", href: "/login" }}
    />
  );
}
