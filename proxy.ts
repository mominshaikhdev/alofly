import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get('alofly_session')?.value;
  const { pathname } = request.nextUrl;

  
  if (pathname.startsWith('/dashboard')) {
    if (!sessionCookie) {
      
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  }

  
  if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
    if (sessionCookie) {
      const url = request.nextUrl.clone();
      url.pathname = '/dashboard';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register'],
};
