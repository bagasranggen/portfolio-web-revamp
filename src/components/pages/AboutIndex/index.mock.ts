import { getRandomNumber } from '@/libs/utils/getRandomNumber';
import { splitFakerParagraphs } from '@/libs/utils/splitFakerParagraphs';
import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { createPictureImage } from '@/libs/factory/createPictureImage';
import { createArrayFromNumber } from '@/libs/factory/createArrayFromNumber';

import parse from 'html-react-parser';
import { faker } from '@faker-js/faker';

import { SocialProps } from '@/components/common/List';
import { AboutProfileProps } from '@/components/pages/AboutIndex/AboutProfile';
import { AboutCareerProps } from '@/components/pages/AboutIndex/AboutCareer';

export const ABOUT_PROFILE_MEDIA: AboutProfileProps['media'] = [
    createPictureImage({
        item: createPicsumImage({ id: 88, width: 500, height: 667 }),
        media: 576,
    }),
    createPictureImage({
        item: createPicsumImage({ id: 88, width: 600, height: 450 }),
    }),
];

export const ABOUT_PROFILE_SOCIAL: SocialProps['items'] = [
    {
        link: {
            href: 'mailto:bagas.ranggen@gmail.com',
        },
        children: 'Email',
    },
    {
        link: {
            href: '#',
        },
        children: 'Linkedin',
    },
    {
        link: {
            href: '#',
        },
        children: 'Instagram',
    },
];

export const ABOUT_CAREER: AboutCareerProps['items'] = createArrayFromNumber(5).map((_, i) => {
    return {
        link: {
            href: faker.internet.url(),
            target: '_blank',
        },
        number: '0' + (i + 1),
        title: faker.book.title(),
        year: '2021 - Present',
        description: parse(splitFakerParagraphs(faker.lorem.paragraphs(getRandomNumber(3, 8)))),
    };
});
