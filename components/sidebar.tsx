import type { Folder } from "@/lib/types";
import SidebarItem from "./sidebar-item";

type SidebarProps = {
  folders: Folder[];
};

export default function Sidebar({ folders }: SidebarProps) {
  return (
    <aside className="w-56 shrink-0 border-r border-zinc-200 bg-zinc-50 p-4">
      <nav className="flex flex-col gap-4">
        <SidebarItem label="All" href="/" />
        <div className="flex flex-col gap-1">
          <h2 className="px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            폴더
          </h2>
          <ul className="flex flex-col gap-1">
            {folders.map((folder) => (
              <li key={folder.id}>
                <SidebarItem
                  label={folder.name}
                  href={`/folder/${folder.id}`}
                  icon="📁"
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
}
