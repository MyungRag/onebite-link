import type { Metadata } from "next";
import NewLinkForm from "@/components/new-link-form";
import { folders } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-zinc-900">새 링크</h1>
      <NewLinkForm folders={folders} />
    </section>
  );
}
