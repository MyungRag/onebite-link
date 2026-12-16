import type { Bookmark } from "@/lib/types";

type LinkCardProps = {
  bookmark: Bookmark;
};

export default function LinkCard({ bookmark }: LinkCardProps) {
  const hostname = new URL(bookmark.url).hostname.replace(/^www\./, "");

  return (
    <a
      href={bookmark.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex h-full flex-col gap-3 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--hover-bg)] text-sm font-semibold text-[var(--text)]">
          {bookmark.title.charAt(0)}
        </span>
        <h3 className="truncate text-base font-semibold text-[var(--text)]">
          {bookmark.title}
        </h3>
      </div>
      <p className="line-clamp-2 text-sm leading-[1.4] text-[var(--text-sub)]">
        {bookmark.description}
      </p>
      <span className="mt-auto self-start truncate rounded-[4px] bg-[var(--hover-bg)] px-2 py-0.5 text-[13px] text-[var(--text)]">
        {hostname}
      </span>
    </a>
  );
}
