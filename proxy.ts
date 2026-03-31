import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect /en to / (preserve canonical English URL)
  if (pathname === '/en') {
    const url = request.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.redirect(url, 308);
  }

  // Determine locale from path and set header for root layout
  const locale = pathname.startsWith('/es') ? 'es' : 'en';
  const response = NextResponse.next();
  response.headers.set('x-locale', locale);
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|images|favicon\\.ico|sitemap\\.xml|robots\\.txt|apple-touch-icon\\.png|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|woff2?)).*)'],
};
