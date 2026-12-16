import type { Bookmark } from "@/lib/types";
import LinkGrid from "./link-grid";

type LinkSectionProps = {
  title: string;
  bookmarks: Bookmark[];
};

export default function LinkSection({ title, bookmarks }: LinkSectionProps) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline gap-2">
        <h1 className="text-2xl font-bold text-zinc-900">{title}</h1>
        <span className="text-sm text-zinc-500">{bookmarks.length}개의 링크</span>
      </div>
      <LinkGrid bookmarks={bookmarks} />
    </section>
  );
}
