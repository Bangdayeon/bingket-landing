import { NextResponse, type NextRequest } from 'next/server';
import { isLocale, localizePath, type Locale } from '@/lib/i18n';

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;
  const prefix = pathname.split('/')[1];
  if (prefix === 'ko') {
    url.pathname = localizePath(pathname, 'ko');
    const response = NextResponse.redirect(url);
    response.cookies.set('bingket-locale', 'ko', { path: '/', sameSite: 'lax', maxAge: 31536000 });
    return response;
  }
  if (isLocale(prefix)) {
    url.pathname = pathname.slice(prefix.length + 1) || '/';
    const headers = new Headers(request.headers);
    headers.set('x-bingket-locale', prefix);
    return NextResponse.rewrite(url, { request: { headers } });
  }
  const saved = request.cookies.get('bingket-locale')?.value;
  const language = request.headers.get('accept-language')?.split(',')[0]?.split('-')[0] ?? '';
  const locale: Locale = saved && isLocale(saved) ? saved : isLocale(language) ? language : 'ko';
  if (locale !== 'ko') {
    url.pathname = localizePath(pathname, locale);
    return NextResponse.redirect(url);
  }
  const headers = new Headers(request.headers);
  headers.set('x-bingket-locale', 'ko');
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
