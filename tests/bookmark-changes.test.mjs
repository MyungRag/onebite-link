import assert from "node:assert/strict";
import test from "node:test";
import { getVisibleBookmarks, parseChanges } from "../lib/bookmark-changes.ts";

const original = {
  id: 1,
  folderId: 2,
  title: "원래 제목",
  description: "설명",
  url: "https://example.com/article#intro",
  thumbnail: "https://example.com/cover.png",
};
const edit = { folderId: 3, title: "읽을 글", description: "" };

test("폴더를 옮기면 기존 폴더에서 사라지고 새 폴더와 All에 한 번씩 나타난다", () => {
  const changes = parseChanges(JSON.stringify({ 1: edit }));
  const expected = [{ ...original, ...edit }];
  assert.deepEqual(getVisibleBookmarks([original], changes, 2), []);
  assert.deepEqual(getVisibleBookmarks([original], changes, edit.folderId), expected);
  assert.deepEqual(getVisibleBookmarks([original], changes), expected);
});

test("저장된 수정 내역은 폴더, 제목, 설명만 바꿀 수 있다", () => {
  const changes = parseChanges(JSON.stringify({
    1: { ...edit, id: 99, url: "https://other.example/", thumbnail: "" },
  }));
  assert.deepEqual(getVisibleBookmarks([original], changes), [{ ...original, ...edit }]);
});

test("삭제 내역은 다른 링크를 수정하고 다시 불러와도 유지된다", () => {
  const changes = parseChanges('{"1":null}');
  changes[2] = edit;
  const restored = parseChanges(JSON.stringify(changes));
  const other = { ...original, id: 2 };
  assert.deepEqual(getVisibleBookmarks([original, other], restored), [{ ...other, ...edit }]);
});
