import LinkSection from "@/components/link-section";
import { bookmarks } from "@/lib/mock-data";

export default function Home() {
  return <LinkSection title="All" bookmarks={bookmarks} />;
}
