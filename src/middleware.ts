import { NextRequest, NextResponse } from 'next/server';
import { i18n } from './i18n/settings';

export function middleware(request: NextRequest) {
  // Check if the request is for an API route or static asset
  if (
    request.nextUrl.pathname.startsWith('/api/') ||
    request.nextUrl.pathname.startsWith('/_next/') ||
    request.nextUrl.pathname.match(/\.(css|js|png|jpg|jpeg|gif|svg|ico)$/)
  ) {
    return NextResponse.next();
  }

  // Get the locale from the URL or default to 'en'
  const locale = request.headers.get('accept-language')?.split(',')[0]?.split('-')[0] || 'en';
  const detectedLocale = i18n.supportedLngs.includes(locale as any) ? locale : i18n.fallbackLng;

  // If the URL doesn't include a locale, redirect to the default locale
  if (!request.nextUrl.pathname.startsWith(`/${detectedLocale}/`) && request.nextUrl.pathname !== '/') {
    const newPath = `/${detectedLocale}${request.nextUrl.pathname}`;
    return NextResponse.redirect(new URL(newPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};