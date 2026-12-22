import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FolderSection from "@/components/folder-section";
import { getFolders } from "@/lib/folders";
import { bookmarks } from "@/lib/mock-data";

async function getFolder(id: string) {
  const folders = await getFolders();
  return folders && folders.find((folder) => String(folder.id) === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/folder/[id]">): Promise<Metadata> {
  const { id } = await params;
  const folder = await getFolder(id);
  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

async function FolderContent({ params }: Pick<PageProps<"/folder/[id]">, "params">) {
  const { id } = await params;
  const folder = await getFolder(id);
  if (folder === null) return <p role="alert">폴더를 불러오지 못했습니다.</p>;
  if (!folder) notFound();

  return <FolderSection folder={folder} bookmarks={bookmarks} />;
}

export default function FolderPage({ params }: PageProps<"/folder/[id]">) {
  return (
    <Suspense fallback={<p role="status">폴더를 불러오는 중입니다.</p>}>
      <FolderContent params={params} />
    </Suspense>
  );
}
