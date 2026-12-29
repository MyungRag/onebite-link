import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

// 인덱스, 폴더별, 새 링크 페이지는 로그인한 사용자만 볼 수 있다.
function requiresLogin(encodedPathname: string) {
  let pathname: string;
  try {
    // /%66older/1처럼 인코딩한 주소로 접근 제한을 우회하지 못하게 한다.
    pathname = decodeURIComponent(encodedPathname);
  } catch {
    return true;
  }
  return pathname === "/" || pathname === "/new" || pathname.startsWith("/folder/");
}

function redirectToLogin(request: NextRequest, response: NextResponse) {
  const redirect = NextResponse.redirect(new URL("/login", request.url));
  // 만료된 세션을 지우는 쿠키도 함께 전달한다.
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  return redirect;
}

export async function createClient(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const restricted = requiresLogin(request.nextUrl.pathname);
  let response = NextResponse.next();
  if (!url || !key) return restricted ? redirectToLogin(request, response) : response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }

        // Forward the fresh session to this render and keep earlier cookie writes.
        response = NextResponse.next({ request, headers: response.headers });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        for (const [name, value] of Object.entries(headers)) {
          response.headers.set(name, value);
        }
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  return restricted && !data ? redirectToLogin(request, response) : response;
}
