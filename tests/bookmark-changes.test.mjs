import assert from "node:assert/strict";
import test from "node:test";
import { getVisibleBookmarks, parseChanges } from "../lib/bookmark-changes.ts";

const first = {
  id: 1,
  folderId: 2,
  title: "원래 제목",
  description: "설명",
  url: "https://example.com/article#intro",
  thumbnail: "https://example.com/cover.png",
};
const second = { ...first, id: 2, folderId: 3 };

test("링크는 속한 폴더와 All에만 나타난다", () => {
  assert.deepEqual(getVisibleBookmarks([first, second], {}, 2), [first]);
  assert.deepEqual(getVisibleBookmarks([first, second], {}, 4), []);
  assert.deepEqual(getVisibleBookmarks([first, second], {}), [first, second]);
});

test("이전 버전이 브라우저에 저장한 수정 내역은 DB의 링크를 가리지 않는다", () => {
  const changes = parseChanges(JSON.stringify({ 1: { folderId: 3, title: "이전 수정", description: "" } }));
  assert.deepEqual(getVisibleBookmarks([first], changes), [first]);
});

test("삭제 내역은 다시 불러와도 유지된다", () => {
  const restored = parseChanges(JSON.stringify(parseChanges('{"1":null}')));
  assert.deepEqual(getVisibleBookmarks([first, second], restored), [second]);
});
