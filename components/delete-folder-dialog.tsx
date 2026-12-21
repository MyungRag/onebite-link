import { useEffect, useRef, useState } from "react";

type DeleteFolderDialogProps = {
  name: string;
  onConfirm: () => void;
  onClose: () => void;
};

export default function DeleteFolderDialog({ name, onConfirm, onClose }: DeleteFolderDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function handleDelete() {
    try {
      onConfirm();
    } catch {
      setError("폴더를 삭제하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.");
      return;
    }
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="delete-folder-title"
      aria-describedby="delete-folder-description"
      closedby="any"
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] backdrop:bg-black/30"
    >
      <h2 id="delete-folder-title" className="text-xl font-semibold leading-[1.3]">
        폴더 삭제
      </h2>
      <div id="delete-folder-description" className="mt-4 flex flex-col gap-1.5">
        <p className="wrap-anywhere">
          <strong>‘{name}’</strong> 폴더를 삭제할까요?
        </p>
        <p className="text-sm text-[var(--text-sub)]">
          폴더 안의 링크는 All에서 계속 볼 수 있습니다.
        </p>
      </div>
      {error && (
        <p role="alert" className="mt-4 text-sm text-[var(--error)]">{error}</p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="btn-secondary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          취소
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="btn-danger cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          삭제
        </button>
      </div>
    </dialog>
  );
}
