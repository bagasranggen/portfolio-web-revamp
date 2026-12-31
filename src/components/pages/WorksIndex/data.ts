import { PageDataProps } from '@/libs/@types';
import { WorksIndexProps } from '@/components/pages/WorksIndex';

import { getRandomNumber, splitFakerParagraphs } from '@/libs/utils';

import { faker } from '@faker-js/faker';
import parse from 'html-react-parser';

import { CARDS_BLOCK } from '@/components/common/Cards/Block/index.mock';

export const WorksData = async ({}: PageDataProps): Promise<WorksIndexProps> => {
    return {
        entries: {
            banner: {
                title: faker.lorem.sentence(getRandomNumber(3, 5)),
                description: parse(splitFakerParagraphs(faker.lorem.paragraphs(getRandomNumber(2, 4)))),
                children: faker.book.title(),
            },
            portfolios: CARDS_BLOCK,
        },
    };
};
