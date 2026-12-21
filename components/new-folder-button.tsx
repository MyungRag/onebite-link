"use client";

import { useState } from "react";
import { addFolder } from "@/lib/local-folders";
import FolderNameDialog from "./folder-name-dialog";

export default function NewFolderButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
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
