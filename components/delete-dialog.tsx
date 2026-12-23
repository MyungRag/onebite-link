import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type DeleteDialogProps = {
  kind: "폴더" | "링크";
  name: string;
  children: ReactNode;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
};

export default function DeleteDialog({ kind, name, children, onConfirm, onClose }: DeleteDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const submitting = useRef(false);
  const [deleting, setDeleting] = useState(false);
  const id = useId();
  const [error, setError] = useState("");

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  async function handleDelete() {
    if (submitting.current) return;

    submitting.current = true;
    setDeleting(true);
    setError("");
    try {
      await onConfirm();
      dialog.current?.close();
    } catch {
      submitting.current = false;
      setDeleting(false);
      setError(
        kind === "폴더"
          ? "폴더를 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요."
          : "링크를 삭제하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.",
      );
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      closedby={deleting ? "none" : "any"}
      onCancel={(event) => {
        if (submitting.current) event.preventDefault();
      }}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] backdrop:bg-black/30"
    >
      <h2 id={`${id}-title`} className="text-xl font-semibold leading-[1.3]">
        {kind} 삭제
      </h2>
      <div id={`${id}-description`} className="mt-4 flex flex-col gap-1.5">
        <p className="wrap-anywhere">
          <strong>‘{name}’</strong> {kind}를 삭제할까요?
        </p>
        <div className="text-sm text-[var(--text-sub)]">{children}</div>
      </div>
      {error && (
        <p role="alert" className="mt-4 text-sm text-[var(--error)]">{error}</p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          disabled={deleting}
          onClick={() => dialog.current?.close()}
          className="btn-secondary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          취소
        </button>
        <button
          type="button"
          disabled={deleting}
          onClick={handleDelete}
          className="btn-danger cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
        >
          {deleting ? "삭제 중…" : "삭제"}
        </button>
      </div>
    </dialog>
  );
}
