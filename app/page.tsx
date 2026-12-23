import { Suspense } from "react";
import LinkSection from "@/components/link-section";
import { getLinks } from "@/lib/links";

async function AllLinks() {
  const bookmarks = await getLinks();
  if (!bookmarks) return <p role="alert">링크를 불러오지 못했습니다.</p>;

  return <LinkSection title="All" bookmarks={bookmarks} />;
}

export default function Home() {
  return (
    <Suspense fallback={<p role="status">링크를 불러오는 중입니다.</p>}>
      <AllLinks />
    </Suspense>
  );
}
