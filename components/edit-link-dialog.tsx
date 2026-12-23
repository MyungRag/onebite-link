import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import type { Bookmark } from "@/lib/types";
import { createClient } from "@/utils/supabase/client";
import { useFolders } from "./folder-provider";
import FolderSelect from "./folder-select";
import FormField from "./form-field";

const noFolder = "none";

type EditLinkDialogProps = {
  bookmark: Bookmark;
  onClose: () => void;
};

export default function EditLinkDialog({ bookmark, onClose }: EditLinkDialogProps) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleInput = useRef<HTMLInputElement>(null);
  const submitting = useRef(false);
  const [saving, setSaving] = useState(false);
  const id = useId();
  const availableFolders = useFolders() ?? [];
  const hasFolder = availableFolders.some((folder) => folder.id === bookmark.folderId);
  const [folderId, setFolderId] = useState(hasFolder ? String(bookmark.folderId) : noFolder);
  const [title, setTitle] = useState(bookmark.title);
  const [description, setDescription] = useState(bookmark.description);
  const [error, setError] = useState("");
  // 폴더가 삭제되어 All에만 남은 링크도 제목과 설명을 수정할 수 있다.
  const options = hasFolder
    ? availableFolders
    : [{ id: noFolder, name: "폴더 없음" }, ...availableFolders];
  const selected = options.find((folder) => String(folder.id) === folderId);
  const selectedFolderId = typeof selected?.id === "number" ? selected.id : bookmark.folderId;
  const cleanTitle = title.trim();
  const cleanDescription = description.trim();
  const changed =
    selectedFolderId !== bookmark.folderId ||
    cleanTitle !== bookmark.title ||
    cleanDescription !== bookmark.description;
  const canSave = selected !== undefined && cleanTitle !== "" && changed;

  useEffect(() => {
    dialog.current?.showModal();
    titleInput.current?.select();
  }, []);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || submitting.current) return;

    submitting.current = true;
    setSaving(true);
    setError("");
    // 수정된 행이 없으면(이미 삭제된 링크 등) single()이 오류를 반환한다.
    const { error } = await createClient()
      .from("links")
      .update({ folder_id: selectedFolderId, title: cleanTitle, description: cleanDescription })
      .eq("id", bookmark.id)
      .select("id")
      .single();
    submitting.current = false;
    setSaving(false);
    if (error) {
      setError("링크를 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      return;
    }
    dialog.current?.close();
    router.refresh();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-heading`}
      closedby={saving ? "none" : "any"}
      onCancel={(event) => {
        if (submitting.current) event.preventDefault();
      }}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-[460px] rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] backdrop:bg-black/30"
    >
      <form onSubmit={handleSubmit}>
        <fieldset disabled={saving} className="flex min-w-0 flex-col gap-4">
          <h2 id={`${id}-heading`} className="text-xl font-semibold leading-[1.3]">
            링크 수정
          </h2>
          <FormField label="폴더" htmlFor={`${id}-folder`}>
            <FolderSelect
              id={`${id}-folder`}
              name="folderId"
              folders={options}
              value={folderId}
              onChange={setFolderId}
            />
          </FormField>
          <FormField label="제목" htmlFor={`${id}-title`}>
            <input
              ref={titleInput}
              id={`${id}-title`}
              name="title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="제목을 입력하세요"
              className="input-field min-w-0 rounded-[6px] px-3 py-2 text-base"
            />
          </FormField>
          <FormField label="설명" htmlFor={`${id}-description`}>
            <textarea
              id={`${id}-description`}
              name="description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="설명을 입력하세요"
              className="input-field min-w-0 resize-y rounded-[6px] px-3 py-2 text-base"
            />
          </FormField>
          {error && <p role="alert" className="text-sm text-[var(--danger)]">{error}</p>}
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
              disabled={!canSave}
              className="btn-primary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
            >
              {saving ? "저장 중…" : "저장"}
            </button>
          </div>
        </fieldset>
      </form>
    </dialog>
  );
}
