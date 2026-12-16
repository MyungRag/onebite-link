import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import { folders } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "한입 링크",
  description: "나만의 북마크 서비스",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[var(--bg)] text-[var(--text)]">
        <Header />
        <div className="flex flex-1">
          <Sidebar folders={folders} />
          <main className="min-w-0 flex-1 px-6 pb-16 pt-10">
            <div className="mx-auto w-full max-w-[720px]">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
