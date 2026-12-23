import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import { updateBookmark } from "@/lib/local-bookmarks";
import type { Bookmark } from "@/lib/types";
import { useFolders } from "./folder-provider";
import FolderSelect from "./folder-select";
import FormField from "./form-field";

const noFolder = "none";

type EditLinkDialogProps = {
  bookmark: Bookmark;
  onClose: () => void;
};

export default function EditLinkDialog({ bookmark, onClose }: EditLinkDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleInput = useRef<HTMLInputElement>(null);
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

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    try {
      updateBookmark(bookmark.id, {
        folderId: selectedFolderId,
        title: cleanTitle,
        description: cleanDescription,
      });
      dialog.current?.close();
    } catch {
      setError("링크를 수정하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.");
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-heading`}
      closedby="any"
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-[460px] rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] backdrop:bg-black/30"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            저장
          </button>
        </div>
      </form>
    </dialog>
  );
}
