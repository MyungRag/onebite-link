"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import FolderNameDialog from "./folder-name-dialog";

export default function NewFolderButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function addFolder(name: string) {
    const { error } = await createClient().from("folders").insert({ name });
    if (error) throw error;
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        disabled={open}
        onClick={() => setOpen(true)}
        className="btn-secondary flex h-8 cursor-pointer items-center gap-1 rounded-[6px] px-3 text-sm font-medium leading-none sm:px-4"
      >
        <span aria-hidden="true" className="text-base leading-none">+</span>
        새 폴더
      </button>
      {open && <FolderNameDialog onSave={addFolder} onClose={() => setOpen(false)} />}
    </>
  );
}
