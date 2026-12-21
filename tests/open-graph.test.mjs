import assert from "node:assert/strict";
import test from "node:test";
import { getOpenGraph, InvalidLinkError, parseOpenGraph } from "../lib/open-graph.ts";

const page = new URL("https://example.com/posts/42?view=full#intro");

test("오픈 그래프 정보와 첫 번째 이미지를 우선하고 입력한 주소를 유지한다", () => {
  const metadata = parseOpenGraph(`
    <title>일반 제목</title>
    <meta name="description" content="일반 설명">
    <meta content="  디자인 &amp; 개발  " property="og:title">
    <meta property="og:description" content="링크 설명">
    <meta property="og:image" content="./cover.jpg">
    <meta property="og:image" content="/other.jpg">
    <meta property="og:url" content="https://example.com/posts/42">
  `, page);

  assert.deepEqual(metadata, {
    url: page.href,
    title: "디자인 & 개발",
    description: "링크 설명",
    thumbnail: "https://example.com/posts/cover.jpg",
  });
});

test("오픈 그래프가 없으면 HTML과 트위터 카드 정보를 사용한다", () => {
  const metadata = parseOpenGraph(`
    <base href="/assets/">
    <title>한입 링크</title>
    <meta name="description" content="나만의 북마크">
    <meta name="twitter:image" content="preview.png">
  `, page);
  assert.equal(metadata.title, "한입 링크");
  assert.equal(metadata.description, "나만의 북마크");
  assert.equal(metadata.thumbnail, "https://example.com/assets/preview.png");
});

test("제목이 없으면 도메인을 표시하고 잘못된 썸네일은 제외한다", () => {
  const metadata = parseOpenGraph(`
    <meta property="og:image" content="data:text/plain,invalid">
    <script>const text = '<meta property="og:title" content="스크립트">';</script>
    <svg><title>아이콘</title></svg>
  `, page);
  assert.equal(metadata.title, "example.com");
  assert.equal(metadata.description, "");
  assert.equal(metadata.thumbnail, undefined);
});

test("웹 주소가 아니거나 내부 주소인 링크를 요청 전에 거절한다", async () => {
  const urls = [
    "", "file:///test", "javascript:void(0)", "https://user:pass@example.com/",
    "http://localhost/", "http://127.0.0.1/", "http://192.168.1.1/", "http://[::1]/",
  ];
  for (const url of urls) {
    await assert.rejects(getOpenGraph(url, AbortSignal.abort()), InvalidLinkError);
  }
});
