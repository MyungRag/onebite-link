import type { Folder } from "@/lib/types";
import FolderSelect from "./folder-select";
import FormField from "./form-field";
import UrlInput from "./url-input";

type NewLinkFormProps = {
  folders: Folder[];
};

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  return (
    <form className="flex max-w-xl flex-col gap-5 rounded-xl border border-zinc-200 bg-white p-6">
      <FormField label="링크" htmlFor="url">
        <UrlInput id="url" name="url" />
      </FormField>
      <FormField label="폴더" htmlFor="folderId">
        <FolderSelect id="folderId" name="folderId" folders={folders} />
      </FormField>
      <button
        type="submit"
        className="self-end rounded-lg bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
      >
        저장
      </button>
    </form>
  );
}
