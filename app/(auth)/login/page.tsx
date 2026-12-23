import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <AuthForm
      id="login"
      title="로그인"
      fields={[
        { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "name@example.com" },
        { name: "password", label: "비밀번호", type: "password", autoComplete: "current-password", placeholder: "비밀번호를 입력하세요" },
      ]}
      footer={{ text: "아직 계정이 없으신가요?", label: "회원가입", href: "/signup" }}
    />
  );
}
