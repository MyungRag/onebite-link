import type { Folder } from "@/lib/types";
import FolderSelect from "./folder-select";
import FormField from "./form-field";
import UrlInput from "./url-input";

type NewLinkFormProps = {
  folders: Folder[];
};

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  return (
    <form className="flex flex-col gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-6">
      <FormField label="링크" htmlFor="url">
        <UrlInput id="url" name="url" />
      </FormField>
      <FormField label="폴더" htmlFor="folderId">
        <FolderSelect id="folderId" name="folderId" folders={folders} />
      </FormField>
      <button
        type="submit"
        className="btn-primary mt-2 self-end rounded-[6px] px-4 py-2 text-sm font-medium"
      >
        저장
      </button>
    </form>
  );
}
