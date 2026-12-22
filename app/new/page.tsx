import type { Metadata } from "next";
import { Suspense } from "react";
import NewLinkForm from "@/components/new-link-form";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-[30px] font-bold leading-[1.2] text-[var(--text)]">새 링크</h1>
        <p className="text-sm leading-[1.4] text-[var(--text-sub)]">
          저장할 링크 주소를 입력하고 폴더를 골라 주세요.
        </p>
      </div>
      <Suspense fallback={<p role="status">폴더를 불러오는 중입니다.</p>}>
        <NewLinkForm />
      </Suspense>
    </section>
  );
}
