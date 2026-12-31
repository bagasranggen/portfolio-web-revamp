import { createArrayFromNumber } from '@/libs/factory/createArrayFromNumber';

import { faker } from '@faker-js/faker';

import { FooterProps } from '@/components/layout/Footer';

export const FOOTER_SOCIAL: FooterProps['social'] = createArrayFromNumber(3).map((_) => {
    return {
        children: faker.book.genre(),
    };
});

export const FOOTER_SOCIAL_WITH_LINK: FooterProps['social'] = createArrayFromNumber(3).map((_) => {
    return {
        children: faker.book.genre(),
        link: {
            href: '#',
        },
    };
});
