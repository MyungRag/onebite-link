"use client";

import Image from "next/image";
import { useState } from "react";
import { deleteBookmark } from "@/lib/local-bookmarks";
import type { Bookmark } from "@/lib/types";
import DeleteDialog from "./delete-dialog";
import ItemActionButton from "./item-action-button";

type LinkCardProps = {
  bookmark: Bookmark;
};

export default function LinkCard({ bookmark }: LinkCardProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="link-card relative h-full">
      <BookmarkLink bookmark={bookmark} />
      <ItemActionButton
        action="delete"
        name={bookmark.title}
        label="링크 삭제"
        className="link-delete absolute top-2 right-2 size-8 border border-[var(--border)] bg-[var(--surface)]"
        onClick={() => setConfirming(true)}
      />
      {confirming && (
        <DeleteDialog
          kind="링크"
          name={bookmark.title}
          onConfirm={() => deleteBookmark(bookmark.id)}
          onClose={() => setConfirming(false)}
        >
          <p className="mb-2 line-clamp-2 wrap-anywhere">{bookmark.url}</p>
          <p>All과 폴더에서 함께 삭제됩니다.</p>
        </DeleteDialog>
      )}
    </div>
  );
}

function BookmarkLink({ bookmark }: LinkCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const thumbnail = !imageFailed && bookmark.thumbnail;
  const hostname = new URL(bookmark.url).hostname.replace(/^www\./, "");

  return (
    <a
      href={bookmark.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex h-full gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className={`flex min-h-8 items-center gap-3 ${thumbnail ? "" : "pr-8"}`}>
          {!thumbnail && (
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--hover-bg)] text-sm font-semibold text-[var(--text)]">
              {bookmark.title.charAt(0)}
            </span>
          )}
          <h3 className="truncate text-base font-semibold text-[var(--text)]">
            {bookmark.title}
          </h3>
        </div>
        {bookmark.description && (
          <p className="line-clamp-2 wrap-anywhere text-sm leading-[1.4] text-[var(--text-sub)]">
            {bookmark.description}
          </p>
        )}
        <span className="mt-auto max-w-full self-start truncate rounded-[4px] bg-[var(--hover-bg)] px-2 py-0.5 text-[13px] text-[var(--text)]">
          {hostname}
        </span>
      </div>
      {thumbnail && (
        <div className="relative w-1/3 shrink-0 overflow-hidden rounded-[6px] bg-[var(--hover-bg)]">
          <Image
            src={thumbnail}
            alt=""
            fill
            unoptimized
            referrerPolicy="no-referrer"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}
    </a>
  );
}
