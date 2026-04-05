import { NextResponse } from 'next/server';

const MOBILE_UA = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;

  // Skip Next.js internals and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  const desktopParam  = searchParams.get('desktop');
  const desktopCookie = request.cookies.get('desktop')?.value;
  const userAgent     = request.headers.get('user-agent') || '';
  const isMobile      = MOBILE_UA.test(userAgent);

  // ── Rule 1: ?desktop=1 → set cookie, strip query param, stay on current path ──
  if (desktopParam === '1') {
    const url = request.nextUrl.clone();
    url.searchParams.delete('desktop');
    // Make sure we land on the desktop (root) page
    url.pathname = '/';
    const res = NextResponse.redirect(url);
    res.cookies.set('desktop', 'true', {
      path: '/',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      sameSite: 'lax',
    });
    return res;
  }

  // ── Rule 2: Cookie desktop=true → always show desktop, never redirect ──
  if (desktopCookie === 'true') {
    // If user is on /mobile but has the cookie, send them to desktop
    if (pathname === '/mobile') {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // ── Rule 3: Mobile UA + no cookie → redirect to /mobile ──
  if (isMobile && pathname !== '/mobile') {
    const url = request.nextUrl.clone();
    url.pathname = '/mobile';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
