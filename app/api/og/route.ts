import { getOpenGraph, InvalidLinkError } from "@/lib/open-graph";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return Response.json({ error: "JSON 형식으로 링크를 보내 주세요." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 16 * 1024) {
    return Response.json({ error: "요청이 너무 큽니다." }, { status: 413 });
  }
  const body = await request.json().catch(() => null);
  const url = typeof body?.url === "string" ? body.url.trim() : "";
  const timeout = AbortSignal.timeout(8000);

  try {
    const metadata = await getOpenGraph(url, AbortSignal.any([request.signal, timeout]));
    return Response.json(metadata);
  } catch (error) {
    if (error instanceof InvalidLinkError) {
      return Response.json(
        { error: "공개된 웹 페이지의 http 또는 https 주소를 입력해 주세요." },
        { status: 400 },
      );
    }
    if (timeout.aborted) {
      return Response.json(
        { error: "페이지 응답이 늦어지고 있습니다. 잠시 후 다시 시도해 주세요." },
        { status: 504 },
      );
    }
    return Response.json(
      { error: "링크 정보를 가져오지 못했습니다. 주소를 확인하고 다시 시도해 주세요." },
      { status: 502 },
    );
  }
}
