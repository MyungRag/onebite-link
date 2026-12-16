import type { Bookmark } from "@/lib/types";
import LinkCard from "./link-card";

type LinkGridProps = {
  bookmarks: Bookmark[];
};

export default function LinkGrid({ bookmarks }: LinkGridProps) {
  if (bookmarks.length === 0) {
    return (
      <div className="rounded-[8px] border border-dashed border-[var(--border)] py-16 text-center">
        <p className="text-sm leading-[1.4] text-[var(--text-sub)]">
          아직 등록된 링크가 없습니다.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {bookmarks.map((bookmark) => (
        <li key={bookmark.id}>
          <LinkCard bookmark={bookmark} />
        </li>
      ))}
    </ul>
  );
}
