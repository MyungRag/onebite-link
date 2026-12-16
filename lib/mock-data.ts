import type { Bookmark, Folder } from "./types";

export const folders: Folder[] = [
  { id: 1, name: "개발" },
  { id: 2, name: "디자인" },
  { id: 3, name: "읽을거리" },
  { id: 4, name: "도구" },
];

export const bookmarks: Bookmark[] = [
  { id: 1, title: "Next.js", url: "https://nextjs.org", description: "React 기반 풀스택 웹 프레임워크", folderId: 1 },
  { id: 2, title: "React", url: "https://react.dev", description: "사용자 인터페이스를 만들기 위한 라이브러리", folderId: 1 },
  { id: 3, title: "Tailwind CSS", url: "https://tailwindcss.com", description: "유틸리티 우선 CSS 프레임워크", folderId: 1 },
  { id: 4, title: "Figma", url: "https://figma.com", description: "협업 기반 인터페이스 디자인 도구", folderId: 2 },
  { id: 5, title: "Dribbble", url: "https://dribbble.com", description: "디자이너 포트폴리오와 영감 모음", folderId: 2 },
  { id: 6, title: "MDN Web Docs", url: "https://developer.mozilla.org", description: "웹 표준 기술 문서", folderId: 3 },
  { id: 7, title: "GitHub", url: "https://github.com", description: "코드 호스팅과 협업 플랫폼", folderId: 4 },
  { id: 8, title: "Vercel", url: "https://vercel.com", description: "프런트엔드 배포 플랫폼", folderId: 4 },
];

export function getFolder(id: number): Folder | undefined {
  return folders.find((folder) => folder.id === id);
}

export function getBookmarksByFolder(folderId: number): Bookmark[] {
  return bookmarks.filter((bookmark) => bookmark.folderId === folderId);
}
