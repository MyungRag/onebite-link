import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import FormField from "./form-field";

type FolderNameDialogProps = {
  initialName?: string;
  onSave: (name: string) => void | Promise<void>;
  onClose: () => void;
};

export default function FolderNameDialog({ initialName, onSave, onClose }: FolderNameDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const submitting = useRef(false);
  const [saving, setSaving] = useState(false);
  const inputId = useId();
  const [name, setName] = useState(initialName ?? "");
  const [error, setError] = useState("");
  const folderName = name.trim();
  const isNew = initialName === undefined;
  const canSave = folderName !== "" && folderName !== initialName;

  useEffect(() => {
    dialog.current?.showModal();
    input.current?.select();
  }, []);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || submitting.current) return;

    submitting.current = true;
    setSaving(true);
    setError("");
    try {
      await onSave(folderName);
      dialog.current?.close();
    } catch {
      submitting.current = false;
      setSaving(false);
      setError("폴더를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${inputId}-title`}
      closedby={saving ? "none" : isNew ? "closerequest" : "any"}
      onCancel={(event) => {
        if (submitting.current) event.preventDefault();
      }}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] backdrop:bg-black/30"
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <h2 id={`${inputId}-title`} className="text-xl font-semibold leading-[1.3]">
          {isNew ? "새 폴더" : "폴더 이름 수정"}
        </h2>
        <FormField label="폴더 이름" htmlFor={inputId}>
          <input
            ref={input}
            id={inputId}
            name="name"
            type="text"
            disabled={saving}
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
            disabled={saving}
            onClick={() => dialog.current?.close()}
            className="btn-secondary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!canSave || saving}
            className="btn-primary cursor-pointer rounded-[6px] px-4 py-2 text-sm font-medium"
          >
            {saving ? "저장 중…" : "저장"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
