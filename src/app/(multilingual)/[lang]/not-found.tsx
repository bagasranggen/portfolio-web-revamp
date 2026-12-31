import React from 'react';
import { headers } from 'next/headers';

import { LOCALES_DEFAULT, LOCALES_PROXY_KEY } from '@/libs/constants';
import { Locale } from '@/libs/@types';
import { getDictionary } from '@/libs/utils';

import NotFoundIndex from '@/components/pages/NotFoundIndex';
import { NotFoundData } from '@/components/pages/NotFoundIndex/data';

export default async function NotFound() {
    console.log('default not-found');

    const headersList = await headers();
    const locale = headersList.get(LOCALES_PROXY_KEY) as Locale;
    // const locale = LOCALES_DEFAULT;
    const dic = await getDictionary(locale);

    console.log({ locale });

    const { entries } = NotFoundData({ locale: locale, dic });

    return <NotFoundIndex entries={entries} />;
}

export const dynamic = 'force-dynamic';
