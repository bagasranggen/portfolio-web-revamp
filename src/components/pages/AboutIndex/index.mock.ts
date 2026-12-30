import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { createPictureImage } from '@/libs/factory/createPictureImage';

import { AboutProfileProps } from '@/components/pages/AboutIndex/AboutProfile';
import { SocialProps } from '@/components/common/List';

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
