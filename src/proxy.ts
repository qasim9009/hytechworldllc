import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { connected, publicKey, sessionCookie, url } from "@/lib/supabase";

/**
 * Keeps the admin signed in. A session has to be renewed every hour, and a page can't store the
 * new one: this can, just before the page is made. Who gets in is decided in src/lib/admin.ts.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (!connected) return response;

  const db = createServerClient(url, publicKey, {
    cookieOptions: sessionCookie,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list, headers) {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, options);
        for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
      },
    },
  });
  await db.auth.getClaims();

  return response;
}

/** The website's own pages don't pass through here, so they stay as fast as they were. */
export const config = { matcher: "/admin/:path*" };
