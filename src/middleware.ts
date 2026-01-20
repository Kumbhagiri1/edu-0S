import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  // 1. Setup the response
  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  // 2. Create the Supabase client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => 
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 3. Refresh session if needed
  const { data: { user } } = await supabase.auth.getUser();

  // 4. PROTECTION RULES
  const path = request.nextUrl.pathname;

  // Rule A: Protect Admin Routes
  if (path.startsWith('/admin') && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Rule B: Protect Tenant Routes (e.g. /school-1/dashboard)
  // This regex matches /text/text/...
  const isTenantRoute = /^\/[a-zA-Z0-9-]+\/(dashboard|console|classes)/.test(path);
  
  if (isTenantRoute && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Rule C: Redirect logged-in users away from Login page
  if (path === '/login' && user) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (svg, etc)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};