"use client";

import { useState } from "react";
import { deleteFolder, useFolders } from "@/lib/local-folders";
import type { Folder } from "@/lib/types";
import DeleteFolderDialog from "./delete-folder-dialog";
import SidebarItem from "./sidebar-item";

type SidebarProps = {
  folders: Folder[];
};

export default function Sidebar({ folders }: SidebarProps) {
  const availableFolders = useFolders(folders);
  const [pendingId, setPendingId] = useState<number | string | null>(null);
  const pendingFolder = availableFolders.find((folder) => folder.id === pendingId);

  return (
    <aside className="w-60 shrink-0 border-r border-[var(--border)] bg-[var(--bg)] px-2 py-4">
      <nav className="sticky top-16 flex flex-col gap-6">
        <SidebarItem label="All" href="/" icon="🗂️" />
        <div className="flex flex-col gap-1">
          <h2 className="px-3 text-xs font-semibold text-[var(--text-sub)]">폴더</h2>
          <ul className="flex flex-col gap-0.5">
            {availableFolders.map((folder) => (
              <li key={folder.id} className="folder-row relative">
                <SidebarItem
                  label={folder.name}
                  href={`/folder/${folder.id}`}
                  icon="📁"
                />
                <button
                  type="button"
                  aria-label={`${folder.name} 폴더 삭제`}
                  aria-haspopup="dialog"
                  title="폴더 삭제"
                  onClick={() => setPendingId(folder.id)}
                  className="folder-delete absolute top-1/2 right-1 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[6px]"
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18M9 6V3h6v3M5 6l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {pendingFolder && (
        <DeleteFolderDialog
          name={pendingFolder.name}
          onConfirm={() => deleteFolder(pendingFolder.id)}
          onClose={() => setPendingId(null)}
        />
      )}
    </aside>
  );
}
