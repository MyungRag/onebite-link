"use client";

import { useLocalFolders } from "@/lib/local-folders";
import type { Folder } from "@/lib/types";
import SidebarItem from "./sidebar-item";

type SidebarProps = {
  folders: Folder[];
};

export default function Sidebar({ folders }: SidebarProps) {
  const localFolders = useLocalFolders() ?? [];

  return (
    <aside className="w-60 shrink-0 border-r border-[var(--border)] bg-[var(--bg)] px-2 py-4">
      <nav className="sticky top-16 flex flex-col gap-6">
        <SidebarItem label="All" href="/" icon="🗂️" />
        <div className="flex flex-col gap-1">
          <h2 className="px-3 text-xs font-semibold text-[var(--text-sub)]">폴더</h2>
          <ul className="flex flex-col gap-0.5">
            {[...folders, ...localFolders].map((folder) => (
              <li key={folder.id}>
                <SidebarItem
                  label={folder.name}
                  href={`/folder/${folder.id}`}
                  icon="📁"
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
}
