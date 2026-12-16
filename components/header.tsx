import Link from "next/link";
import NewLinkButton from "./new-link-button";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-6">
      <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
        한입 링크
      </Link>
      <NewLinkButton />
    </header>
  );
}
