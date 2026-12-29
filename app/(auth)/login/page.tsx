import type { Metadata } from "next";
import { Suspense } from "react";
import LoginErrorToast from "@/components/login-error-toast";
import LoginForm from "@/components/login-form";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <>
      <Suspense>
        <LoginErrorToast />
      </Suspense>
      <LoginForm />
    </>
  );
}
