
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { i18n } from '@/i18n.config';
import { codeFromPath } from '@/lib/discount-code';

import { match as matchLocale } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

function getLocale(request: NextRequest): string {
  // Check for a language cookie
  const langCookie = request.cookies.get('lang');
  if (langCookie && i18n.locales.includes(langCookie.value as any)) {
    return langCookie.value;
  }

  // If no cookie, check the accept-language header
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  // @ts-ignore locales are readonly
  const locales: string[] = i18n.locales;
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages();

  try {
    const locale = matchLocale(languages, locales, i18n.defaultLocale);
    return locale;
  } catch (error) {
    return i18n.defaultLocale;
  }
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Let static assets and API routes pass
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|json|xml|txt)$/)
  ) {
    return;
  }

  // Short links with a discount code: /go/marco20 → /en?code=MARCO20 (a wrong code just opens the home page)
  const code = codeFromPath(pathname);
  if (code !== undefined) {
    const inPath = i18n.locales.find((l) => pathname.toLowerCase().startsWith(`/${l}/`));
    const home = new URL(`/${inPath ?? getLocale(request)}`, request.url);
    if (code) home.searchParams.set('code', code);
    return NextResponse.redirect(home, 307); // not remembered by the browser
  }

  // Result of the winter giveaway: /winner → home page with a small window (WinnerPopup)
  const winner = pathname.match(/^(?:\/(en|de))?\/winner\/?$/i);
  if (winner) return NextResponse.redirect(new URL(`/${winner[1]?.toLowerCase() ?? getLocale(request)}?winner`, request.url), 307);

  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = i18n.locales.every(
    locale => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );
  
  // Redirect if there is no locale in the pathname
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);
    
    // Form the new URL
    const newUrl = new URL(pathname === '/' ? `/${locale}` : `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`, request.url);
    
    // Add search parameters if they exist
    if (request.nextUrl.search) {
      newUrl.search = request.nextUrl.search;
    }
    
    return NextResponse.redirect(newUrl);
  }

  // Set the preference cookie if a user visits a localized path without a cookie
  const langCookie = request.cookies.get('lang');
  const currentLocale = i18n.locales.find(locale => pathname.startsWith(`/${locale}`));
  
  if (currentLocale && (!langCookie || langCookie.value !== currentLocale)) {
    const response = NextResponse.next();
    response.cookies.set('lang', currentLocale, { path: '/', maxAge: 31536000 });
    return response;
  }
}

export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)'],
};
