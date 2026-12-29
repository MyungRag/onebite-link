"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import DeleteDialog from "./delete-dialog";
import FolderActions, { type FolderAction } from "./folder-actions";
import FolderNameDialog from "./folder-name-dialog";
import { useFolders } from "./folder-provider";
import LogoutButton from "./logout-button";
import SidebarItem from "./sidebar-item";

type PendingAction = {
  id: number;
  type: FolderAction;
};

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const folders = useFolders();
  const [pending, setPending] = useState<PendingAction | null>(null);
  const pendingFolder = folders?.find((folder) => folder.id === pending?.id);

  async function renameFolder(id: number, name: string) {
    // 수정된 행이 없으면(이미 삭제된 폴더 등) single()이 오류를 반환한다.
    const { error } = await createClient()
      .from("folders")
      .update({ name })
      .eq("id", id)
      .select("id")
      .single();
    if (error) throw error;
    router.refresh();
  }

  async function deleteFolder(id: number) {
    const { error } = await createClient().from("folders").delete().eq("id", id);
    if (error) throw error;
    // 삭제한 폴더를 보고 있었다면 더 이상 없는 페이지이므로 All로 이동한다.
    if (pathname === `/folder/${id}`) router.replace("/");
    router.refresh();
  }

  return (
    <aside className="w-60 shrink-0 border-r border-[var(--border)] bg-[var(--bg)] px-2">
      {/* 본문이나 폴더 목록이 길어도 로그아웃 버튼이 화면 하단에 보이도록 높이를 헤더(48px) 아래 화면에 맞춘다. */}
      <div className="sticky top-12 flex h-[calc(100dvh-48px)] flex-col gap-4 py-4">
        <nav className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
          <SidebarItem label="All" href="/" icon="🗂️" />
          <div className="flex flex-col gap-1">
            <h2 className="px-3 text-xs font-semibold text-[var(--text-sub)]">폴더</h2>
            {!folders && (
              <p role="alert" className="px-3 py-1.5 text-sm text-[var(--danger)]">
                폴더 목록을 불러오지 못했습니다.
              </p>
            )}
            <ul className="flex flex-col gap-0.5">
              {folders?.map((folder) => (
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
        <LogoutButton />
      </div>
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
