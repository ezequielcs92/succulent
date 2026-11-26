import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasSupabaseEnv } from "@/lib/env";

const LOGIN = "/admin/login";

/** Refreshes the session cookie and keeps /admin to accounts that have a panel profile. */
export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === LOGIN;

  if (!hasSupabaseEnv()) {
    // Without a project there is nothing to log into: everything but the login page (which explains it) is closed.
    if (isLogin) return NextResponse.next({ request });
    return NextResponse.redirect(new URL(LOGIN, request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isLogin) return response;

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN;
    url.search = "";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (!profile) {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN;
    url.search = "?error=sin-acceso";
    return NextResponse.redirect(url);
  }

  return response;
}
