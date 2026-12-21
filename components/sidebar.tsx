"use client";

import { useState } from "react";
import { deleteFolder, renameFolder, useFolders } from "@/lib/local-folders";
import type { Folder } from "@/lib/types";
import DeleteDialog from "./delete-dialog";
import FolderActions, { type FolderAction } from "./folder-actions";
import FolderNameDialog from "./folder-name-dialog";
import SidebarItem from "./sidebar-item";

type SidebarProps = {
  folders: Folder[];
};

type PendingAction = {
  id: number | string;
  type: FolderAction;
};

export default function Sidebar({ folders }: SidebarProps) {
  const availableFolders = useFolders(folders);
  const [pending, setPending] = useState<PendingAction | null>(null);
  const pendingFolder = availableFolders.find((folder) => folder.id === pending?.id);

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
                <FolderActions
                  name={folder.name}
                  onAction={(type) => setPending({ id: folder.id, type })}
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {pendingFolder && pending?.type === "edit" && (
        <FolderNameDialog
          initialName={pendingFolder.name}
          onSave={(name) => renameFolder(pendingFolder.id, name)}
          onClose={() => setPending(null)}
        />
      )}
      {pendingFolder && pending?.type === "delete" && (
        <DeleteDialog
          kind="폴더"
          name={pendingFolder.name}
          onConfirm={() => deleteFolder(pendingFolder.id)}
          onClose={() => setPending(null)}
        >
          폴더 안의 링크는 All에서 계속 볼 수 있습니다.
        </DeleteDialog>
      )}
    </aside>
  );
}
