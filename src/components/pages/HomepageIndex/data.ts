import { PageDataProps } from '@/libs/@types';
import { splitFakerParagraphs } from '@/libs/utils';

import parse from 'html-react-parser';
import { faker } from '@faker-js/faker';

import { HomepageIndexProps } from '@/components/pages/HomepageIndex';
import { BANNER_HOMEPAGE_MEDIA } from '@/components/common/Banner/Homepage/index.mock';
import { CARDS_OFFSET } from '@/components/common/Cards/Offset/index.mock';

export const HomepageData = async ({}: PageDataProps): Promise<HomepageIndexProps> => {
    let banner: HomepageIndexProps['entries']['banner'] = undefined;

    banner = Object.assign(banner ?? {}, {
        media: BANNER_HOMEPAGE_MEDIA,
        description: parse(splitFakerParagraphs(faker.lorem.paragraphs(2))),
        label: 'Frontend Developer',
        children: 'Bagas Ranggen',
    });

    let portfolios: HomepageIndexProps['entries']['portfolios'] = [];

    portfolios = CARDS_OFFSET;

    return {
        entries: {
            banner,
            portfolios,
        },
    };
};
