import type { LinkMetadata } from "./types";

function isWebUrl(value: unknown) {
  return typeof value === "string" && /^https?:\/\//i.test(value) && URL.canParse(value);
}

export function isLinkMetadata(value: unknown): value is LinkMetadata {
  if (!value || typeof value !== "object") return false;
  return (
    "title" in value && typeof value.title === "string" &&
    "description" in value && typeof value.description === "string" &&
    "url" in value && isWebUrl(value.url) &&
    (!("thumbnail" in value) || isWebUrl(value.thumbnail))
  );
}
