import { createArrayFromNumber } from '@/libs/factory/createArrayFromNumber';
import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { createPictureImage } from '@/libs/factory/createPictureImage';

import { faker } from '@faker-js/faker';

import { NavigationProps } from '@/components/layout/Navigation';

export const NAVIGATION_MEDIA: NavigationProps['media'] = [
    createPictureImage({ item: createPicsumImage({ id: 88, width: 500, height: 667, media: 576 }) }),
];

export const NAVIGATION_ITEMS: NavigationProps['items'] = createArrayFromNumber(5).map((_) => {
    return {
        children: faker.book.title(),
        href: '#',
    };
});
