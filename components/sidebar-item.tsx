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
      className="nav-item flex w-full items-center gap-2 rounded-[6px] px-3 py-1.5 text-left text-sm text-[var(--text)]"
    >
      {icon && (
        <span aria-hidden="true" className="w-5 text-center">
          {icon}
        </span>
      )}
      <span className="truncate">{label}</span>
    </Link>
  );
}
