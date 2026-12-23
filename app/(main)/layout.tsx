import { Suspense, type ReactNode } from "react";
import FolderProvider from "@/components/folder-provider";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import { getFolders } from "@/lib/folders";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <FolderProvider folders={getFolders()}>
        <div className="flex flex-1">
          <Suspense fallback={<aside className="w-60 shrink-0 border-r border-[var(--border)]" />}>
            <Sidebar />
          </Suspense>
          <main className="min-w-0 flex-1 px-6 pb-16 pt-10">
            <div className="mx-auto w-full max-w-[720px]">{children}</div>
          </main>
        </div>
      </FolderProvider>
    </>
  );
}
