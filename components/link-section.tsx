"use client";

import { useBookmarks } from "@/lib/local-bookmarks";
import type { Bookmark } from "@/lib/types";
import LinkGrid from "./link-grid";

type LinkSectionProps = {
  title: string;
  bookmarks: Bookmark[];
  folderId?: Bookmark["folderId"];
};

export default function LinkSection({ title, bookmarks: initial, folderId }: LinkSectionProps) {
  const bookmarks = useBookmarks(initial, folderId);

  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <h1 className="wrap-anywhere text-[30px] font-bold leading-[1.2] text-[var(--text)]">{title}</h1>
        <span className="shrink-0 rounded-[4px] bg-[var(--hover-bg)] px-2 py-0.5 text-[13px] text-[var(--text)]">
          {bookmarks.length}개
        </span>
      </div>
      <LinkGrid bookmarks={bookmarks} />
    </section>
  );
}
