import { faker } from '@faker-js/faker';

import { createArrayFromNumber } from '@/libs/factory/createArrayFromNumber';
import { createPictureImage } from '@/libs/factory/createPictureImage';
import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { getRandomNumber } from '@/libs/utils/getRandomNumber';

export const CARDS_BLOCK = createArrayFromNumber(5).map((_, i) => {
    return {
        link: { href: '#' },
        title: faker.book.title(),
        description: faker.lorem.paragraph(getRandomNumber(3, 6)),
        media: [createPictureImage({ item: createPicsumImage({ id: 88 + i, width: 650, height: 488 }) })],
    };
});
