import { createPictureImage } from '@/libs/factory/createPictureImage';
import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { HomepageProps } from '@/components/common/Banner';

export const BANNER_HOMEPAGE_MEDIA: HomepageProps['media'] = [
    createPictureImage({
        item: createPicsumImage({ id: 88, width: 800, height: 605, type: 'webp' }),
        srcSet: [createPicsumImage({ id: 88, width: 800 * 2, height: 605 * 2, type: 'webp' })],
        media: 992,
    }),
    createPictureImage({
        item: createPicsumImage({ id: 88, width: 800, height: 605 }),
        srcSet: [createPicsumImage({ id: 88, width: 800 * 2, height: 605 * 2 })],
        media: 992,
    }),
    createPictureImage({
        item: createPicsumImage({ id: 88, width: 450, height: 600, type: 'webp' }),
    }),
    createPictureImage({
        item: createPicsumImage({ id: 88, width: 450, height: 600 }),
    }),
];
