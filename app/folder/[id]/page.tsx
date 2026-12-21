import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LinkSection from "@/components/link-section";
import FolderSection from "@/components/folder-section";
import { folders, getBookmarksByFolder, getFolder } from "@/lib/mock-data";

export async function generateStaticParams() {
  return folders.map((folder) => ({ id: String(folder.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/folder/[id]">): Promise<Metadata> {
  const { id } = await params;
  const folder = getFolder(Number(id));
  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

export default async function FolderPage({ params }: PageProps<"/folder/[id]">) {
  const { id } = await params;
  if (id.startsWith("local-")) {
    return <FolderSection id={id} />;
  }

  const folder = getFolder(Number(id));
  if (!folder) {
    notFound();
  }

  return (
    <FolderSection id={folder.id}>
      <LinkSection title={folder.name} bookmarks={getBookmarksByFolder(folder.id)} />
    </FolderSection>
  );
}
