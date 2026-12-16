import Link from "next/link";

export default function NewLinkButton() {
  return (
    <Link
      href="/new"
      className="btn-primary flex items-center gap-1 rounded-[6px] px-4 py-2 text-sm font-medium leading-none"
    >
      <span aria-hidden="true" className="text-base leading-none">+</span>
      새 링크
    </Link>
  );
}
