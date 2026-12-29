import type { NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/middleware";

export function proxy(request: NextRequest) {
  return createClient(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    // 이미지 확장자로 끝나는 폴더 주소로 접근 제한을 우회하지 못하게 한다.
    "/folder/:path*",
  ],
};
