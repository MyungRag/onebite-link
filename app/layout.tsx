import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import FolderProvider from "@/components/folder-provider";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import { getFolders } from "@/lib/folders";

export const metadata: Metadata = {
  title: "한입 링크",
  description: "나만의 북마크 서비스",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[var(--bg)] text-[var(--text)]">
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
      </body>
    </html>
  );
}
