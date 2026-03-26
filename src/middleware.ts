import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Admin route protection
  // TODO: replace cookie check with supabase session validation
  if (pathname.startsWith('/admin')) {
    const token = req.cookies.get('betinho-auth')?.value;
    // For now, allow access (auth is enforced client-side via store)
    // In production: verify JWT here
    if (!token && pathname !== '/admin/login') {
      // Uncomment when backend auth is wired:
      // return NextResponse.redirect(new URL('/auth/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/conta/:path*', '/checkout'],
};
