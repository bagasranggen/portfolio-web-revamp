import { PageDataProps } from '@/libs/@types';

import { getRandomNumber, splitFakerParagraphs } from '@/libs/utils';

import { faker } from '@faker-js/faker';
import parse from 'html-react-parser';

import { AboutIndexProps } from '@/components/pages/AboutIndex';
import { ABOUT_CAREER, ABOUT_PROFILE_MEDIA, ABOUT_PROFILE_SOCIAL } from '@/components/pages/AboutIndex/index.mock';

export const AboutData = async ({}: PageDataProps): Promise<AboutIndexProps> => {
    return {
        entries: {
            banner: {
                title: faker.lorem.sentence(getRandomNumber(3, 5)),
                description: parse(splitFakerParagraphs(faker.lorem.paragraphs(getRandomNumber(2, 4)))),
                children: faker.book.title(),
            },
            profile: {
                heading: 'Profile',
                media: ABOUT_PROFILE_MEDIA,
                title: 'Bagas Ranggen',
                description: parse(splitFakerParagraphs(faker.lorem.paragraphs(3))),
                social: ABOUT_PROFILE_SOCIAL,
            },
            careers: ABOUT_CAREER,
        },
    };
};
