import { NextRequest, NextResponse } from 'next/server';

import { LOCALES, LOCALES_DEFAULT, LOCALES_PROXY_KEY, THEMES_COOKIE_KEY, THEMES_PROXY_KEY } from '@/libs/constants';
import { Locale } from '@/libs/@types';
import { cleanArrayString, getEnvFeature, joinArrayString } from '@/libs/utils';

export function proxy(request: NextRequest) {
    // const { isMultiLanguage } = getEnvFeature();

    const response = NextResponse.next();
    const { pathname } = request.nextUrl;
    const [lang] = cleanArrayString(pathname.split('/'));
    const locale = LOCALES.includes(lang as Locale) ? (lang as Locale) : LOCALES_DEFAULT;

    // const pathnameHasLocale = LOCALES.some((item) => pathname.startsWith(`/${item}/`) || pathname === `/${item}`);
    //
    // if (isMultiLanguage && !pathnameHasLocale) {
    //     nextUrl.pathname = `/${LOCALES_DEFAULT}${pathname}`;
    //     return NextResponse.redirect(nextUrl);
    // }
    //
    // if (!isMultiLanguage && pathnameHasLocale) {
    //     const pathnameArr = cleanArrayString(pathname.split('/'));
    //     pathnameArr.shift();
    //
    //     nextUrl.pathname = joinArrayString(pathnameArr, '/');
    //     return NextResponse.redirect(nextUrl);
    // }

    // const pathnameArr = cleanArrayString(pathname.split('/'));
    // let pathnameLocale: string = LOCALES_DEFAULT;
    // if (isMultiLanguage && pathnameHasLocale && pathnameArr?.[0]) pathnameLocale = '';

    const theme = request.cookies.get(THEMES_COOKIE_KEY)?.value || 'light';

    response.headers.set(THEMES_PROXY_KEY, theme);
    response.headers.set(LOCALES_PROXY_KEY, locale);

    return response;
}

export const config = {
    matcher: [
        // Skip internal paths (_next), .well-known, and favicon.ico
        '/((?!_next|\\.well-known|favicon\\.ico).*)',
        // Optional: only run on root (/) URL
        // '/'
    ],
};
