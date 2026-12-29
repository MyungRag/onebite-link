import type { Metadata } from "next";
import ForgotPasswordForm from "@/components/forgot-password-form";

export const metadata: Metadata = {
  title: "비밀번호 찾기 | 한입 링크",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
