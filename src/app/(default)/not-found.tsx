import React from 'react';

import { LOCALES_DEFAULT } from '@/libs/constants';
import { getDictionary } from '@/libs/utils';

import NotFoundIndex from '@/components/pages/NotFoundIndex';
import { NotFoundData } from '@/components/pages/NotFoundIndex/data';

export default async function NotFound() {
    console.log('default not-found');

    const dic = await getDictionary(LOCALES_DEFAULT);

    const { entries } = NotFoundData({ dic });

    return <NotFoundIndex entries={entries} />;
}
