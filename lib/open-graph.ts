import { lookup } from "node:dns";
import http, { type IncomingMessage } from "node:http";
import https from "node:https";
import { isIP, type LookupFunction } from "node:net";
import ipaddr from "ipaddr.js";
import { parse } from "parse5";
import type { LinkMetadata } from "./types";

const maxBytes = 512 * 1024;
const maxRedirects = 4;

export class InvalidLinkError extends Error {}

function isPublicAddress(address: string) {
  return ipaddr.parse(address).range() === "unicast";
}

function webUrl(value: string, base?: URL) {
  if (!value || value.length > 4096 || !URL.canParse(value, base)) return;
  const url = new URL(value, base);
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username || url.password ||
    /(^|\.)(localhost|local)\.?$/i.test(host) ||
    (isIP(host) && !isPublicAddress(host))
  ) return;
  return url;
}

// 검증한 주소를 소켓에 직접 전달해 연결 직전에 DNS를 다시 조회하지 않는다.
const lookupPublic: LookupFunction = (host, options, callback) => {
  lookup(host, { all: true }, (error, addresses) => {
    if (error) return callback(error, "");
    if (!addresses.length || addresses.some(({ address }) => !isPublicAddress(address))) {
      return callback(new InvalidLinkError(), "");
    }
    if (options.all) return callback(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

function requestPage(url: URL, signal: AbortSignal) {
  const client = url.protocol === "https:" ? https : http;
  return new Promise<IncomingMessage>((resolve, reject) => {
    client.get(url, {
      signal,
      agent: false,
      lookup: lookupPublic,
      headers: {
        Accept: "text/html, application/xhtml+xml",
        "Accept-Encoding": "identity",
        "User-Agent": "OnebiteLink/1.0",
      },
    }, resolve).on("error", reject);
  });
}

async function readHtml(response: IncomingMessage) {
  const chunks: Buffer[] = [];
  let remaining = maxBytes;
  for await (const chunk of response) {
    chunks.push(chunk.subarray(0, remaining));
    remaining -= chunk.length;
    if (remaining <= 0) break;
  }
  const bytes = Buffer.concat(chunks);
  const charset = response.headers["content-type"]?.match(/charset\s*=\s*["']?([\w-]+)/i)?.[1];
  try {
    return new TextDecoder(charset).decode(bytes);
  } catch {
    return bytes.toString("utf8");
  }
}

export function parseOpenGraph(html: string, page: URL): LinkMetadata {
  const meta = new Map<string, string>();
  let title = "";
  let base: URL | undefined;
  const nodes = [...parse(html).childNodes];
  for (const node of nodes) {
    if (!("tagName" in node)) continue;
    for (const child of node.childNodes) nodes.push(child);
    const attribute = (name: string) => node.attrs.find((attr) => attr.name === name)?.value.trim();

    if (node.tagName === "base" && !base) {
      base = webUrl(attribute("href") ?? "", page);
    } else if (node.tagName === "title" && node.parentNode?.nodeName === "head" && !title) {
      const text = node.childNodes[0];
      if (text && "value" in text) title = text.value.trim();
    } else if (node.tagName === "meta") {
      const key = (attribute("property") || attribute("name"))?.toLowerCase();
      const content = attribute("content");
      if (key && content && !meta.has(key)) meta.set(key, content);
    }
  }

  const imageKeys = ["og:image", "og:image:url", "og:image:secure_url", "twitter:image", "twitter:image:src"];
  const thumbnail = imageKeys
    .map((key) => webUrl(meta.get(key) ?? "", base ?? page))
    .find(Boolean);
  const description = meta.get("og:description") || meta.get("description") || meta.get("twitter:description");
  return {
    url: page.href,
    title: (meta.get("og:title") || meta.get("twitter:title") || title || page.hostname).slice(0, 300),
    description: description?.slice(0, 1000) ?? "",
    thumbnail: thumbnail?.href,
  };
}

export async function getOpenGraph(value: string, signal: AbortSignal): Promise<LinkMetadata> {
  const original = webUrl(value);
  if (!original) throw new InvalidLinkError();

  let page = original;
  for (let i = 0; i <= maxRedirects; i++) {
    const response = await requestPage(page, signal);
    const status = response.statusCode ?? 0;
    const { location, "content-type": type } = response.headers;
    try {
      if ([301, 302, 303, 307, 308].includes(status) && location) {
        const next = webUrl(location, page);
        if (!next) throw new InvalidLinkError();
        page = next;
        continue;
      }
      if (status < 200 || status >= 300) throw new Error("Page unavailable");
      const html = !type || /^(text\/html|application\/xhtml\+xml)\b/i.test(type)
        ? await readHtml(response)
        : "";
      // 상대 이미지는 최종 페이지를 기준으로 해석하되, 북마크에는 입력한 주소를 유지한다.
      return { ...parseOpenGraph(html, page), url: original.href };
    } finally {
      response.destroy();
    }
  }
  throw new Error("Too many redirects");
}
