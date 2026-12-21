import Link from "next/link";
import NewFolderButton from "./new-folder-button";
import NewLinkButton from "./new-link-button";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-12 shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--bg)]/80 px-4 backdrop-blur-[8px]">
      <Link
        href="/"
        className="flex items-center gap-2 text-base font-semibold text-[var(--text)]"
      >
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--text)] text-xs font-bold text-[var(--surface)]"
        >
          한
        </span>
        한입 링크
      </Link>
      <div className="flex items-center gap-2">
        <NewFolderButton />
        <NewLinkButton />
      </div>
    </header>
  );
}
