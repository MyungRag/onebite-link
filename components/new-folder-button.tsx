"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { addFolder } from "@/lib/local-folders";
import FormField from "./form-field";

export default function NewFolderButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const folderName = name.trim();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!folderName) return;

    try {
      addFolder(folderName);
      dialog.current?.close();
    } catch {
      setError("폴더를 저장하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.");
    }
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="btn-secondary flex h-8 cursor-pointer items-center gap-1 rounded-[6px] px-3 text-sm font-medium leading-none sm:px-4"
      >
        <span aria-hidden="true" className="text-base leading-none">+</span>
        새 폴더
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="new-folder-title"
        closedby="any"
        onClose={() => {
          setName("");
          setError("");
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] backdrop:bg-black/30"
      >
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <h2 id="new-folder-title" className="text-xl font-semibold leading-[1.3]">
            새 폴더
          </h2>
          <FormField label="폴더 이름" htmlFor="folder-name">
            <input
              id="folder-name"
              name="name"
              type="text"
              aria-required="true"
              autoComplete="off"
              placeholder="폴더 이름을 입력하세요"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="input-field min-w-0 rounded-[6px] px-3 py-2 text-base"
            />
          </FormField>
          {error && (
            <p role="alert" className="text-sm text-[var(--error)]">{error}</p>
          )}
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="btn-secondary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!folderName}
              className="btn-primary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
            >
              저장
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
