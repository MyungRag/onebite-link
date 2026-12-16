"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarItemProps = {
  label: string;
  href: string;
  icon?: string;
};

export default function SidebarItem({ label, href, icon }: SidebarItemProps) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
        active
          ? "bg-zinc-900 font-semibold text-white"
          : "text-zinc-700 hover:bg-zinc-200"
      }`}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      {label}
    </Link>
  );
}
