import { createArrayFromNumber } from '@/libs/factory/createArrayFromNumber';
import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { createPictureImage } from '@/libs/factory/createPictureImage';
import { getRandomNumber } from '@/libs/utils/getRandomNumber';

import parse from 'html-react-parser';
import { faker } from '@faker-js/faker';

import { OffsetProps } from '@/components/common/Cards';
import { OffsetItemDescriptionProps } from '@/components/common/Cards/Offset/OffsetItemDescription';

export const CARDS_OFFSET: OffsetProps['items'] = createArrayFromNumber(3).map((_, i) => {
    const description: OffsetItemDescriptionProps[] = [
        {
            title: 'Description',
            children: parse(
                `${faker.lorem
                    .paragraphs(getRandomNumber(1, 3))
                    .split('\n')
                    .map((item) => `<p>${item}</p>`)
                    .join('\n')}`
            ),
        },
    ];
    if (i % 2 === 0) {
        description.push({
            title: 'Tech',
            children: parse(`${faker.lorem.paragraph(getRandomNumber(2, 4))}`),
        });
    }

    return {
        count: `0${i + 1}`,
        title: faker.book.title(),
        description,
        media: [createPictureImage({ item: createPicsumImage({ id: 88, width: 1800, height: 1350 }) })],
        link: {
            href: `/portfolio/${i + 1}`,
        },
    };
});
