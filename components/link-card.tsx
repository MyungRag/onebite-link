import type { Bookmark } from "@/lib/types";

type LinkCardProps = {
  bookmark: Bookmark;
};

export default function LinkCard({ bookmark }: LinkCardProps) {
  const hostname = new URL(bookmark.url).hostname;

  return (
    <a
      href={bookmark.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-sm font-bold text-zinc-600">
          {bookmark.title.charAt(0)}
        </span>
        <h3 className="truncate font-semibold text-zinc-900">{bookmark.title}</h3>
      </div>
      <p className="line-clamp-2 text-sm text-zinc-600">{bookmark.description}</p>
      <span className="mt-auto truncate text-xs text-zinc-400">{hostname}</span>
    </a>
  );
}
