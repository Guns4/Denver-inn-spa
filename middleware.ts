import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n/config';

export function middleware(request: NextRequest) {
    const { nextUrl, headers, cookies } = request;

    // If cookie already exists, let it be (client-side toggle respects user choice)
    if (cookies.has('NEXT_LOCALE')) {
        return NextResponse.next();
    }

    // Improve: Check Vercel's Geo Header (x-vercel-ip-country)
    const country = headers.get('x-vercel-ip-country');

    // Check Accept-Language
    const acceptLanguage = headers.get('accept-language') || '';

    let locale: 'en' | 'id' = i18n.defaultLocale;

    // Logic: If country is ID, default to 'id'. Else if Accept-Language prefers 'id', use 'id'.
    // Otherwise 'en'.
    if (country === 'ID' || acceptLanguage.includes('id')) {
        locale = 'id';
    }

    const response = NextResponse.next();

    // Set the cookie for future requests
    response.cookies.set('NEXT_LOCALE', locale, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365, // 1 year
        sameSite: 'lax',
    });

    return response;
}

export const config = {
    // Matcher ignoring _next, api, static files
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)'],
};
